---
title:  "Cloudera Flow Management Migration Tool 7.1.0"
excerpt: "The Data in Motion Team announces the General Availability of Cloudera Flow Management Flow Migration Tool 7.1.0. This release supports migrating versioned flows from Cloudera Flow Management 2.1.7 Service Packs 4 and 5 to Cloudera Flow Management 4.13.0 on Cloudera on premises. It enables automated migration of NiFi 1 flows to NiFi 2 flows to save time and effort."
header:
  teaser: "/assets/images/nifi-logo.png"
categories:
  - release
tags:
  - cloudera
  - cfm
---

# Cloudera Flow Management Flow Migration Tool 7.1.0 General Availability

The Data in Motion Team is pleased to announce the General Availability (GA) release of Cloudera Flow Management Flow Migration Tool 7.1.0, supporting migrations from Cloudera Flow Management 2.1.7 Service Packs 4 and 5 to Cloudera Flow Management 4.13.0 (all Service Packs) on Cloudera on premises. This release offers new features and improvements as well as upgraded dependencies.

## Key features for this release

- **Support for Cloudera Flow Management 2.1.7 Service Pack 4 and 5:** Flow Migration Tool 7.1.0 supports the migration of versioned flows using Cloudera Flow Management 2.1.7 Service Pack 4 or 5 as the source version
- **Access the benefits of Cloudera Data Platform 7.3.2:** get long-term support along with major performance boosts and security improvements to continue to innovate and improve critical business use cases

## Support Matrix and Upgrade Paths

To upgrade, users should:

- Upgrade to Cloudera Flow Management 2.1.7 Service Pack (SP) 4 or 5 first. Customers who have Cloudera Data Platform (CDP) 7.1.x, 7.2.x, or 7.3.1 should upgrade to CFM 2.1.7 SP4, and customers without CDP or have CDP 7.3.2+ should upgrade to CFM 2.1.7 SP5.
- Then use the Cloudera Flow Management Migration Tool version 7.1.0 to convert Cloudera Flow Management 2.1.7 SP4 or SP5 flows to run on Cloudera Flow Management 4.13.0 instances

**Note:** Cloudera Flow Management 4.13.0 is supported on Cloudera Data Platform 7.3.2. In-place upgrades from Cloudera Flow Management 2 to Cloudera Flow Management 4 are not supported; flows must be migrated then transferred to the Cloudera Flow Management 4 instance(s).

**Note:** Upgrading from Cloudera Flow Management 4.10.0, 4.11.0, or 4.12.0 to 4.13.0 using Cloudera Manager follows the [standard upgrade procedure](https://docs.cloudera.com/cfm/4.12.0/upgrading-cfm/topics/cfm-upgrade.html).

## Use Cases

**Migrate Flows from Cloudera Flow Manager version 2 to version 4:**

- Automated migration of NiFi 1 flows to NiFi 2 flows saves customers hours of time and effort
- Migrating flows with the standalone package prevents interference with existing Cloudera Flow Management instances, providing customers with a smooth migration experience with no external dependencies, including any with the Cloudera Platform runtime itself

## Links

- [Release notes](https://docs.cloudera.com/cfm/4.13.0/cfm-migration-tool/topics/cfm-mt-release-notes.html#concept_wlv_sl3_5gb)

Sincere thanks to everyone who helped with this release. You each did an incredible job.

---

## {{ page.title }}
If you would like a deeper dive, hands on experience, demos, or are interested in speaking with me further about {{ page.title }} please reach out to schedule a discussion.
