---
title:  "Cloudera AI November Release"
excerpt: "The Cloudera AI November release delivers major upgrades across Workbench, Registry, and Inference services, focusing on enhanced operational visibility and tighter security governance. Key features include real-time replica monitoring for Inference, certified model hub filtering, and automated TLS lifecycle management for Workbench. This update also adds support for Kubernetes 1.35 on EKS and AKS, alongside region-aware Azure infrastructure provisioning."
header:
  teaser: "/assets/images/cloudera_ai_inference.png"
categories:
  - release
tags:
  - cloudera
  - cloudera-ai
---

# Cloudera AI November release

This release delivers major upgrades across Cloudera AI Workbench, Cloudera AI Registry, and Cloudera AI Inference services, focusing on enhanced operational visibility, tighter security governance, and expanded cloud compatibility.

## Key Features

## Cloudera AI Inference service

- **Enhanced Replica Monitoring:** A real-time replica status breakdown (Total, Healthy, Pull Image, and Pending) is now available directly in the Model Endpoint Details header. This allows you to instantly identify deployment progress and image-pull delays from the UI without needing to dig into underlying Kubernetes cluster logs.
- **EKS and AKS 1.35 Support:** Cloudera AI now supports Amazon EKS and Azure AKS up to version 1.35, ensuring compatibility with the latest upstream security patches, cloud provider optimizations, and modern Kubernetes features.

**Cloudera AI Registry**

- **Certified Model Hub Filtering:** Finding the right model is now much faster. The Model Hub features a new Certification dropdown and workload certification badges to help you easily discover pre-verified, optimized models (e.g., Agent Studio Certified). These models include validated schemas, compatible runtimes, and tested hardware configurations to guarantee smooth deployments.

**Cloudera AI Workbench**

- **Smart Azure Infrastructure Provisioning:** Azure infrastructure node selection is now region-aware and configuration-driven. The control plane automatically bypasses retired Azure VM SKUs and defaults to active, supported instances (such as Standard\_D8s\_v5), eliminating previous deployment and provisioning failures.
- **Automated TLS Lifecycle Management:** Security governance is significantly improved. TLS certificates are now automatically revoked when resources are deleted, and universally trusted certificate chains are served by default, preventing TLS handshake failures with strict third-party Java clients.
- **Kubernetes version upgrade:** Full support for Kubernetes 1.35 across AWS and Azure environments is now available, enabling organization-wide infrastructure modernization, enhanced security posture, and seamless compatibility with the latest cloud-native innovations. By maintaining parity with upstream Kubernetes releases, this update allows enterprise teams to minimize compliance risks associated with outdated orchestrators, optimize resource efficiency across multi-cloud deployments, and ensure seamless performance for mission-critical applications—all with zero disruption to existing operations.

*Note on Spark Versions: Legacy Spark versions (2.4.8, 3.2.3, and 3.3.0) are no longer shipped natively with the default installation binary but remain fully compatible and officially supported until their End of Support in September 2026. They must be manually loaded as runtime add-ons.*

**Public Links**

- Cloudera AI Inference: [Datasheet](https://www.cloudera.com/content/dam/www/marketing/resources/datasheets/cloudera-ai-inference-datasheet.pdf.landing.html)

---

## {{ page.title }}
If you would like a deeper dive, hands on experience, demos, or are interested in speaking with me further about {{ page.title }} please reach out to schedule a discussion.
