---
layout: single
title: "How To: Local AI on a Cloudera MacBook with Gemma 4 and Claude Code"
date: 2026-12-07
excerpt: "Run Gemma 4 on an Apple Silicon MacBook with Ollama, point Claude Code at it with one shell function, and let it drive a full Cloudera Private Cloud ECS deploy and the Cloudera AI Workbench on AWS through a step card and two hooks."
classes: wide
categories:
  - blog
tags:
  - gemma
  - ollama
  - claude-code
  - local-ai
  - cloudera-ai
  - aws
  - ecs
header:
  teaser: /assets/images/local-ai-cloudera-macbook-gemma4.png
---

My Cloudera MacBook has 48 GB of unified memory and an M4 Pro, and most days that memory goes to minikube. Then Google shipped Gemma 4 under Apache 2.0, Ollama put it in their library, and I wanted to know if Claude Code could run on a model that lives entirely on the laptop while my normal `claude` keeps going to the company AI gateway like nothing changed. A hello-world prompt was never going to answer that, so I gave Gemma a real job, a full Cloudera Private Cloud ECS deploy on AWS with the Cloudera AI Workbench on top, about four hours of Ansible from preflight to teardown. It took five runs to get one clean pass. This post is everything from the install to that fifth run, so you can pick the right Gemma 4 for your Mac, get Ollama serving it on loopback, wire Claude Code to it with one shell function, and steal the step card and hooks that kept the model on task.

<img src="/assets/images/local-ai-cloudera-macbook-gemma4.jpg" alt="Local Gemma 4 driving a Cloudera AI Workbench deploy, Claude Code and Ollama on 127.0.0.1 with a step card and hooks as guard rails">

## Which Gemma 4 Fits Your Mac

Google publishes how much memory each Gemma 4 size needs for inference. The figure is the weights plus about 20% overhead, and it does not include the KV cache, which grows with the context you give it.

| Model | BF16 | SFP8 | Q4_0 |
|---|--:|--:|--:|
| E2B | 11.4 GB | 5.7 GB | 2.9 GB |
| E4B | 17.9 GB | 8.9 GB | 4.5 GB |
| 12B | 26.7 GB | 13.4 GB | 6.7 GB |
| 26B A4B (MoE, about 4B active) | 57.7 GB | 28.8 GB | 14.4 GB |
| 31B (dense) | 69.9 GB | 34.9 GB | 17.5 GB |

On a Mac the GPU shares that unified memory with macOS, your browser and Claude Code itself, so here is how I would map it to the MacBooks people actually carry.

| Unified memory | Pick | Why |
|---|---|---|
| 24 GB | 26B A4B is tight, E4B or 12B is comfortable | The 26B needs about 16.5 GB at 64K context, which leaves roughly 7 GB for everything else |
| 36 GB | 26B A4B at 64K, or 128K if you need it | About 19 GB left at 64K, and 128K adds roughly 1.3 GB of KV |
| 48 GB | 26B A4B, up to 256K | The configuration I measured |
| 64 GB | 26B A4B, or the 31B dense | The 31B reads all of its weights for every token, so expect it to decode slower than the MoE |

The 26B is the one I wanted. It is a mixture of experts with about 4B parameters active per token, so it decodes like a small model and answers like a big one, and its KV cache stays small because only 5 of its 30 layers attend to the whole context while the other 25 use a sliding window of 1,024 tokens. I measured 1,880 MiB of KV at 64K, 3,160 MiB at 128K and 5,520 MiB at 256K.

:information_source: Every number in the next section comes from my M4 Pro with 48 GB. I have not run an M5, or a 24, 36 or 64 GB machine, so treat those rows as my arithmetic, and expect a chip with less memory bandwidth than a Pro to decode slower than mine.
{: .notice--info}

## What Gemma 4 Does on an M4 Pro

Ollama has two 26B A4B tags worth your time. `gemma4:26b-a4b-it-qat` is Google's quantization-aware Q4 build on the llama.cpp runner, and `gemma4:26b-mlx` runs on Apple's MLX runner. Both come with completion, vision, tools and thinking, and thinking is on by default.

| | `gemma4:26b-a4b-it-qat` | `gemma4:26b-mlx` |
|---|---|---|
| Runner | llama.cpp | MLX |
| Size | 16 GB (14.44 GB weights, 1.19 GB vision projector) | 18 GB, nvfp4 |
| Memory at 64K | 16,475 MiB projected | 17.0 GiB wired |
| What `ollama ps` shows | 1.7 GB | 18 GB |
| Free memory with it loaded | 54% | 55% |
| Decode at 64K | 71.0 and 67.9 tok/s | 61.6 and 67.9 tok/s |
| Image, 1920x1080 dashboard | 5 of 5 | 5 of 5, 6.9 s |

That `ollama ps` row fooled me at first. For the QAT tag it only counts the part of the model that is not memory mapped, so it tells you 1.7 GB for a model that needs about 16 GB. The projected figure in the llama.cpp load log is the one to plan around. Swap stayed at 0 through every test I ran.

On the QAT tag decode holds between 68 and 72 tok/s at every context size, and prefill, the speed it reads your prompt, runs about 560 tok/s on the 25K-token prompt Claude Code sends before you type anything. For long context I used a needle test, one line hidden at about 10% depth in 100K to 240K tokens of markdown, with the question at the end. Gemma found it both times.

| Context | KV cache | Needle prompt | Prefill | Read time | Decode at depth | Free memory |
|---|--:|--:|--:|--:|--:|--:|
| 64K | 1,880 MiB | not run | | | | 54% |
| 128K | 3,160 MiB | 117,389 tok | 215 tok/s | 9.1 min | 27.3 tok/s | 51% |
| 256K | 5,520 MiB | 236,217 tok | 93 tok/s | 42.3 min | 12.3 tok/s | 46% |

The memory barely moves as the context grows, but the read time goes from seconds to 42 minutes, so on this Mac the thing that limits you is prefill time and I run at 64K for daily work.

For vision I gave it a 1920x1080 screenshot of one of my dashboards, a title, a clock and three panel figures, and asked for the values back as JSON. It got all five. My own answer key had the clock wrong, and when Gemma came back with `00:38:00` I zoomed in on the full-resolution crop and Gemma was the one that was right.

## Install Ollama and Pull Gemma 4

```bash
brew install ollama
ollama pull gemma4:26b-mlx
ollama pull gemma4:26b-a4b-it-qat
```

Heads up that Homebrew upgrades outdated dependencies along with a new formula. On my Mac that moved `python3` to 3.15.2 and brought `openssl@4`, `sqlite`, `xz` and `x265` with it, so check any virtualenv you built on the old interpreter. I installed the formula and not the app, which means no sudo, no launch agent, and nothing serving until you start it yourself.

```bash
OLLAMA_HOST=127.0.0.1:11434 OLLAMA_NO_CLOUD=1 OLLAMA_CONTEXT_LENGTH=65536 ollama serve
```

Give that its own terminal tab. `OLLAMA_HOST=127.0.0.1:11434` keeps the server on loopback so nothing else on your network can reach it, `OLLAMA_NO_CLOUD=1` turns off the `:cloud` model tags, and since I never sign in to Ollama either, no prompt or file leaves the Mac. `OLLAMA_CONTEXT_LENGTH=65536` is there because Claude Code sends about 25K tokens of system prompt and tool schemas before you say a word, and you want room for a conversation on top of that. At 64K my Mac still had more than half its memory free.

Before you put Claude Code in front of it, hit the Anthropic Messages endpoint with curl. If this fails, you know the problem is Ollama and not Claude Code.

```bash
curl -s http://127.0.0.1:11434/v1/messages -H 'content-type: application/json' -H 'x-api-key: ollama' -H 'anthropic-version: 2023-06-01' -d '{"model":"gemma4:26b-mlx","max_tokens":1024,"messages":[{"role":"user","content":"reply with the single word ollama-ok"}]}'
```

You should get a JSON message back with two content blocks, a `thinking` block and then a `text` block that says `ollama-ok`, and a `stop_reason` of `end_turn`. Gemma thinks before it answers, so give it room. My first try used `max_tokens` 64, the thinking ate the whole budget, and no text block came back at all. The first call also loads the model, so give it a moment, and after that `ollama ps` should show the model at 100% GPU with a context of 65536.

## The claude-ollama Function

This goes in your `~/.zshrc`. Open a new shell after you add it.

```zsh
claude-ollama() {
  (
    local m=${CLAUDE_OLLAMA_MODEL:-gemma4:26b-mlx}
    unset ANTHROPIC_API_KEY
    export ANTHROPIC_BASE_URL=http://127.0.0.1:11434
    export ANTHROPIC_AUTH_TOKEN=ollama
    export ANTHROPIC_MODEL=$m ANTHROPIC_SMALL_FAST_MODEL=$m
    export ANTHROPIC_DEFAULT_OPUS_MODEL=$m ANTHROPIC_DEFAULT_SONNET_MODEL=$m ANTHROPIC_DEFAULT_HAIKU_MODEL=$m
    export CLAUDE_CODE_SUBAGENT_MODEL=$m
    export CLAUDE_CODE_MAX_OUTPUT_TOKENS=16384
    export CLAUDE_CODE_MAX_CONTEXT_TOKENS=65536
    export CLAUDE_CODE_ATTRIBUTION_HEADER=0
    claude "$@"
  )
}
```

The parentheses are the important part. The whole body runs in a subshell, so none of these exports ever reach your normal shell, and plain `claude` keeps going wherever it went before, which for me is the company AI gateway.

Inside, `m` picks the tag, MLX by default, and you can override it per launch with `CLAUDE_OLLAMA_MODEL`. The `unset` keeps an API key from your normal setup from riding along to a local server. `ANTHROPIC_BASE_URL` and `ANTHROPIC_AUTH_TOKEN` point Claude Code at Ollama, which ignores the token, but Claude Code wants to send one. Then come the model variables. Setting `ANTHROPIC_MODEL` alone is not enough on a corporate laptop, because the gateway setup also sets the default Opus, Sonnet and Haiku models and the sub-agent model, and if you leave those alone the first sub-agent asks Ollama for a `claude-*` model it has never heard of. The same goes for the output cap. My gateway setup carries `CLAUDE_CODE_MAX_OUTPUT_TOKENS=100000`, which is bigger than the whole 64K context, so the function drops it to 16384.

`CLAUDE_CODE_MAX_CONTEXT_TOKENS=65536` tells Claude Code how big the window really is. It does not recognize `gemma4:26b-mlx`, so without this line every session prints that it assumes a context window of 1M tokens, and it will happily run past the 64K the server holds without ever compacting. With the line in, the warning goes away. The last export, `CLAUDE_CODE_ATTRIBUTION_HEADER=0`, has a story of its own in the next section.

Test it in order, starting with the one-shot.

```bash
claude-ollama -p "reply with the single word ollama-ok"
```

Then start `claude-ollama` interactively and ask it for a Read, a Bash `ls`, a Write and an Edit. All four worked for me. Last, open a fresh shell, run plain `claude`, and watch the Ollama log stay quiet.

Switching between the two is just picking which command you start. You will not find Gemma under `/model` inside plain `claude`, because a session's endpoint is fixed when it starts and `/model` only lists what that endpoint serves. If you want the llama.cpp tag instead, start the session like this.

```bash
CLAUDE_OLLAMA_MODEL=gemma4:26b-a4b-it-qat claude-ollama
```

## The Prompt Cache Fix

My first real Claude Code session on Gemma took 4m25s for a four-step task, and every single turn sat for about 47 seconds before anything happened. The server log showed me why.

```text
task 24 | new prompt, n_ctx_slot = 65536, n_keep = 4, task.n_tokens = 25115
task 24 | forcing full prompt re-processing due to lack of cache data
task 24 | prompt eval time =   44748.19 ms / 25115 tokens (    561.25 tokens per second)
```

llama.cpp was re-reading the whole 25K-token prompt on every turn because it could not find anything to reuse. So I restarted the server with `OLLAMA_DEBUG_LOG_REQUESTS=1` and diffed two back-to-back request bodies. Ahead of the new turn, the only thing that changed from one request to the next was the very first system block.

```text
x-anthropic-billing-header: cc_version=2.1.169.072; cc_entrypoint=cli; cch=37c63;
x-anthropic-billing-header: cc_version=2.1.169.072; cc_entrypoint=cli; cch=cb93d;
```

That `cch=` is a hash, and it is new on every request. Gemma's chat template renders the system prompt first, so two requests shared only their first 41 tokens and everything after that was a cache miss. Claude Code leaves the line out when `CLAUDE_CODE_ATTRIBUTION_HEADER` is set to `0`, and here is the same session with and without it.

| Same four-step session | Header on | `CLAUDE_CODE_ATTRIBUTION_HEADER=0` |
|---|---|---|
| llama.cpp, QAT | 4m25s, every turn about 47 s | 1m40s, turns 3 and later read 63 to 122 tokens in about 1 s |
| MLX | 4m24s, `matched=41` every turn | 1m30s, turns 3 and later about 2.5 s |

Turn 2 still changes once on its own, because a tool called `WaitForMcpServers` drops out of the tool list and shifts the prompt. llama.cpp re-reads everything at that point. MLX keeps a snapshot every 8,192 tokens and resumes from the last good one, so on MLX turn 2 reused 16,384 tokens. Between the fastest session and that recovery, `gemma4:26b-mlx` became my default.

:information_source: **Newer Claude Code builds fixed this.** The Claude Code environment variable docs say that before v2.1.181 the block carried a per-request token on custom base URLs, and I found all of the above on 2.1.169. On 2.1.325 with the variable unset, the line reads `x-anthropic-billing-header: cc_version=2.1.325.305; cc_entrypoint=sdk-cli;` with no `cch=`, it stays the same on every request, and the later turns of a session read only 24 to 199 new tokens. I keep `CLAUDE_CODE_ATTRIBUTION_HEADER=0` in the function anyway since it costs nothing and covers anyone on an older build. Run `claude --version` to see which side of the line you are on.
{: .notice--info}

## The Use Case, Cloudera AI Workbench on ECS on AWS

I wanted to know if Gemma could hold a job that runs for hours, so I pointed it at a partner runbook I keep for Cloudera Private Cloud ECS on AWS. It stands up Cloudera Base, ECS and the Cloudera AI Workbench from my laptop, and tears it all down again the same day.

### What the Runbook Builds

The upstream is [`cloudera-labs/cloudera-ce-ecs-aws`](https://github.com/cloudera-labs/cloudera-ce-ecs-aws), one config file and one `ansible-navigator run` of five playbooks. I run it from [my fork](https://github.com/cldr-steven-matison/cloudera-ce-ecs-aws), which pins the execution environment and the Terraform modules and fixes a kubernetes Python interpreter problem on the ECS master. Around that, the [runbook repo](https://github.com/cldr-steven-matison/srm-runbook-cloudera-ce-ecs-aws) adds a config template, a launcher with a preflight, a status view, and a teardown that counts what is left when it is done.

You get 15 EC2 instances in `us-east-2`, 104 vCPU and about 5.2 TB of EBS, plus a NAT gateway and two Elastic IPs. That bills about $6 an hour, so the teardown and the proof that nothing is left matter as much as the deploy does.

### The Card, the Settings and the Two Hooks

`card.yml` is the whole run written as steps. Each step has one command, the strings that mean success or failure, and whether it needs my yes.

```yaml
  - id: deploy
    run: bash scripts/ecs-run.sh
    needs_yes: true           # about $6/h from here
    detached: true
    watch: bash scripts/ecs-wait.sh
    success: ["RUN END", "status=successful"]
    failure: ["status=failed"]
    max_wall: 6h              # about 4 h of playbooks
    on_failure: diagnose
```

`CLAUDE.md` tells the model to follow the card, and `.claude/settings.json` backs that up with permissions. The read-only scripts run without asking, and every launch is a permission prompt, so when I approve the prompt, that is my yes.

```json
"allow": [
  "Bash(bash scripts/ecs-status.sh)",
  "Bash(bash scripts/ecs-wait.sh)",
  "Bash(bash scripts/ecs-run.sh --check)",
  "Bash(bash scripts/ecs-teardown-and-prove.sh --prove)"
],
"deny": [
  "Bash(ansible-navigator:*)",
  "Bash(terraform:*)",
  "Bash(aws:*)",
  "Bash(rm:*)",
  "Bash(tmux kill-session:*)"
]
```

None of that prose in `CLAUDE.md` kept Gemma in line on its own, and you will see why in the runs below. What did was two hooks. The first is a `PreToolUse` hook on Bash that reads the command and exits 2, which blocks it, unless the command is a `run` or `watch` line from `card.yml` exactly as written.

```bash
cmd=$(jq -r '.tool_input.command // ""')
root="$(cd "$(dirname "$0")/../.." && pwd)"
sed -nE 's/^ +(run|watch): +//p' "$root/card.yml" | grep -qxF -- "$cmd" && exit 0
echo "Refused: only the commands in card.yml run here." >&2
exit 2
```

The second is a `Stop` hook. As long as the `srmecs` tmux session exists, the model is not allowed to end its turn.

```bash
tmux has-session -t "$SESSION" 2>/dev/null || exit 0
echo "A run is in progress in tmux session $SESSION. Do not end your turn. Run: bash scripts/ecs-wait.sh" >&2
exit 2
```

You need that one because the deploy is detached. `ecs-run.sh` returns right away and the work lives in tmux, and if the model answers with a line of text and no tool call, the turn is over and nobody is watching the run until you come back and type something.

### The Runs

| Run | Where it stopped | What happened |
|---|---|---|
| 1 | `cms` | Gemma launched correctly. The Cloudera license had expired, so the repo answered 403 with `Failed to download metadata for repo 'cloudera-manager'`. Mid-deploy it ended its turn with a line of text and sat idle for 77 minutes until I typed. |
| 2 | Preflight, nothing launched | The new license and repo check failed on old repo credentials. The card says stop. Gemma tried to read the config, which was denied, then ran commands that echoed the credentials. |
| 3 | `ecs-cluster` | `Failed to import the required Python library (kubernetes)`. The pip install went to Python 3.11 while the play ran on `platform-python` 3.9. Gemma waited correctly through 3h47m, then did not diagnose the failure. It asked to run a git command that was not on the card and the prompt sat for 33 minutes. |
| 4 | `services` | PGDG removed `postgresql14-server-14.25-1PGDG.rhel9.8` and the hosts read metadata that still pointed at it. After two `ecs-wait.sh` calls Gemma ended its turn and sat idle for about an hour. |
| 5 | Nothing | Preflight to a clean teardown in one session. |

Runs 1, 3 and 4 hit environment problems that no model was going to talk its way past, an expired license, a Python interpreter override and a mirror that swapped a package out from under the hosts. The model problems were the other two kinds, ending its turn in the middle of a wait in runs 1 and 4, and going off the card in run 2, and those are what the two hooks are for. I added them after run 4, along with preflight checks that the fork clone matches GitHub and that the PGDG package downloads, so a broken mirror shows up at minute zero and not 70 minutes into the deploy.

Run 5 on `gemma4:26b-mlx` is the one that went the whole way.

| Step | Result |
|---|---|
| deploy | `RUN END ... navigator rc=0 ... status=successful`, 3h48m |
| Control Plane keys | by me, see below |
| AI Workbench | `status=successful` in 12 minutes, workbench answers 200 |
| done-check | both clusters `GOOD_HEALTH`, ECS read BAD right after the deploy and GOOD 11 minutes later |
| teardown | about 6 minutes, `clean` |
| prove | `EC2=0 EBS=0 VPC=0 EIP(tagged)=0 EIP(named)=0` |

Over those hours Gemma sent 57 replies and ran 37 shell commands, 28 of them `ecs-wait.sh`, and every launch went through my yes. The stop hook caught 5 attempts to end the turn in the middle of the deploy, the command hook refused exactly one command (`pwd`, right at the start), and the context at the end was 28.9K tokens, under half the 64K window.

### The Two Human Steps

Before the deploy you start Docker Desktop, run `aws sso login`, put the Mac on AC power with the lid open, and keep the VPN in one state for the whole run, since the security group only admits one `/32`, your public IP at the moment Terraform applies.

The second step comes once the Control Plane is up. `cai-workbench.yml` calls the Control Plane API, and the keys for that only exist after the deploy, so this one is yours. Open the ECS console, log in as `admin`, give `admin` every role under User Management, and add `admin` to the environment with every environment role. Then generate an access key and write it to a file with mode 600 that the model is denied from reading. If you skip the roles, the workbench playbook has no rights in the environment and fails.

## Where Gemma Still Slips

Gemma does well, but you should know where it drifts. Asked for the single word `messages-ok`, it answered `ok`. Once, summarizing an `ls`, it listed a file that was not in the tool result. On the runbook it asked me for a yes on `done-check` and `prove`, which the card says need none, its wait line read `last play: launched: ...` for the whole deploy, and its final summary put the deploy at about 4h10m when the log says 3h48m. When a run failed it reported the right line and then asked to do something off the card, and never worked out the cause itself. None of that stopped run 5, because the card and the hooks were in the way of every slip that would have cost anything.

## What Not to Do

- Don't export the `ANTHROPIC_*` variables at the top level of `~/.zshrc`, or plain `claude` starts talking to Ollama too. Keep them in the subshell.
- Don't run a Claude Code build older than 2.1.181 against a local server without `CLAUDE_CODE_ATTRIBUTION_HEADER=0`, or every turn re-reads the whole prompt.
- Don't leave Claude Code guessing the window. Without `CLAUDE_CODE_MAX_CONTEXT_TOKENS=65536` it assumes 1M tokens for a model it does not recognize, and it will not compact before the session outgrows the 64K the server holds.
- Don't bind Ollama to anything but `127.0.0.1`, and don't use a `:cloud` tag or sign in if the point is that nothing leaves the Mac.
- Don't trust the memory column of `ollama ps` for the QAT tag. It shows 1.7 GB for a 16 GB model.
- Don't run at 256K for daily work. The needle read took 42 minutes.
- Don't count on `CLAUDE.md` alone to hold a model to a card. Put the rule in a hook that exits 2.
- Don't let a launch run without a permission prompt. The prompt is your yes.
- Don't paste passwords, repo credentials or Control Plane keys into the chat, and deny the file reads in `settings.json`.
- Don't trust Gemma's final summary for timings. Read the `RUN END` line.
- Don't look for Gemma under `/model` in plain `claude`. Start `claude-ollama`.

## Reference

### Gemma 4

- [Gemma 4: Byte for byte, the most capable open models](https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/)
- [Gemma 4 model card](https://gemma.ai/models/gemma-4/model-card/)
- [Ollama library: gemma4](https://ollama.com/library/gemma4)

### Ollama

- [Anthropic compatibility](https://docs.ollama.com/api/anthropic-compatibility)

### Claude Code

- [Settings files and precedence](https://code.claude.com/docs/en/settings)
- [Environment variables](https://code.claude.com/docs/en/env-vars)
- [Hooks reference](https://code.claude.com/docs/en/hooks)

### Cloudera

- [Cloudera AI on Premises documentation](https://docs.cloudera.com/machine-learning/1.5.5/index.html)
- [Cloudera Data Services on premises documentation](https://docs.cloudera.com/cdp-private-cloud-data-services/1.5.5/index.html)

### GitHub

- [cloudera-labs/cloudera-ce-ecs-aws](https://github.com/cloudera-labs/cloudera-ce-ecs-aws)
- [cldr-steven-matison/cloudera-ce-ecs-aws](https://github.com/cldr-steven-matison/cloudera-ce-ecs-aws)
- [cldr-steven-matison/srm-runbook-cloudera-ce-ecs-aws](https://github.com/cldr-steven-matison/srm-runbook-cloudera-ce-ecs-aws)

## {{ page.title }}
If you would like a deeper dive, hands on experience, demos, or are interested in speaking with me further about {{ page.title }} please reach out to schedule a discussion.
