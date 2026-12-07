---
layout: single
title: "How To: Object Detection with Nvidia Nano and Apache MiNiFi"
date: 2026-12-07
excerpt: "Object detection inside a MiNiFi C++ agent on the CPU, from a folder of images to dashcam video, a Kubernetes pod under Edge Flow Manager, a Jetson Orin Nano, and a live X stream."
classes: wide
categories:
  - blog
tags:
  - minifi-cpp
  - object-detection
  - yolo
  - edge-ai
  - efm
  - kubernetes
  - jetson
  - nvidia
  - cloudera
header:
  teaser: /assets/images/minifi-od-teaser.jpg
---

When MiNiFi C++ 2.26.09 came out with object detection built into the agent, I already had a Jetson Orin Nano on my desk streaming dashcam video to X with a Hailo-8 drawing the boxes. So the question was easy. Can the MiNiFi agent score the same frames on the CPU, and can I get it from a laptop test all the way to a live stream? In this blog I am going to show how I did it, in the order I did it, and how you can run each piece yourself. It starts with one agent drawing boxes on a folder of JPEGs and ends with the agent's results running along the bottom of a live X broadcast.

:information_source: **Release and demo repo.** The 2.26.09 release is covered in my [release post](https://cldr-steven-matison.github.io/release/cloudera-edge-management-c-agent-2.26.09/). Everything this post uses past the first leg is in the [MiNiFi-C-Object-Detection](https://github.com/cldr-steven-matison/MiNiFi-C-Object-Detection) repo. The four object detection components are Technical Preview.
{: .notice--info}

## How it started: a Hailo-8 on the Jetson

Before any of the MiNiFi work, I put a Hailo-8 in the M.2 slot of my Jetson Orin Nano (the build itself is in [Hacking The Jetson](https://cldr-steven-matison.github.io/blog/Hacking-The-Jetson/)) and started playing my car's dashcam clips through it. The recorder is the Corvette Performance Data Recorder, and it burns speed, gear, G-force and RPM right into every frame. The Hailo runs yolov8s in 21 to 28 ms on the chip, and the Jetson draws the boxes, encodes x264 at 720p and 30 fps and sends it to X. That app became [NanoStream](https://github.com/steven-matison/NanoStream), and it comes back at the end of this post.

![A NanoStream frame from the dashcam: the Hailo-8 top band with counters for person, car, truck, bus, bike, light, sign, other and plate, orange and blue boxes with label chips on a pickup truck, two cars and traffic lights, and the solid health panel top left](/assets/images/minifi-od-hailo-stream.jpg)

The first night it was set up I left it streaming overnight: [the first run on X](https://x.com/i/broadcasts/2XyJJZNoQEznpB). A few days later I did a six hour run with a live mic on it: [the six hour Hailo run](https://x.com/i/broadcasts/2YRnOLVRKPzXmz). That run is where I found out the encoder is the one piece X can see restart. It died twice under a load of 8, and X showed gaps of 16 and 10 seconds. X drops a source after about 10 seconds, so the encoder got its own always-on process, the keeper.

The first problem showed up in the detection counts. The detector read the recorder's own overlay as objects. On one 9.6 minute clip, sampled at one frame a second, it counted 61 kites and 12 clocks. Those are the G-force marker and the gear ring. Blacking out those three zones before inference took them down to 4 and 1. Keep that in mind, because the same mask shows up again in Leg 2.

Then 2.26.09 shipped `TractModelService`, `DetectObject` and `ClassifyImage`, which run an ONNX model inside the agent on the CPU. I wanted the same dashcam frames scored there, so I built it up one leg at a time.

## Before you start

| You need | |
|---|---|
| A Linux box | Ubuntu 24.04, x86_64. On a Mac or Windows PC, use an Ubuntu 24.04 VM or WSL2. |
| Disk | about 3 GB free, most of it the Python environment that builds the model |
| Network | archive.cloudera.com, pypi.org, download.pytorch.org, github.com |
| Credentials | your Cloudera Edge Management (CEM) archive username and password. They are not your support portal login. |
| Python | python3 with `python3-venv` for the model build (3.10 to 3.12), plus `curl` and `libpython3.12t64` |
| Time | about 15 minutes for Leg 1 |

The agent comes from the CEM archive at `archive.cloudera.com/p/cem-agents/2.26.09/`, build `b42`. You need two tarballs per architecture, the agent and the extra extensions.

| Arch | Base | Extra extensions |
|---|---|---|
| x86_64 | `nifi-minifi-cpp-2.26.09-b42-bin-linux.tar.gz` | `nifi-minifi-cpp-2.26.09-b42-extra-extensions-linux.tar.gz` |
| aarch64 | `nifi-minifi-cpp-2.26.09-b42-bin-linux-arm64.tar.gz` | `nifi-minifi-cpp-2.26.09-b42-extra-extensions-linux-arm64.tar.gz` |

The two x86_64 files are about 48 MB and 14 MB. The download page only lists an RPM for ARM64, but the arm64 tarball is in the archive too, at `redhat8arm64/yum/tars/nifi-minifi-cpp/nifi-minifi-cpp-2.26.09-b42-bin-linux-arm64.tar.gz` under the same 2.26.09 folder (54.8 MB). The object detection components live in `libminifi_tensor.so`. On aarch64 it's already in the base tarball. On x86_64 it's only in the extra extensions, so Leg 1 copies those in.

## Splitting the YOLOv8 model for DetectObject

A stock YOLOv8 ONNX export has one output, `output0`, with shape `[1,84,8400]`. That's 80 class scores and 4 box values for each of 8,400 candidate boxes, and the boxes are in pixels of the 640 by 640 input. DetectObject wants scores and boxes in two separate output tensors (`Box output index` has to differ from `Score output index`), and it wants the boxes scaled between 0 and 1.

So I wrote `split_yolo_outputs.py`. With `--normalize 640` it adds a Transpose and two Slices to the exported graph, and the result is `scores [1,8400,80]` and `boxes [1,8400,4]` divided by 640. Under onnxruntime it gives the same answers as the original model. If you leave `--normalize` off, most boxes come back clamped to `1.0` and you get every box squeezed against one edge or corner. Leg 1 builds this model in one step.

## Leg 1: A Folder of Images

This is the smallest setup that shows detection working. You drop JPEGs in a folder, the agent finds the objects in each one, draws a box around each and writes the annotated image to a second folder. There is no video, no Edge Flow Manager and no Kubernetes here.

```text
~/minifi-od/in/*.jpg
   -> GetFile           picks up each new image
   -> DetectObject      runs YOLOv8s (through TractModelService), writes the boxes to an attribute
   -> DrawBoundingBox   draws those boxes onto the image
   -> PutFile           ~/minifi-od/out/<same file name>.jpg

anything that fails  -> PutFile ~/minifi-od/failed/
```

`TractModelService` is a controller service that loads the ONNX model file once and runs it for DetectObject. Everything below runs as your normal user except the one `sudo apt-get`. Run it in order, in one terminal, so `$DEMO` and the other variables stay set.

### Install the OS packages

```bash
sudo apt-get update
sudo apt-get install -y python3 python3-venv curl libpython3.12t64
```

The agent's Python extension loads the shared `libpython3.12` library at startup, even though this flow has no Python processor in it. Ubuntu's `python3` package doesn't install that library and `libpython3.12t64` does. Without it the agent stops at startup with `Failed to find libpython path`.

### Make the demo folders

```bash
export DEMO=$HOME/minifi-od
mkdir -p $DEMO/downloads $DEMO/minifi $DEMO/models $DEMO/in $DEMO/out $DEMO/failed
```

### Download the agent

```bash
cd $DEMO/downloads
URL=https://archive.cloudera.com/p/cem-agents/2.26.09/ubuntu24/apt/tars/nifi-minifi-cpp
BASE=nifi-minifi-cpp-2.26.09-b42-bin-linux.tar.gz
EXTRA=nifi-minifi-cpp-2.26.09-b42-extra-extensions-linux.tar.gz
read -p "CEM archive user: " CEM_USER
read -s -p "CEM archive password: " CEM_PASS; echo
curl -fL -u "$CEM_USER:$CEM_PASS" -O "$URL/$BASE"
curl -fL -u "$CEM_USER:$CEM_PASS" -O "$URL/$EXTRA"
ls -lh
```

You should see two `.tar.gz` files, about 48 MB and 14 MB. If either one is a few hundred bytes the login failed, and `cat` on the file will show you the error page.

### Install the agent with the extra extensions

Next I unpack the agent and copy every library from the extra extensions file into the agent's `extensions/` folder. Use `cp -P` so the symbolic links stay links. `minifi_native.so` in the extra package is a symlink, and without it Python processors won't load.

```bash
cd $DEMO
tar -xzf downloads/$BASE -C minifi --strip-components=1
mkdir -p /tmp/minifi-extra
tar -xzf downloads/$EXTRA -C /tmp/minifi-extra
find /tmp/minifi-extra -name '*.so*' \( -type f -o -type l \) -exec cp -Pf {} minifi/extensions/ \;
rm -rf /tmp/minifi-extra
ls minifi/extensions | grep -i tensor
```

The last command has to print `libminifi_tensor.so`. If it prints nothing, the copy failed and DetectObject won't exist. You don't need to set anything for Edge Flow Manager here. C2 is how the agent talks to it, and the agent ships with C2 off.

### Build the model

This is the split from the section above, as commands.

```bash
python3 -m venv $DEMO/venv
$DEMO/venv/bin/pip install torch torchvision --index-url https://download.pytorch.org/whl/cpu
$DEMO/venv/bin/pip install "ultralytics>=8.3,<8.4" onnx onnxslim onnxruntime
cd $DEMO/models
$DEMO/venv/bin/yolo export model=yolov8s.pt format=onnx imgsz=640 opset=17 simplify=True
REPO=https://raw.githubusercontent.com/cldr-steven-matison/MiNiFi-C-Object-Detection/main
curl -fsSLO $REPO/models/split_yolo_outputs.py
$DEMO/venv/bin/python split_yolo_outputs.py yolov8s.onnx yolov8s-split-norm.onnx --normalize 640
```

The CPU index on the first `pip install` keeps it from pulling about 3 GB of GPU libraries you don't need. `yolo export` downloads `yolov8s.pt` on its own and writes `yolov8s.onnx`. The last command should print:

```text
yolov8s-split-norm.onnx: scores [1,8400,80], boxes [1,8400,4] /640.0
```

The agent only ever uses `yolov8s-split-norm.onnx`. The Python environment is only there for this build.

### Write the flow

The flow is one file, `config.yml`, in the agent's `conf/` folder. Paste the whole block as is. The `sed` line swaps `@DEMO@` for your real folder, and the last line reads the file back and prints `5` if the YAML indentation made it through.

```bash
cat > $DEMO/minifi/conf/config.yml <<'EOF'
MiNiFi Config Version: 3
Flow Controller:
  name: object-detection-basic
Processors:
- name: get-images
  id: 70dbfbba-2542-5716-bee4-4fdde7be0bf2
  class: GetFile
  scheduling strategy: TIMER_DRIVEN
  scheduling period: 1 sec
  auto-terminated relationships list: []
  Properties:
    Input Directory: '@DEMO@/in'
    File Filter: '.*\.jpg'
    Minimum File Age: 2 sec
    Batch Size: '10'
    Recurse Subdirectories: 'false'
- name: detect
  id: 294f9564-b985-5c58-824b-18548c51a058
  class: DetectObject
  scheduling strategy: TIMER_DRIVEN
  scheduling period: 0 sec
  auto-terminated relationships list: []
  Properties:
    Tract model service: yolo
    Target width: '640'
    Target height: '640'
    Resize mode: Letterbox
    Letterbox pad value: '0.447'
    Resize filter: Bilinear
    Color format: RGB
    Tensor shape format: CHW
    Mean: '0.0'
    Standard Deviation: '255.0'
    Pixel divisor: '1.0'
    Score output index: '0'
    Box output index: '1'
    Box format: Cxcywh
    Score activation: None
    Confidence Threshold: '0.35'
    IoU Threshold: '0.45'
    Output attribute name: detections
- name: draw
  id: 5d344ba4-201d-5381-b97e-93f171dcf767
  class: DrawBoundingBox
  scheduling strategy: TIMER_DRIVEN
  scheduling period: 0 sec
  auto-terminated relationships list: []
  Properties:
    Bounding boxes: ${detections}
    Line color: '#76B900'
    Line thickness: '3'
- name: put-annotated
  id: 9da9ed25-5395-55f1-9a8f-2793c9668f04
  class: PutFile
  scheduling strategy: TIMER_DRIVEN
  scheduling period: 0 sec
  auto-terminated relationships list:
  - success
  Properties:
    Directory: '@DEMO@/out'
    Conflict Resolution Strategy: replace
    Create Missing Directories: 'true'
- name: put-failed
  id: 04759419-b416-53c1-80a3-886c9c75544b
  class: PutFile
  scheduling strategy: TIMER_DRIVEN
  scheduling period: 1 sec
  auto-terminated relationships list:
  - success
  - failure
  Properties:
    Directory: '@DEMO@/failed'
    Conflict Resolution Strategy: replace
    Create Missing Directories: 'true'
Controller Services:
- name: yolo
  id: bcc8b62c-5c1e-5ddb-a517-c6beba413d0e
  class: TractModelService
  Properties:
    Model File Path: '@DEMO@/models/yolov8s-split-norm.onnx'
    Model format: Onnx
Connections:
- name: get-images/success/detect
  id: 5f6de6c5-e38e-57d6-98a5-e5033792cdc4
  source id: 70dbfbba-2542-5716-bee4-4fdde7be0bf2
  source relationship names:
  - success
  destination id: 294f9564-b985-5c58-824b-18548c51a058
- name: detect/success/draw
  id: 6b9ec6bc-a756-5f92-a797-74b77f7b18ba
  source id: 294f9564-b985-5c58-824b-18548c51a058
  source relationship names:
  - success
  destination id: 5d344ba4-201d-5381-b97e-93f171dcf767
- name: draw/success/put-annotated
  id: 920e0f39-713c-5e4a-b4cf-a1eee5e1adb9
  source id: 5d344ba4-201d-5381-b97e-93f171dcf767
  source relationship names:
  - success
  destination id: 9da9ed25-5395-55f1-9a8f-2793c9668f04
- name: detect/failure/put-failed
  id: cf829fb8-15db-5697-84d3-769a3faea57e
  source id: 294f9564-b985-5c58-824b-18548c51a058
  source relationship names:
  - failure
  destination id: 04759419-b416-53c1-80a3-886c9c75544b
- name: draw/failure/put-failed
  id: cd7b311b-6c90-5790-b04d-0674c12e00b9
  source id: 5d344ba4-201d-5381-b97e-93f171dcf767
  source relationship names:
  - failure
  destination id: 04759419-b416-53c1-80a3-886c9c75544b
- name: put-annotated/failure/put-failed
  id: 3b1f1c43-5c8e-5a0f-9d0e-8a7f6c2b9e14
  source id: 9da9ed25-5395-55f1-9a8f-2793c9668f04
  source relationship names:
  - failure
  destination id: 04759419-b416-53c1-80a3-886c9c75544b
Remote Process Groups: []
EOF
sed -i "s|@DEMO@|$DEMO|g" $DEMO/minifi/conf/config.yml
grep -n -E "Directory|Model File Path" $DEMO/minifi/conf/config.yml
cd $DEMO/minifi/conf
$DEMO/venv/bin/python -c "import yaml; print(len(yaml.safe_load(open('config.yml'))['Processors']))"
```

The `grep` should show four paths that all start with your home folder, like `/home/<you>/minifi-od/in`, and none of them should still say `@DEMO@`. The last line reads the file back as YAML and should print `5`, the number of processors. Anything else means the paste lost its indentation. If you'd rather clone than paste, the demo repo has the same flow as `conf/basic/config.yml`.

Here is what the settings do. GetFile takes every `.jpg` in `in/` that is at least 2 seconds old, and removes it from `in/` as it goes. DetectObject letterboxes each image to 640 by 640 with grey bars, runs the model and keeps anything scored 0.35 or higher. It writes a list of `{class_id, confidence, x_min, y_min, x_max, y_max}` to the `detections` attribute, with coordinates from 0 to 1 and COCO class ids (0 is person, 2 is car, 5 is bus), and it sets `object.count`. DrawBoundingBox reads `${detections}` and draws a green box for each object. It draws boxes only, no names. Everything after GetFile runs at a 0 sec scheduling period. At the 1 second default, each processor takes one image per second no matter how fast the model is, and I'll come back to that in Leg 2.

### Start the agent and check the log

```bash
cd $DEMO/minifi
./bin/minifi.sh run
```

The agent prints about ten lines naming its folders and then sits in the foreground of this terminal. Everything after that goes to a log file. Open a second terminal for the rest and set `DEMO` again there.

```bash
export DEMO=$HOME/minifi-od
grep -E "Enabling|\[warning\]|\[error\]" $DEMO/minifi/logs/minifi-app.log
```

You should see two lines, `Enabling 1 controller services` and `Enabling yolo`, and no `[warning]` or `[error]` lines. Don't stop at `Enabling yolo`. It gets logged even when the model fails to load, so a warning or error after it means the model didn't load.

### Feed it images

Any JPEG works. The `ultralytics` package you installed for the model build ships two test photos, so I start with those.

```bash
cp $DEMO/venv/lib/python3.12/site-packages/ultralytics/assets/*.jpg $DEMO/in/
sleep 10
ls -l $DEMO/in $DEMO/out $DEMO/failed
```

`in/` should be empty because GetFile took both images, `out/` should have `bus.jpg` and `zidane.jpg`, and `failed/` should be empty. Open the two images in `out/`. `bus.jpg` should have five green boxes, one on the bus and one on each of the four people.

![The ultralytics bus.jpg test photo after DetectObject and DrawBoundingBox: five thin green boxes, one around the whole blue city minibus and one around each of four people standing on the pavement in front of and beside it](/assets/images/minifi-od-bus.jpg)

`zidane.jpg` should have three, on the two men and one tie.

![The ultralytics zidane.jpg test photo with three thin green boxes drawn by DrawBoundingBox, one around each of the two men and one around a tie](/assets/images/minifi-od-zidane.jpg)

To run your own images, copy `.jpg` files into `$DEMO/in/`. The name has to end in lower-case `.jpg`. Each one lands in `out/` under the same name three or four seconds later, since GetFile waits until a file is 2 seconds old.

### Stopping, re-running and troubleshooting

`Ctrl+C` in the agent's terminal stops it, and `cd $DEMO/minifi && ./bin/minifi.sh run` starts it again. Images leave `in/` as they're processed, so copy them in again to re-run. `rm -rf $DEMO` removes everything this leg made.

| What you see | Why | Fix |
|---|---|---|
| `Failed to find libpython path` in the log, agent exits | the shared Python library is missing | redo **Install the OS packages**: `sudo apt-get install -y libpython3.12t64` |
| `ls $DEMO/minifi/extensions` has no `libminifi_tensor.so` | the extra extensions were not copied | redo **Install the agent with the extra extensions**. Both tarballs must be the full download, not an error page |
| `No Processor defined for DetectObject` in the log, agent exits | same as above | redo **Install the agent with the extra extensions** |
| `Could not enable yolo` in the log, after an `[error]` line that names the model file | wrong `Model File Path`, or the model is not built | check that `ls $DEMO/models/yolov8s-split-norm.onnx` lists the file, then redo the `sed` in **Write the flow** |
| images stay in `in/` | the name does not end in lower-case `.jpg` (`.JPG` and `.jpeg` are skipped), or the file is younger than 2 seconds, or the agent is not running | rename to `.jpg`, wait, check the agent's terminal |
| images land in `failed/` | DetectObject or DrawBoundingBox rejected them | `grep -F "[warning]" $DEMO/minifi/logs/minifi-app.log` shows the reason, for example `The image format could not be determined` for a file that is not an image |
| boxes all squeezed to one edge or corner | the model was split without `--normalize 640` | redo the last command of **Build the model**, restart the agent |

One naming note. The release notes call the third processor `DrawBoundingBoxes`, but the name `config.yml` needs is `DrawBoundingBox`, singular. The fourth component, `ClassifyImage`, labels a whole image with the top classes from a classification model, and Leg 2 uses it.

## Leg 2: Video from a Dashcam

DetectObject and ClassifyImage take images, and 2.26.09 doesn't have a processor that turns video into images. So I wrote one, `ExtractVideoFrames`. It's a MiNiFi C++ Python processor in the native `minifi_native` style (`describe`, `onInitialize`, `onTrigger`). It has to be native style because one clip becomes many FlowFiles, and a `FlowFileTransform` can only return one. It opens the clip in place from ListFile's `absolute.path` and `filename`, so a 400 MB clip never goes through the content repository. Its dependencies, `opencv-python-headless` and `numpy`, go in a `requirements.txt` next to it, and MiNiFi installs them into its own venv on first start.

```text
ListFile(clips/*.mp4) -> ExtractVideoFrames
  -> ClassifyImage (TractModelService "places")
  -> DetectObject  (TractModelService "yolo") -> DrawBoundingBox -> PutFile(out/)
                  \-> AttributesToJSON -> UpdateAttribute(filename=<frame>.json) -> PutFile(meta/)
failure of every stage -> its own PutFile(fail/<stage>/)
```

Everything the agent reads and writes lives under one work folder, `/tmp/minifi-detect/`. `clips/` holds the `.mp4` files ListFile watches, `out/` gets one annotated JPEG per sampled frame, `meta/` gets one JSON record per frame, and `fail/<stage>/` catches whatever a stage couldn't process. Nothing in this flow listens on a port.

### Run it on the sample clip

The repo has one 30 second clip from my dashcam, 1280 by 720 H.264 at about 30.5 fps, with the recorder's overlay still burned in. Leg 1 already installed the OS packages. The repo's staging script reads the two tarballs from `~/efm-binaries`, so copy the ones from Leg 1 there first. `make-models.sh` builds the three model files (the split YOLOv8s, the Places365 ResNet18 and its labels) into `models/build/`.

```bash
git clone https://github.com/cldr-steven-matison/MiNiFi-C-Object-Detection.git && cd MiNiFi-C-Object-Detection
mkdir -p ~/efm-binaries && cp $DEMO/downloads/*.tar.gz ~/efm-binaries/
bash models/make-models.sh                 # the three model files, into models/build/
bash scripts/stage.sh x86_64               # base + extra extensions, one minifi.tar.gz
bash scripts/install.sh ~/efm-binaries/staging/binaries/cpp/linux/2.26.09/minifi.tar.gz ~/minifi-cpp-2.26.09
MODELS_DIR=$PWD/models/build bash scripts/run-agent.sh conf ~/minifi-cpp-2.26.09     # foreground, C2 off
```

`run-agent.sh` copies the models into the agent, fills in the flow's `@MINIFI_HOME@` and `@WORK_DIR@` tokens, lays a C2-off drop-in and the Python processor over the agent, and runs it in the foreground. Stop the Leg 1 agent first. On the first start the agent builds its venv and installs the two packages, which takes about 20 seconds. Then from a second shell, in the clone, check the log, hand the agent the clip and run the check.

```bash
grep -E "Enabling|\[warning\]|\[error\]" ~/minifi-cpp-2.26.09/logs/minifi-app.log   # Enabling places, Enabling yolo, and no [warning] or [error]
cp sample/dashcam-street-30s.mp4 /tmp/minifi-detect/clips/
bash scripts/check-run.sh                  # NOT YET while it works, PASS in about a minute
```

At the default 1 frame per second the clip comes out to about 30 frames. The check passes when every frame has an annotated image and a JSON record and nothing is in `fail/`.

```text
annotated 30  json 30  failures 0
boxes   car 68, person 4, truck 3, traffic light 1, bus 1
scene   highway 26, residential_neighborhood 2, industrial_area 2
PASS
```

Each JSON record has the clip, the frame, its time, the boxes and the scene. Here is the `scene` part of one frame, the top three Places365 labels with their confidences, plus the box count.

```json
"scene": [
  {"class_id": 175, "confidence": 0.478, "class_name": "highway"},
  {"class_id": 283, "confidence": 0.102, "class_name": "residential_neighborhood"},
  {"class_id": 192, "confidence": 0.082, "class_name": "industrial_area"}
],
"object.count": "6"
```

### The first field test, and the overlay again

Before the repo existed, my first field test of MiNiFi object detection was this flow in a Kubernetes dev pod, run twice on the first 60 seconds of one dashcam clip at 2 frames a second. Flow v1 needed no code. `ExecuteProcess` ran a script on a timer that called `ffmpeg -vf fps=2`, and `GetFile` picked up the frames. That's the quickest way to try the detection components before writing any Python. Flow v2 is the `ExtractVideoFrames` flow above, with the recorder's overlay masked.

| | v1, ffmpeg into GetFile | v2, ExtractVideoFrames with the mask |
|---|---|---|
| frames in, annotated, JSON, failures | 120, 120, 120, 0 | 123, 123, 123, 0 |
| boxes | 212 | 210 |
| class 74, "clock", on the gear ring | 25 | 0 |

The same overlay problem from the Hailo showed up here too. In v1 the gear ring came back as a clock 25 times.

![Flow v1 on a residential street: two pickup trucks and several small cars boxed in green, with the dashcam's own speed, gear ring, G-force and RPM overlay still on the picture and one box reaching down over the G-force readout](/assets/images/minifi-od-hud-false-positives.jpg)

`Mask HUD pdr` in `ExtractVideoFrames` blacks out the speed, the gear ring and the G and RPM band before the frame gets to the model, and you can see the black in the saved v2 picture.

![Flow v2 on a residential street: the dashcam overlay masked out as two black squares in the top corners, with a green box on a pickup truck at the left and a small box on a vehicle in a driveway at the right](/assets/images/minifi-od-hud-masked.jpg)

The mask is on by default in the repo. For your own clean footage, regenerate the flow without it with `python3 flow/build_flow.py --mask none` and restart the agent. `--version v1` builds the no-code variant. The script needs PyYAML, either `pip install -r flow/requirements.txt` in a venv or `sudo apt-get install -y python3-yaml`.

:warning: **The black mask throws off the scene model.** In one cut, a residential street with palms read `home_theater` on 12 of 21 frames, because the black bands look like a letterboxed screen. In an offline test a mid-gray fill turned a garage cut into `garage` on 20 of 21 frames. That one is specific to my footage, and it's another reason to use `--mask none` on clean video.
{: .notice--warning}

### The 1 second default schedule

My first runs came in at exactly 1.000 seconds per frame, no matter how fast inference was. A MiNiFi C++ processor at the default 1 sec schedule takes one FlowFile per trigger, so any processor left at 1 sec caps the whole flow at one frame a second. In the repo's flow everything from `classify` to the last PutFile runs at 0 sec, and only the failure sinks keep 1 sec. With that fixed, a pod with 6 CPUs and 3Gi scores a frame in 0.458 s, about 2.2 frames a second, across classify, detect, draw and both PutFiles.

### ClassifyImage and the scene label

For the scene label I used the CSAIL Places365 ResNet18. My first try was an ImageNet model, but ImageNet names objects, not places, and it called a street frame a water tower. Places365 names places like `highway`, `street` and `parking_garage_indoor`, which is what you want for a dashcam. Two settings matter. The export gives logits, so `Score activation` is `Softmax`. And `Output attribute name` has to be `scene`. If you leave it empty, ClassifyImage replaces the JPEG with its own JSON and `detect` never gets an image.

Tract's bilinear resize is antialiased, the same path PIL and torchvision take, which is how the model was trained. I checked Tract against onnxruntime on 62 frames, rebuilding each frame the agent saw, and the top-1 label agreed on 61. The one miss was a near tie between `wet_bar` at 0.190 and `kitchen` at 0.198. The script for that check is `tools/places_parity.py` in the repo.

## Leg 3: A Kubernetes Pod and the EFM Flow Designer

The same flow runs as a pod, and that pod can be enrolled in Edge Flow Manager and get its flow from the Designer. I don't use the vendor image here. It's x86_64 only and has no extra extensions, so it can't run what the edge box runs. The repo builds its own image on `ubuntu:24.04` with python3.12 and a uid 1000 user, and the Deployment is limited to 6 CPU and 3Gi, the same as an 8 GB Orin Nano.

```bash
bash k8s/build.sh       # minifi-detect:2.26.09-b42, into minikube (MINIKUBE_PROFILE) or docker
bash k8s/apply.sh       # namespace minifi-detect, ConfigMap from conf/, Deployment minifi-detect-bench
P=$(kubectl -n minifi-detect get pod -l app=minifi-detect-bench -o name)
kubectl -n minifi-detect exec $P -- grep -E "Enabling|\[warning\]|\[error\]" /home/minifi/minifi-cpp-2.26.09/logs/minifi-app.log
kubectl -n minifi-detect cp sample/dashcam-street-30s.mp4 ${P#pod/}:/tmp/minifi-detect/clips/
kubectl -n minifi-detect exec $P -- sh -c 'ls /tmp/minifi-detect/out | wc -l; ls /tmp/minifi-detect/meta | wc -l; find /tmp/minifi-detect/fail -type f | wc -l'
```

The agent logs to `logs/minifi-app.log`, not stdout, so the Deployment mounts `logs/` on an `emptyDir` that survives a crash. To see a startup abort, copy the pod with `kubectl debug <pod> --copy-to=minifi-dbg --container=minifi -- sleep 900` and run `run-agent.sh` by hand. Also know that a Python module that fails to import fails the whole flow load, not just its own processor.

### Enroll the pod in Edge Flow Manager

EFM 2.3.1 serves a 2.26.09 agent with no upgrade and no restart. Set these once.

```bash
export EFM_API=http://<efm-host>:10090/efm/api
export EFM_CLASS=MiNiFiCppDetect
```

Create the class with `POST $EFM_API/agent-classes`, or in the EFM UI. Then stage the `--with-models` build, which bakes `ExtractVideoFrames`, its requirements and the models into the tarball so the agent's first heartbeat already reports the whole palette, and copy it to where EFM's agent deployer serves from.

```bash
bash scripts/stage.sh x86_64 --with-models
E=$(kubectl get pod -n <efm-ns> -l app=efm -o jsonpath='{.items[0].metadata.name}')
(cd ~/efm-binaries/staging && tar -cf - binaries/cpp/linux/2.26.09/minifi.tar.gz \
  | kubectl exec -i $E -n <efm-ns> -- tar -xf - -C /opt/efm/efm-2.3.1.0-2/agent-deployer/)
curl -s $EFM_API/agent-deployer/parameters/$EFM_CLASS        # lists cpp 2.26.09
```

Don't write the deployer command by hand. Ask EFM for one so EFM mints the agent identifier, and use one command per agent.

```bash
BASE_URL=http://efm.<efm-ns>.svc:10090/efm/api bash scripts/efm-generate-command.sh linux minifi > deployer-command.json
bash k8s/efm-enroll.sh deployer-command.json     # ConfigMap minifi-detect-deployer + Deployment minifi-detect-efm
```

Before you enroll, set `EFM_HEALTH` in `k8s/efm.yaml` to your EFM's actuator URL and change `BASE_URL` to however your pod reaches EFM. The pod waits for the health endpoint, runs the deployer in `/home/minifi/minifi-cpp-efm`, and tails the agent log.

:warning: **Set `MINIFI_HOME` to the deployer's install folder.** The image's own `MINIFI_HOME` points at the bench install. Without the override in the Deployment, the deployed binary runs the bench tree with C2 off and never reaches EFM. The repo's Deployment already sets it.
{: .notice--warning}

### Build and publish the flow from the Designer

I build the class flow through the Designer API from the same `conf/config.yml` the bench runs, so the bench and the class are the same flow. The scripts in `flow/` need PyYAML, same as Leg 2.

```bash
python3 flow/efm_flow.py pin           # pin the Designer palette to the agent's manifest
python3 flow/efm_flow.py build         # controller services, processors, connections
python3 flow/efm_flow.py validate
python3 flow/efm_flow.py publish "first publish"
python3 flow/efm_flow.py export        # flow/MiNiFiCppDetect-flow-export.json
```

![The class flow on the EFM Flow Designer canvas: list-clips, extract-frames, classify and detect down the middle, the drawing leg to the lower left, the JSON leg to the lower right, and a PutFile failure sink beside every stage](/assets/images/minifi-od-efm-designer.png)

A few things in the Designer cost me time. EFM validates relationships that `config.yml` lets slide. In 2.26.09 UpdateAttribute has a `failure` relationship and AttributesToJSON has none, so wire exactly what the manifest lists. When you change a property, change it in place with `python3 flow/efm_flow.py set extract-frames "Frames Per Second=0.25"` and then `publish`. If you clear the draft and rebuild, ListFile gets a new id, its state resets, and the next publish reprocesses every clip in the folder. And the palette comes from two places. ListFile, PutFile, AttributesToJSON and UpdateAttribute come from `minifi-standard-processors 2.26.09`. DetectObject, DrawBoundingBox, ClassifyImage and TractModelService come from `minifi_tensor 0.1.0`, and ExtractVideoFrames from its own `.py` artifact.

The agent log should show `Enabling places` and `Enabling yolo` (two TractModelService instances in one agent) with no `[warning]` or `[error]` line after them. To test the published flow I cut three 12 second pieces from one clip with `ffmpeg -ss <t> -t 12 -c copy`. Pick windows from the middle of a drive. The first and last minutes of a clip are the garage or a parking lot, where the detector finds a water heater and calls it a refrigerator.

| Cut | Frames in, annotated, JSON, failures | Boxes | Scene top-1 |
|---|---|---|---|
| 0 s, the garage | 21, 21, 21, 0 | 49, bench clutter | indoor labels such as `wet_bar` and `chemistry_lab` |
| 45 s, leaving | 21, 21, 21, 0 | 36, with 15 truck, 13 car, 5 person, 3 stop sign | `home_theater` on 12 of 21, the mask effect from Leg 2 |
| 240 s, the street | 20, 20, 20, 0 | 65, with 56 car, 5 person, 4 truck | `highway` on 19 of 20 |

With both models loaded, classify, detect, draw and both PutFiles take 0.458 s per frame in the pod, and the agent peaks at about 1.0 GiB of memory.

## Leg 4: The Same Flow on a Jetson Orin Nano

Next I moved it to the Orin Nano 8 GB (6 Arm cores, Ubuntu 24.04, python3.12), running the aarch64 build with the same published flow. Tract runs on the CPU. Nothing in this flow uses the GPU or the Hailo-8.

1. Run `bash scripts/stage.sh aarch64 --with-models` and serve the result from EFM's `linuxaarch64/2.26.09` folder, the same way as Leg 3. `agent-deployer/parameters/$EFM_CLASS` should then list `linuxaarch64`.
2. On the Jetson, check that `libpython3.12t64` and `python3.12-venv` are installed and that `curl $EFM_API/../actuator/health` answers 200.
3. Clear the service name. EFM 2.3.1's C++ deployer ignores `serviceName`, hardcodes `minifi`, and stops if `/usr/local/lib/systemd/system/minifi.service` exists, so move an old unit out of the way first.
4. Run `bash scripts/efm-generate-command.sh linuxaarch64 $USER > deployer-command.json`, then run its command as that user in `~/minifi-cpp-efm`, so the install home matches the published flow's `--home`. If your user isn't `minifi`, build the class flow with `python3 flow/efm_flow.py build --home /home/$USER/minifi-cpp-efm/nifi-minifi-cpp-2.26.09`.
5. On the MacBook, `bash source/serve-clips.sh` serves the sample clip on :8787. Point `bash scripts/fetch-clips.sh http://<mac-ip>:8787/` at it from the Jetson, and watch `logs/minifi-app.log` and `check-run.sh`.

On the first start the venv and pip install took about 17 seconds, then the flow arrived from EFM, then `Enabling places` and `Enabling yolo` showed up in the log. When you run the deployer as a normal user, it starts the agent as a plain background process with no systemd unit. `minifi.sh start` and `minifi.sh stop` both answer "not installed as a service", and the agent won't come back after a reboot. I start it detached from the install folder and stop it with SIGTERM.

```bash
cd ~/minifi-cpp-efm/nifi-minifi-cpp-2.26.09
setsid nohup ./bin/minifi.sh run > /dev/null 2>&1 < /dev/null &
kill -TERM "$(pgrep -x minifi)"          # finishes the processor run in progress, then exits
```

A stopped agent keeps whatever FlowFiles are still queued in its repositories and works them off first on its next start, including frames from clips you may not care about anymore.

![A frame from the Jetson Orin Nano scored on the CPU: green boxes on parked cars, two white cars ahead and a pedestrian on the shoulder, with the dashcam overlay masked black in the top corners](/assets/images/minifi-od-nano-cpu.jpg)

Then I ran the pod's three cuts again on the Nano, the exact same files, and compared them frame by frame.

| | x86_64 pod, 6 CPU and 3Gi | Orin Nano 8 GB, CPU only |
|---|---|---|
| per frame, classify, detect, draw and both PutFiles | 0.458 s, about 2.2 frames/s | 1.87 s, about 0.53 frames/s |
| agent memory with both models loaded | about 1.0 GiB peak | about 376 MiB RSS |
| scene top-1 against the other box | | 59 of 62 frames agree |

The Nano is 4.1 times slower than the pod. The 3 scene misses are near ties less than 0.01 apart. Each box difference is one low-confidence box in or out at the 0.35 threshold, because aarch64 and x86_64 Tract don't round exactly the same way.

## Leg 5: The MiNiFi Bar on a Live X Stream

The last step was putting MiNiFi on the stream. NanoStream already played the dashcam clips at 30 fps with the Hailo-8's boxes and a band of counters across the top. I added a band along the bottom that shows the MiNiFi agent's own result for the second that's on screen, and I call it the MiNiFi bar. Hailo is Nano green on top and MiNiFi is cyan along the bottom, so you can tell the two engines apart.

![A NanoStream frame with the MiNiFi bar along the bottom: the state chip reads IN SYNC, 83 images scored at 1.9 seconds each, counters of 1 person, 4 cars and 1 truck, and the Places365 scene highway at 48 percent, with the health panel top left](/assets/images/minifi-od-minifi-bar.jpg)

The bar shows the agent's images scored, seconds per image, CPU and memory, eight object counters for the frame at the playhead, the Places365 top three, and a timeline with a tick for every frame the agent has scored. Its state chip reads `IN SYNC`, `BEHIND <n>s`, `AHEAD <n>s`, `PREV CLIP` or `NEXT CLIP`, `QUEUED` or `AGENT DOWN`. Drawing it costs 0.18 ms per frame at the median.

### What you need to repeat it

You need a Jetson Orin Nano with a Hailo-8 in its M.2 slot, the Hailo driver and HailoRT's Python wheel already installed, a stream key from X Media Studio (Producer, Sources), and a box that serves the clips. On a MacBook, `bash mac/install-launchd.sh "/Volumes/<drive>/<clips folder>"` serves the folder on port 8787 and keeps it up. The Mac is in my loop because the dashcam drive is HFS+ and L4T has no module for it. The MiNiFi side is Leg 4's agent with one change, Frames Per Second at 0.25. NanoStream matches the bar to the picture by frame count, so the flow and NanoStream's `--minifi-fps` have to agree.

```bash
python3 flow/build_flow.py --fps 0.25                                    # bench: rewrite conf/config.yml at 0.25 fps
python3 flow/efm_flow.py set extract-frames "Frames Per Second=0.25"      # EFM class: change it in place, then publish
```

At 0.25 fps a 10 minute clip is 150 frames, and the agent scores about 1.8 s per frame next to the stream. The renderer keeps two clips ahead of the one playing and hard-links each one into `/tmp/minifi-detect/clips/` when its download finishes. Before a clip plays it checks that the agent has scored 90 % of it, and holds on a card until it has. The stream key goes in `~/.x-stream.env` as `X_KEY=<key>`, never in a command or a repo. Here is the run order, with the agent started as in Leg 4:

```bash
git clone https://github.com/steven-matison/NanoStream && cd NanoStream
NANOSTREAM_VENV=~/my-hailo-venv ./install.sh       # the venv that holds hailort; omit to create ~/.nanostream/venv
nano-stream health                                 # the daemon's models and the Hailo die temperature
nano-stream keeper                                 # the always-on encoder, publishing to the local MediaMTX
nano-stream start http://<mac-ip>:8787/            # the renderer, feeding the keeper
nano-stream relay                                  # copy the local stream to X, no re-encode
nano-stream status                                 # keeper, renderer, relay, the die
```

Press Go Live in Media Studio once the source shows as receiving. The X player runs 15 to 30 seconds behind the browser preview at `http://<jetson-ip>:8889/nano/`. To stop, go in reverse order with `nano-stream relay-stop`, `nano-stream stop` and `nano-stream keeper-stop`.

### The first run with MiNiFi on X

The first time both engines went out together was a two hour run: [the first run with MiNiFi](https://x.com/i/broadcasts/2LPLveWlZrBjZJ). Six cores weren't enough for everything. With x264, the plate OCR, Tract and a Chromium window on the Nano's desktop all competing, the load hit 15 to 20. The keeper showed its card 34 times in twelve minutes, with gaps of 1.6 to 21.7 seconds, and the agent slowed from 1.8 to 4.3 seconds per frame. A 20 minute clip is 313 frames at 0.25 fps, and at that speed it took longer to score than to play.

The first thing I tried was `renice -n 15 -p <pid>`, and it did nothing, because on Linux that changes one thread and the agent has 42. What fixed it was pinning every thread to two cores.

```bash
taskset -a -p -c 4,5 <pid>                          # every thread of the agent, cores 4 and 5
renice -n 15 -p $(ls /proc/<pid>/task)              # and every thread's priority
```

With the agent on cores 4 and 5 and Chromium closed, the card gaps went away and the agent held 1.8 seconds per frame. The renderer does this itself now while it runs (cores 4 and 5 at nice 15, re-applied every 2 seconds), and `nano-stream agent-pin 4,5 15` is the one-shot pin for when it's not running.

One more thing I learned on that run. The agent scores a clip in order, but `ExtractVideoFrames` releases all of a clip's frames in one session, and downstream they aren't taken in sample order. On one long clip the agent started at sample 245 of 313. The bar used to say `SYNCING` for that stretch. Now it shows the nearest scored frame ahead as `AHEAD <n>s`, or the agent's newest result when the clip has none. If you need in-order results, sort by `video.frame`.

### The five hour end to end run

With all of the fixes in, I did a five hour end to end run on X with a USB mic, the bar on and the agent scoring behind it: [the five hour end to end run](https://x.com/i/broadcasts/2OdWXpjVeQWvZo). The keeper was up 5 h 48 min and played clips 12 to 32 of the 269 in the folder.

| | |
|---|---|
| One encoder, start to stop | 5 h 37 min, 607,310 frames at 30 fps, 3.58 Mbit/s |
| Renderer | 590,599 frames handed to the encoder, 513,337 inference passes, 0 daemon errors |
| Freezes after the first 27 minutes of that encoder | 17 in all, 53.6 s, which is 0.29 % of the time, the longest 7.3 s |
| Scoring cards | 3, of 396 s, 234 s and 463 s |
| The agent | scoring 46 % of the run, 1.8 s a frame on its two cores |
| Hailo die | 82 °C under the show, 65 °C idle the next morning |

The encoder died once early in the run, before I loaded the paced download, and X saw a 16.2 second gap. None of the 17 freezes after that got close to X's 10 second cutoff. Every freeze lined up with a clip download or the agent's scoring, and none happened when both were idle. The eMMC is the only disk on the Nano, and a download next to a playing clip had it 99 % busy. Pacing the download in 4 MB synced blocks with a rest between them brought that down to about 35 %. A scoring card is the renderer waiting for the agent. A long clip queued behind two short ones shows up too late to be scored in time, no matter how fast the agent is, because a clip needs about 0.4 of its own length in scoring.

## What NOT to do

- Don't leave a processor at the 1 sec default schedule. One FlowFile per trigger caps the flow at one frame a second.
- Don't trust `Enabling yolo` on its own. It prints even when the model fails to load. Grep for `[warning]` and `[error]` too, and count the boxes on `bus.jpg`.
- Don't run `efm_flow.py clear` and `build` on a flow you're changing. ListFile gets a new id, its state resets, and the next publish reprocesses every clip in the folder. Use `set` to change a property.
- Don't `renice -p` a MiNiFi C++ agent and call it done. It reaches one of 42 threads. Pin it with `taskset -a -p -c 4,5`.
- Don't leave clips sitting in `/tmp/minifi-detect/clips/`. The Nano's eMMC is the only disk and was 88 % used. A clip link that outlives its cache copy keeps the clip's blocks, and two stale links held 2.2 GB and pushed the disk to 95 %. Anything you put in that folder by hand, `fetch-clips.sh` included, is never cleaned up, and ListFile scores it too.
- Don't open Chromium on the Jetson during a show. It costs about a core, and six cores won't hold the stream, the agent and a browser at once.
- Don't expect `minifi.sh start` to work on an agent the EFM deployer installed without root. There is no service. Use `setsid nohup ./bin/minifi.sh run`.

## Links

- [MiNiFi-C-Object-Detection](https://github.com/cldr-steven-matison/MiNiFi-C-Object-Detection), the demo repo with every script, flow and the sample clip
- [NanoStream](https://github.com/steven-matison/NanoStream), the Jetson, Hailo-8 and X stream app
- [Hacking The Jetson](https://cldr-steven-matison.github.io/blog/Hacking-The-Jetson/), the Jetson Orin Nano build
- [Cloudera Edge Management C++ Agent 2.26.09](https://cldr-steven-matison.github.io/release/cloudera-edge-management-c-agent-2.26.09/), the release post
- [How to AI with MiNiFi](https://cldr-steven-matison.github.io/blog/How-to-AI-with-MiNiFi/)
- [The Complete Guide to Edge Flow Management](https://cldr-steven-matison.github.io/blog/The-Complete-Guide-to-Edge-Flow-Management/)
- [MiNiFi C++ release notes](https://docs.cloudera.com/cem/2.4.0/release-notes-minifi-cpp/topics/cem-minifi-cpp-agent-updates.html)
- [MiNiFi C++ download locations](https://docs.cloudera.com/cem/2.4.0/release-notes-minifi-cpp/topics/cem-minifi-cpp-download-locations.html)
- [CEM archive for the 2.26.09 agents](https://archive.cloudera.com/p/cem-agents/2.26.09/)
- [Cloudera Edge Management 2.3.1 documentation](https://docs.cloudera.com/cem/2.3.1/index.html)
- [Ultralytics YOLOv8](https://docs.ultralytics.com/models/yolov8/)
- [sonos/tract](https://github.com/sonos/tract), the CPU inference runtime behind `TractModelService`
- [Places365](http://places2.csail.mit.edu/)
- The X broadcasts:
  - [The first run, overnight after the Hailo was set up](https://x.com/i/broadcasts/2XyJJZNoQEznpB)
  - [The six hour Hailo run](https://x.com/i/broadcasts/2YRnOLVRKPzXmz)
  - [The two hour run, the first with MiNiFi](https://x.com/i/broadcasts/2LPLveWlZrBjZJ)
  - [The five hour end to end run with the optimizations](https://x.com/i/broadcasts/2OdWXpjVeQWvZo)

## {{ page.title }}
If you would like a deeper dive, hands on experience, demos, or are interested in speaking with me further about {{ page.title }} please reach out to schedule a discussion.
