---
title:  "Cloudera AI November Release"
header:
  teaser: "/assets/images/cloudera_ai_inference.png"
categories:
  - release
tags:
  - cloudera
  - cloudera-ai
---

Cloudera is pleased to announce the November release of Cloudera AI, delivering major upgrades across Cloudera AI Workbench, Cloudera AI Registry, and Cloudera AI Inference services. This release focuses on enhanced operational visibility, tighter security governance, and expanded cloud compatibility to support enterprise AI workflows.

## Release Highlights

1. **Enhanced Replica Monitoring:** A real-time replica status breakdown (Total, Healthy, Pull Image, and Pending) is now available directly in the Model Endpoint Details header, allowing you to instantly identify deployment progress and image-pull delays from the UI without needing to dig into underlying Kubernetes cluster logs.
2. **EKS and AKS 1.35 Support:** Cloudera AI now supports Amazon EKS and Azure AKS up to version 1.35, ensuring compatibility with the latest upstream security patches, cloud provider optimizations, and modern Kubernetes features.
3. **Certified Model Hub Filtering:** The Model Hub features a new Certification dropdown and workload certification badges to help you easily discover pre-verified, optimized models (e.g., Agent Studio Certified), which include validated schemas, compatible runtimes, and tested hardware configurations to guarantee smooth deployments.
4. **Smart Azure Infrastructure Provisioning:** Azure infrastructure node selection is now region-aware and configuration-driven, automatically bypassing retired Azure VM SKUs and defaulting to active, supported instances (such as Standard_D8s_v5) to eliminate deployment and provisioning failures.
5. **Automated TLS Lifecycle Management:** Security governance is significantly improved as TLS certificates are now automatically revoked when resources are deleted, and universally trusted certificate chains are served by default, preventing TLS handshake failures with strict third-party Java clients.
6. **Kubernetes version upgrade:** Full support for Kubernetes 1.35 across AWS and Azure environments is now available, enabling organization-wide infrastructure modernization, enhanced security posture, and seamless compatibility with the latest cloud-native innovations while minimizing compliance risks and optimizing resource efficiency.

## Support Matrix and Upgrade Paths

![](/assets/images/release/75b32bda9db3.png)

## Links

- [Executive Pitch Deck](https://cloudera.highspot.com/items/6a5e65349ac5c30c73f8af02#1)
- [Sales Details Deck](https://cloudera.highspot.com/items/6aceb8e73bc6bcad42ea8a39#1)
- [Cloudera AI Inference Datasheet](https://www.cloudera.com/content/dam/www/marketing/resources/datasheets/cloudera-ai-inference-datasheet.pdf.landing.html)
- [Cloudera AI Inference Executive Pitch Deck](https://cloudera.highspot.com/items/6a5e5e7241d19795a67d0892)
- [Slack Channel](https://cloudera.slack.com/archives/CCRQ8HRH7)

---

## {{ page.title }}
If you would like a deeper dive, hands on experience, demos, or are interested in speaking with me further about {{ page.title }} please reach out to schedule a discussion.
