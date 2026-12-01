---
title:  "Mistral AI Suite on Cloudera Anywhere Cloud"
excerpt: "Mistral AI Suite is now generally available on Cloudera Anywhere Cloud, bringing Mistral Studio and Mistral Vibe directly into the customer's own environment. This release enables organizations to build AI agents and use governed data without risking control over their intellectual property. The suite features enterprise security, simple marketplace deployment, and in-place upgrades for production-ready private AI."
header:
  teaser: "/assets/images/cloudera_ai_inference.png"
categories:
  - release
tags:
  - cloudera
  - mistral-ai
---

# Now Available: Mistral AI Suite on Cloudera Anywhere Cloud

Mistral AI Suite is now generally available on Cloudera Anywhere Cloud. It brings **Mistral Studio** and **Mistral Vibe** directly into the customer's own environment, right next to their governed data. By deploying from the Anywhere Cloud Marketplace, organizations can unlock differentiated, competitive AI use cases without risking control over their intellectual property—keeping data, identities, and security controls under Cloudera governance. This is private AI that enterprises can put into production.

**New Features**

1. **Build and Use AI Agents**
1. **Mistral Studio:** one console to build and manage agents, workflows, connectors and prompts, and to review agent runs.
2. **Mistral Vibe:** an AI assistant and coding agent spanning Work and Code modes. Work mode is your general purpose co-pilot that carries out multi-step tasks and Code mode is an agentic coding solution that runs in an isolated sandbox.
3. **Mistral Medium 3.5:** the model behind Vibe, served through a Cloudera AI Gateway endpoint with AI Inference service.
2. **Connected to Governed Cloudera Data**
1. **MCP connectors:** agents connect to Cloudera data services such as the Lakehouse Engine. Connectors carry the user's own identity, so the data service's existing permissions still apply.
2. **Custom connectors:** other MCP servers can be added as custom connectors.
3. **Enterprise Security Built In**
1. **Single sign-on:** users sign in with their Anywhere Cloud identity, and roles decide who is an admin or a member.
2. **Locked-down by design:** certificates come from the platform's certificate profile, outbound connections are limited to allowed hosts, code runs in isolated sandboxes, and storage is reached through a storage proxy so the suite never holds storage keys.
4. **Simple to Deploy and Upgrade**
1. **Marketplace deployment:** a blueprint sets up a dedicated cluster with three engines (Mistral Cluster, Mistral PostgreSQL and Mistral Sandboxes). The suite is versioned and can be upgraded on its own schedule.
2. **Standard object storage:** uses three buckets in S3-compatible storage, for model files, application data and backups.
3. **In-place upgrades:** run from the Anywhere Cloud Console, one release at a time, keeping connectors, workspaces and data.

Known issues and limitations for this release are listed in the documentation linked below.

**Capabilities**

- **Chat with your data.** Business users ask questions in Mistral Vibe and get answers from governed Cloudera data, within their own access rights. This matters because teams get AI answers without copying data out of the platform.
- **Agentic coding.** Developers use Vibe Code to plan, write and test code in an isolated sandbox. This matters because it speeds up delivery while keeping code execution contained.
- **Automate multi-step work.** Teams build agents and workflows in Mistral Studio and hand multi-step tasks to Vibe Work. This matters because routine processes move from manual effort to supervised automation.
- **Private AI for regulated industries.** Financial services, healthcare and public sector customers with privacy or cost constraints run Mistral where their data already lives. This matters because it removes the main blocker to moving AI into production.

**Getting Started: Lighthouse Accounts and the Mistral Acceleration Team**

- We're starting with a small group of initial **Lighthouse accounts**: customers selected to reach production first, so we can prove value quickly and learn from each deployment.
- The **Mistral Acceleration Program (MAP)**, our Lighthouse customer success program, works with each of these customers. MAP brings together Mistral Sales, Applied AI, Forward Deployed Engineers, Value Management, Product and Customer Success, led by Jake Bengtson (sponsor).
- Each engagement follows four phases: **Discover & Qualify, Solution & Value, Pilot & Prove,** and **Scale & Operationalize**. The goal is production use and measurable business value.

**What's Next for the Field: Training Before and at SKO**

**Get ready to learn.** You can expect a lot of training in the coming weeks, both in preparation for SKO and at SKO itself, so you're fully equipped to position and sell this exciting new offering.

Please watch for new sessions and complete assigned training as it arrives. The Highspot page below is the place to find selling, learning and shareable customer resources.

**Links**

- [**Mistral AI Suite Documentation**](https://docs.cloudera.com/mistral-ai-suite/2.0/mai-awc-release-notes/topics/mistral-ai-suite-release-summary.html)

---

## {{ page.title }}
If you would like a deeper dive, hands on experience, demos, or are interested in speaking with me further about {{ page.title }} please reach out to schedule a discussion.
