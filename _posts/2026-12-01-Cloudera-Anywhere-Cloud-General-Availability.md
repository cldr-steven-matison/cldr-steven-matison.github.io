---
title:  "Cloudera Anywhere Cloud™ General Availability"
excerpt: "Cloudera Data Services 2.0 on Anywhere Cloud 2.0 is now Generally Available, delivering a cloud-native architecture that runs anywhere with a unified experience across all data services. This release introduces Maui, a new natural language interface that fundamentally changes how practitioners interact with data through agentic AI. The platform eliminates the need for Cloudera Manager or Base clusters, allowing for modular deployment across public clouds and private data centers."
header:
  teaser: "/assets/images/Cloudera-Data-Platform.png"
categories:
  - release
tags:
  - cloudera
  - anywhere-cloud
---

![](/assets/images/release/8063c1f0febe.jpg)

**Cloudera Anywhere Cloud™ General Availability**

## Executive Summary

Cloudera Data Services 2.0 on Anywhere Cloud 2.0 is now Generally Available. This release delivers the enterprise data and AI platform our customers have been asking for: cloud-native architecture that **runs anywhere**, a **unified experience** across all data services, and **Maui**, our new natural language interface that fundamentally changes how practitioners interact with data.

This is not an incremental update. This is the platform we set out to build. Today marks a defining moment for Cloudera.

## Introduction

This release combines a complete suite of enterprise data services with Maui, our AI-powered practitioner experience, running on a truly cloud-native platform that deploys consistently across AWS, Azure, GCP, private data centers, and air-gapped environments.

For years, our customers have asked for one thing: the power of Cloudera's data platform without the complexity. Data Services 2.0 on Anywhere Cloud 2.0 delivers exactly that.

**Cloudera Data Services 2.0** includes: Cloudera AI, Cloudera Data Engineering, Cloudera Data Flow, Cloudera Streaming Analytics, Cloudera Streams Messaging, Cloudera Workflow Orchestrator, Cloudera Lakehouse Engine, Cloudera Data Explorer, and Cloudera Data Visualization.

**Maui** is our new agentic AI experience that allows practitioners to work with data using natural language–whether asking questions, generating pipelines, exploring schemas, or building visualizations. Maui routes requests to specialized agents that understand the context of your data estate and execute with appropriate guardrails. For customers who want it, this changes everything. For customers who prefer traditional interfaces, every data service works exactly as expected without it.

**Anywhere Cloud 2.0** is the platform foundation: modular, API-first, Kubernetes-native. No Cloudera Manager required. No Base cluster dependency. Deploy what you need, where you need it, and manage it all from a single console.

## Sales Guidance

This is a General Availability release. **You are cleared to engage customers starting today.**

Key points for customer conversations:

- This release is **production-capable**. Customers can deploy real workloads on Anywhere Cloud 2.0.
- This release is not an upgrade path from Data Services 1.5.5 or Public Cloud data services. Customers deploy fresh on Anywhere Cloud.
- Maui is powerful and differentiated, but leads with customer needs. Some customers want natural language interfaces; others want reliable, governed data infrastructure. Anywhere Cloud 2.0 delivers both.
- Air-gapped deployments are supported.
- Public clouds (AWS, Azure, and GCP) are supported.
- Deployment guidance: Cloudera will work closely with early customers as they onboard. This is a hands-on partnership, not self-service.

Key Updates

## Cloudera Anywhere Cloud 2.0 Platform

**Anywhere Cloud** is the next-generation hybrid data and AI platform built on a modular, cloud-native, and API-first architecture. Customers deploy and govern independent data and AI services on any public cloud or in their data center. The Anywhere Cloud Platform provides a single pane of glass to discover, deploy, and monitor workloads. The Marketplace enables customers to add Cloudera services, partner solutions, and bring-your-own open-source components.

**Cloudera Object Store** provides an S3-compatible, Kubernetes-native storage engine integrated directly with Anywhere Cloud for modern AI and data workloads. Anywhere Cloud also supports cloud-provider native storage and partner storage options.

**Unified Data Fabric** delivers federated metadata, governance, and fine-grained access control across all data services. Schema discovery, lineage, and policy enforcement work consistently regardless of where data lives. Console RBAC and Machine Users enable enterprise-grade access control for platform administration. Programmatic access supports CI/CD pipelines and automation workflows.

## Maui: AI-Powered Practitioner Experience

**Maui** is the natural language interface to the Anywhere Cloud platform. It is unlike anything our customers have experienced from us before.

**Workspaces** provide collaborative artifact storage where practitioners and AI agents work together. Code, queries, configurations, and generated outputs live in a shared context that persists across sessions.

**Cloudera Agents** are domain-specific AI assistants that understand your data estate. The Business Analyst agent translates questions into SQL and visualizations. The Pipeline Engineer agent generates and deploys Spark jobs. The Platform Operator agent troubleshoots infrastructure. Each agent operates within defined guardrails with human-in-the-loop approval for sensitive operations.

Natural language **intent to action** means practitioners describe what they want in plain language. Maui routes to the right agent, executes with appropriate permissions, and returns results in context. This is not a chatbot bolted onto existing tools. This is a reimagined practitioner workflow.

## Cloudera Data Services 2.0

- **Cloudera AI:** Workbench with GPU support and Istio-powered networking for development-to-production AI workflows.
- **Cloudera Data Engineering:** Scalable data engineering pipelines through managed Apache Spark.
- **Cloudera Workflow Orchestrator:** Dedicated, independently deployed Apache Airflow, serving as a unified orchestration layer.
- **Cloudera Data Flow:** Enterprise-grade data pipelines with Apache NiFi.
- **Cloudera Streaming Analytics:** Low-code stream processing powered by Apache Flink with SQL Stream Builder interactive user interface for creating stateful stream processing jobs using SQL.
- **Cloudera Streams Messaging:** Messaging platform powered by Apache Kafka, which includes Cloudera Surveyor to monitor and manage clusters.
- **Cloudera Lakehouse Engine:** High-performance, low-latency SQL analytics and query federation built on Apache Trino.
- **Cloudera Data Explorer:** Interactive data exploration to browse, query, and analyze data from multiple sources in a unified interface.
- **Cloudera Data Visualization:** Self-service analytics and dashboards for business analysts, data scientists, and technical users.
- **Cloudera Base Connector:** Enables secure connectivity between Data Services and existing Cloudera Base Clusters, simplifying management by standardizing connections, automating config sync, and sharing Base connections across services.
- **Cloudera Harmony Catalog**: Powered by Apache Polaris, the Harmony Catalog serves as a unified catalog for Cloudera Anywhere Cloud, enabling seamless access to and governance of Apache Iceberg tables, including full support for the Iceberg v3 table specification.
- **Cloudera Lakehouse Optimizer**: The Lakehouse Optimizer provides automated maintenance for Apache Iceberg tables to enhance lakehouse performance and operational efficiency.

**Architectural Updates**: This release eliminates the requirement for Cloudera Base clusters or Cloudera Manager. A consistent software stack deploys across any public or private cloud environment. For customers with existing Base clusters, Anywhere Cloud can connect to that data through the Base Cluster Connector while running services independently.

Existing customers are offered migration capabilities, initially starting for existing Cloudera Data Engineering on-prem and on-cloud workloads. **Cloudera Migration Assistant** moves workloads, both Spark jobs and Airflow DAGs, to Anywhere Cloud. AI agents extract, refactor, and validate the code for the new platform and deliver it as pull requests to a GitHub or GitLab repository for customer engineers to approve, while existing clusters keep running.

No forks. No feature drift. One platform, anywhere.

## What’s next?

Cloudera will partner closely with early GA customers to ensure successful deployments. This is a new platform, and we are committed to making every customer successful.

Resources

- [General Availability documentation](https://docs.cloudera.com/?tab=anywhere-cloud)
- [Sizing guidance documentation](https://docs.cloudera.com/cloudera-anywhere-cloud/2.0/installation/topics/awc-sizing-overview.html)

---

## {{ page.title }}
If you would like a deeper dive, hands on experience, demos, or are interested in speaking with me further about {{ page.title }} please reach out to schedule a discussion.
