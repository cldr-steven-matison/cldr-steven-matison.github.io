var store = [{
        "title": "Welcome to My Cloudera Blog!",
        "excerpt":"This is my first post for my new GitHub Pages deployed website. This was something I did in my previous role @Datastax and you can find that page here. Please give me some time to get familar with the Minimal Mistakes theme and the changes in capability and functionality with...","categories": ["blog"],
        "tags": ["cdp"],
        "url": "/blog/welcome/",
        "teaser": "/assets/images/SRM.png"
      },{
        "title": "Newest NiFi @Cloudera",
        "excerpt":"I wrote my first @Cloudera Community article on how to Operationalize NiFi with CDP Public Cloud’s DataFlow Data Service. NiFi is something I have been excited about for a very long time. A major focus of this blog and my social media content will be around all of the new...","categories": ["blog"],
        "tags": ["nifi"],
        "url": "/blog/dataflow/",
        "teaser": "/assets/images/2023-05-18-dataflow.png"
      },{
        "title": "Converting NiFi XML to JSON with NiFi",
        "excerpt":"I wanted to work with some old nifi xml templates in DataFlow which requires new nifi json flow definition files. To get these templates converted I had to import them to an operational nifi, drag them onto the screen, and download the flow definition file I needed. This seemed like...","categories": ["blog"],
        "tags": ["nifi"],
        "url": "/blog/dataflow-xml-to-json/",
        "teaser": "/assets/images/2023-05-19-dataflow-xml-to-json.png"
      },{
        "title": "Contributing to NiFi-11608",
        "excerpt":"Today I finished my second Pull Request on the Apache NiFi Project for JIRA NiFi 11608. This JIRA describes an issue with PutBigQuery proccessor evaluating expression language inside the processor’s properties for the Dataset and Tablename. I came into the issue when a community user posted a question asking why...","categories": ["blog"],
        "tags": ["nifi"],
        "url": "/blog/NIFI-11608/",
        "teaser": "/assets/images/2023-05-31-NIFI%2011608-1.png"
      },{
        "title": "NIFI SSL in Modern Versions of NiFi",
        "excerpt":"My original experiences with NiFi and SSL were not something I would call fun or easy. Literally hours and days were spent configuring nifi cluster nodes to communicate with each other using SSL and enabling https Nifi UI. Adding access and authentication controls was even more hard work. Last but...","categories": ["blog"],
        "tags": ["nifi"],
        "url": "/blog/Modern-NiFi-and-SSL/",
        "teaser": "/assets/images/2023-06-01-Modern%20NiFi%20and%20SSL.png"
      },{
        "title": "NiFi 1.22 Release Voting",
        "excerpt":"In my previous post Contributing to NiFi-11608 I share a JIRA and associated PR I worked on which was included in the next 1.22 release of NiFi. As part of the release process nifi community members are allowed to vote. Here are the commands from my terminal to build, test,...","categories": ["release"],
        "tags": ["nifi"],
        "url": "/release/NiFi-1.22-Release-Voting/",
        "teaser": "/assets/images/nifi-logo.png"
      },{
        "title": "NiFi 1.23 Release Voting",
        "excerpt":"I have been so busy working on customer projects and with my intern that I have not had time to blog. As time is flying by, here we are with another NiFi release voting process. NiFi 1.23 is ready. Here are the steps I executed on my machine to build...","categories": ["release"],
        "tags": ["nifi"],
        "url": "/release/NiFi-1.23-Release-Voting/",
        "teaser": "/assets/images/nifi-logo.png"
      },{
        "title": "NiFi For Dummies Second Edition",
        "excerpt":"Last year I had the amazing opportunity to transpose Mark Payne’s 4 video series on NiFi Best Practices into text for the Second Edition of the NiFi For Dummies book. You can find those Nifi Best Practices videos here: Apache NiFi Anti-Patterns Part 1 Apache NiFi Anti-Patterns Part 2 Apache...","categories": ["blog"],
        "tags": ["nifi"],
        "url": "/blog/NiFi-For-Dummies/",
        "teaser": "/assets/images/thumb-apache-nifi-for-dummies.png"
      },{
        "title": "NiFi 1.23.1 Release Voting",
        "excerpt":"Once again, here we are with another NiFi release voting process. NiFi 1.23.1 is ready. At this point after 3 releases, the process is easy for me to duplicate. Below are the steps I executed on my machine to build and test NiFi 1.23.1: wget https://dist.apache.org/repos/dist/dev/nifi/nifi-1.23.1/nifi-1.23.1-source-release.zip wget https://dist.apache.org/repos/dist/dev/nifi/nifi-1.23.1/nifi-1.23.1-source-release.zip.asc wget https://dist.apache.org/repos/dist/dev/nifi/nifi-1.23.1/nifi-1.23.1-source-release.zip.sha256...","categories": ["release"],
        "tags": ["nifi"],
        "url": "/release/NiFi-1.23.1-Release-Voting/",
        "teaser": "/assets/images/nifi-logo.png"
      },{
        "title": "CDP Sql Stream Builder Iceberg Demo",
        "excerpt":"CDP 7.1.9 came out recently alongside CSA 1.11.  These releases brought some new features around flink and iceberg and I had the opportunity to create a sample project showing the capability.   SSB-Iceberg-Demo  ","categories": ["blog"],
        "tags": ["ssb"],
        "url": "/blog/SSB-Iceberg-Demo/",
        "teaser": "/assets/images/2023-05-18-dataflow.png"
      },{
        "title": "Cloudera Public Cloud 5 Day Trial",
        "excerpt":"I finally got a chance to test out the CDP Data In Motion Trial within Cloudera’s new 5 Day Public Cloud Trial. I followed the link below and within 24 hours after signing up I got an email with a link to get started. Three simple clicks later I am...","categories": ["blog"],
        "tags": ["nifi"],
        "url": "/blog/CDP-5-Day-Trial/",
        "teaser": "/assets/images/2023-10-16-cdptrial.png"
      },{
        "title": "Cloudera SQL Stream Builder Multiple Project Repo",
        "excerpt":"I think I am always learning something new with Cloudera’s Flink tool, Sql Stream Builder. I have been demo-ing in it for almost 2 years going back to a Fraud Detection Demo that Andre built, to multiple customer facing POCs, to current releases with Iceberg features for my customers. Today...","categories": ["blog"],
        "tags": ["ssb","cdp","flink"],
        "url": "/blog/SSB-Multi-Project-Repo/",
        "teaser": "/assets/images/2023-10-20-SSB-Multi-Project-Repo-3.png"
      },{
        "title": "Cloudera SQL Stream Builder Compatibility between CDP Public Cloud and CDP Private Cloud.",
        "excerpt":"In my previous post Cloudera SQL Stream Builder Multiple Project Repo I described how I was able to create a separate folder in the project repo to use for a cloud deployment. That worked great, but I am more happy to report that I was able to remove all the...","categories": ["blog"],
        "tags": ["ssb","cdp","flink"],
        "url": "/blog/SSB-CDP-PC-PVC-Compatibility/",
        "teaser": "/assets/images/2023-11-03-SSB-Data-Hub-Service-Discovery.png"
      },{
        "title": "NiFi 2.0 is Getting Hot",
        "excerpt":"NiFi 2.0 is getting closer and closer to a reality as we approach the end of 2023. Version 2.0.0-M1 was released November 25, 2023 and is the first milestone version of Apache NiFi 2.0.0. This version includes over 900 issues resolved, with new features, numerous improvements, and bug fixes. Features...","categories": ["blog"],
        "tags": ["nifi"],
        "url": "/blog/NiFi-2.0/",
        "teaser": "/assets/images/nifi-logo.png"
      },{
        "title": "Cloudera SQL Stream Builder Introducing DLQ",
        "excerpt":"Yesterday one of my customers asked about the ability to control deserialization errors in SSB applications. Referencing our Dead Letter Queue Documentation within the Deserialize Tab we can see there are quite a few options for exception handling: Deserialization Failure Handler Policy This is actually a very important feature. In...","categories": ["blog"],
        "tags": ["ssb","cdp","flink"],
        "url": "/blog/SSB-Dead-Letter-Queue/",
        "teaser": "/assets/images/2023-11-29-SSB-Dead-Letter-Queue.png"
      },{
        "title": "Time Travel with Sql Stream Builder and Iceberg",
        "excerpt":"I have been working on my SSB Iceberg Demo for going on 2 months now. This past week I have had a chance to build out some Iceberg Time Travel capabilities. I have the code and samples added to my SSB Iceberg Demo but a more interesting time travel story...","categories": ["blog"],
        "tags": ["ssb","iceberg","flink"],
        "url": "/blog/SSB-Iceberg-Time-Travel/",
        "teaser": "/assets/images/iceberg.png"
      },{
        "title": "Release of CEM 2.1.2",
        "excerpt":"Wow I have been so busy I have not had a chance to think about posting here. Here is a quick release I wanted to share. Release of CEM 2.1.2 Key Features Cloudera Manager integration Jetty and Spring upgrades Improved EFM caching Oracle database support Improved import/export functionality Agent class...","categories": ["release"],
        "tags": ["cem","nifi","minifi"],
        "url": "/release/CEM-2.1.2-Release/",
        "teaser": "/assets/images/cem.png"
      },{
        "title": "Release of Cloudera Kubernetes Operators",
        "excerpt":"I have been working on so many things related to my CDP Public Cloud and CDP Private Cloud customers that I just do not get enough time to blog. Since my last post I am happy to report that Cloudera has finally GA’d 3 kubernetes Operators. Cloudera Kubernetes Operators CFM...","categories": ["blog"],
        "tags": ["kubernetes","operator","csm","cfm","csa"],
        "url": "/blog/Kubernetes-Operator/",
        "teaser": "/assets/images/kubernetes-logo.png"
      },{
        "title": "Installing Cloudera CFM Kubernetes Operator",
        "excerpt":"Last week I had a chance to work out the installation of the Cloudera’s CFM Operator. In this post I am going to expose the lessons learned and command required to get this CFM Operator running on my macbook with MiniKube. Keep in mind, these Operators are GA for RedHat...","categories": ["blog"],
        "tags": ["kubernetes","operator","cfm"],
        "url": "/blog/Install-CFM-Operator/",
        "teaser": "/assets/images/kubernetes-logo.png"
      },{
        "title": "Cloudera Streaming Analytics 1.13 for Private Cloud Base",
        "excerpt":"The Data In Motion team is pleased to announce the release of the Cloudera Streaming Analytics 1.13 for Cloudera Private Cloud Base 7.1.9 SP1. This release includes improvements to SQL Stream Builder as well as updates to Apache Flink 1.19.1. These changes are focused on enhancing the user experience and...","categories": ["release"],
        "tags": ["csa","flink","cdp"],
        "url": "/release/CSA-1.13-Release/",
        "teaser": "/assets/images/csa-architecture.png"
      },{
        "title": "Cloudera Streams Messaging Operator 1.1",
        "excerpt":"Moving rapidly here at Cloudera and the Streams Messaging Operator. Happy to announce the latest release of Cloudera Streams Messaging Operator for Apache Kafka is now ready. Lots of features including Kafka Replication without Mirrormaker 2. See What’s New with Cloudera Streams Messaging Operator 1.1. Release of Cloudera Streams Messaging...","categories": ["release"],
        "tags": ["csm","cloudera","streams messaging","operator"],
        "url": "/release/Cloudera-Streams-Messaging-Operator-1.1/",
        "teaser": "/assets/images/Cloudera%20Streams%20Messaging%20Operator.png"
      },{
        "title": "Introducing Cloudera’s Unified Runtime with 7.3.1",
        "excerpt":"We are thrilled to announce Cloudera’s first-ever unified release: Cloudera 7.3.1! This is a single software release available for both cloud and on-premises environments that enable capabilities, workloads, and governance to work and feel the same everywhere. With the cohesion of Cloudera on cloud 7.2.18 and Cloudera on premises 7.1.9...","categories": ["release"],
        "tags": ["cloudera","cdp"],
        "url": "/release/Cloudera-Unified-Runtime-7.3.1/",
        "teaser": "/assets/images/Cloudera-Data-Platform.png"
      },{
        "title": "Cloudera Streaming Analytics 1.14 for Cloudera Data Platform 7.3.1",
        "excerpt":"The Data In Motion team is pleased to announce the release of the Cloudera Streaming Analytics 1.14 for Cloudera Public Cloud and Private Cloud Base 7.3.1. This release includes improvements to SQL Stream Builder as well as updates to Apache Flink 1.19.1. These changes are focused on enhancing the user...","categories": ["release"],
        "tags": ["csa","flink","cdp"],
        "url": "/release/CSA-1.14-Release/",
        "teaser": "/assets/images/csa-architecture.png"
      },{
        "title": "Cloudera Streams Messaging - Kubernetes Operator 1.2",
        "excerpt":"Cloudera’s Data In Motion Team is pleased to announce the release of Cloudera Streams Messaging - Kubernetes Operator 1.2, an integral component of Cloudera Streaming - Kubernetes Operator. With this release, customers receive better security integration and an update to Kafka 3.8, besides other improvements. Release Highlights Rebase on Kafka...","categories": ["release"],
        "tags": ["csm","kafka","kubernetes","cdp"],
        "url": "/release/CSM-Kubernetes-Operator1-2-Release/",
        "teaser": "/assets/images/csm-op-deployment-architecture.jpg"
      },{
        "title": "Cloudera Migration Assistant 3.5.0",
        "excerpt":"Cloudera is excited to announce the General Availability of Cloudera Migration Assistant with the release of the 3.5.0 version. Cloudera’s go-to migration tool now supports migrating Spark2 and Spark3 workloads from Cloudera on premises to Cloudera on cloud, as well as automated execution of migrated workloads with Livy, for a...","categories": ["release"],
        "tags": ["cloudera","spark","kubernetes","cdp"],
        "url": "/release/Cloudera-Migration-Assistant-3.5.0/",
        "teaser": "/assets/images/Cloudera-Data-Platform.png"
      },{
        "title": "Cloudera Flow Management 4.0.0 Technical Preview for Cloudera 7.3.1",
        "excerpt":"The Data in Motion (DiM) team is pleased to announce the release of Cloudera Flow Management 4.0.0 as a Technical Preview for running Apache NiFi 2.0 with Cloudera Manager on Cloudera 7.1.9 and 7.3.1 Private Cloud Base clusters (all service packs). This release offers a number of new features and...","categories": ["release"],
        "tags": ["cloudera","nifi"],
        "url": "/release/Cloudera-Flow-Management-4.0.0/",
        "teaser": "/assets/images/nifi-logo.png"
      },{
        "title": "Cloudera DataFlow - Nifi 2.0 Python Processors",
        "excerpt":"Recently a task came up for one of my customers whom asked how to rebuild python processes they have running with ExecuteScript or ExecuteStreamCommand within NiFi 2.0 as a new python processor. This customer already has deep experience with nifi, python, and even custom java processors. As a user of...","categories": ["blog"],
        "tags": ["cloudera","dataflow","nifi"],
        "url": "/blog/NIFI-2-Python-Processor/",
        "teaser": "/assets/images/nifi-python-processor.png"
      },{
        "title": "Cloudera Apache NiFi Operator",
        "excerpt":"In a previous article (Installing Cloudera CFM Kubernetes Operator) I exposed steps necessary to deploy the Cloudera Apache NiFi Operator on MiniKube. In this article I am going to share some tips and tricks I have learned after completing this install in Openshift, Rancher, and recently EKS. CFM Deployment Architecture...","categories": ["blog"],
        "tags": ["kubernetes","operator","nifi"],
        "url": "/blog/Cloudera-Apache-NiFi-Operator/",
        "teaser": "/assets/images/kubernetes-logo.png"
      },{
        "title": "Cloudera Streams Messaging - Kubernetes Operator 1.3",
        "excerpt":"Cloudera’s Data In Motion Team is pleased to announce the release of Cloudera Streams Messaging - Kubernetes Operator 1.3, an integral component of Cloudera Streaming - Kubernetes Operator. With this release, customers receive a rebase to Kafka 3.9, automatic cluster rebalance, better offset management capabilities for Kafka connectors, and more!...","categories": ["release"],
        "tags": ["csm","kafka","kubernetes","cloudera"],
        "url": "/release/Cloudera-Streams-Messaging-Kubernetes-Operator-1.3/",
        "teaser": "/assets/images/csm-op-deployment-architecture.jpg"
      },{
        "title": "Cloudera Streaming Analytics - Kubernetes Operator 1.2",
        "excerpt":"Cloudera’s Data In Motion Team is pleased to announce the release of the Cloudera Streaming Analytics - Kubernetes Operator 1.2, an integral component of Cloudera Streaming - Kubernetes Operator. This release includes the general availability of Cloudera SQL Stream Builder for Kubernetes, as well as a rebase to Apache Flink...","categories": ["release"],
        "tags": ["csa","cloudera","flink","operator"],
        "url": "/release/Cloudera-Streams-Analytics-Kubernetes-Operator-1.2/",
        "teaser": "/assets/images/csa-architecture.png"
      },{
        "title": "Cloudera Flow Migration Tool - Migrate Nifi 1.0 flows to NiFi 2.0",
        "excerpt":"The Data in Motion (DiM) team is pleased to announce the release of the Cloudera Flow Management Migration Tool 1.0.0 in Technical Preview for assistance in migrating flows from Cloudera Flow Management 2.1.7 to Cloudera Flow Management 4.0. This release is a new product offering flow migration capabilities exclusive to...","categories": ["blog"],
        "tags": ["nifi","cloudera"],
        "url": "/blog/Nifi-1.0-to-Nifi-2.0-Migration-Tool/",
        "teaser": "/assets/images/nifi-logo.png"
      },{
        "title": "Cloudera Streaming Analytics 1.15 for Cloudera 7.3.1",
        "excerpt":"The Data In Motion team is pleased to announce the release of Cloudera Streaming Analytics 1.15 for Cloudera 7.3.1. This release focuses on enhancing the user experience and adding new important features to the product, and includes improvements to SQL Stream Builder as well as a rebase to Apache Flink...","categories": ["release"],
        "tags": ["Cloudera Streaming Analytics","flink","cloudera"],
        "url": "/release/CSA-1.15-Release/",
        "teaser": "/assets/images/csa-architecture.png"
      },{
        "title": "Cloudera Data Flow 2.10 for Cloudera on Cloud",
        "excerpt":"The Data In Motion Team is pleased to announce the release of Cloudera Data Flow 2.10 for Cloudera on Cloud. This release introduces NiFi 2 as generally available in Data Flow. Along with seamless NiFi 2 migrations, this positions Data Flow as the ideal platform to migrate, build, and deploy...","categories": ["blog"],
        "tags": ["Cloudera Data Flow","nifi"],
        "url": "/blog/Cloudera-DataFlow-2.10/",
        "teaser": "/assets/images/nifi-logo.png"
      },{
        "title": "Cloudera Flow Management - Kubernetes Operator 2.10",
        "excerpt":"The Data In Motion Team is pleased to announce the release of Cloudera Flow Management - Kubernetes Operator version 2.10. This release introduces NiFi 2 to the Cloudera Flow Management - Kubernetes Operator. In addition, it includes features that help with developer productivity, flow stability, operational overhead, and quality of...","categories": ["release"],
        "tags": ["cloudera","nifi","kubernetes"],
        "url": "/release/Cloudera-Flow-Management-Kubernetes-Operator-2.10/",
        "teaser": "/assets/images/kubernetes-logo.png"
      },{
        "title": "Cloudera Flow Management Migration Tool 3.0.0 for NiFi 1 to NiFi 2 migrations now GA",
        "excerpt":"The Data in Motion team is pleased to announce the generally available (GA) release of Cloudera Flow Management Migration Tool 3.0.0. This tool assists Cloudera customers in migrating from Cloudera Flow Management 2.1.7 Service Pack 2 (powered by NiFi 1) to Cloudera Flow Management 4.10.0 (powered by NiFi 2). Key...","categories": ["release"],
        "tags": ["nifi","cloudera"],
        "url": "/release/Cloudera-Nifi-2.0-Migration-Tool-GA/",
        "teaser": "/assets/images/nifi-logo.png"
      },{
        "title": "Cloudera Data Services On Premises 1.5.5 General Availability",
        "excerpt":"Cloudera is thrilled to announce the general availability (GA) of Data Services 1.5.5*. This is a significant milestone tailored to meet the security, reliability, and scalability requirements of many on-premises Data Services customers. Key capabilities of this release are: Cloudera AI Inference tech preview, cert-manager integration for non-wildcard certificates, Cloudera...","categories": ["release"],
        "tags": ["cloudera"],
        "url": "/release/Cloudera-Data-Services-1.5.5-GA/",
        "teaser": "/assets/images/Cloudera-Data-Platform.png"
      },{
        "title": "Cloudera Flow Management Migration Tool 7.0.1 Release Announcement",
        "excerpt":"Cloudera Flow Management Flow Migration Tool 7.0.1 General Availability The Data in Motion Team is pleased to announce the General Availability (GA) release of Cloudera Flow Management Flow Migration Tool 7.0.1, supporting migrations from Cloudera Flow Management 2.1.7 Service Pack 3 to Cloudera Flow Management 4.12.0.1 on Cloudera on premises....","categories": ["release"],
        "tags": ["nifi","cloudera"],
        "url": "/release/Cloudera-Flow-Management-Migration-Tool-7.0.1-Release-Announcement/",
        "teaser": "/assets/images/nifi-logo.png"
      },{
        "title": "Cloudera Flow Management on DataHub 2.2.9 GA for Cloudera 7.3.1.400",
        "excerpt":"The Data in Motion Team is pleased to announce the General Availability (GA) release of Cloudera Flow Management 2.2.9 supporting Apache NiFi 2.3.0 and 1.28.1 for Cloudera Data Platform 7.3.1.400. This release offers a number of new features and improvements as well as upgraded dependencies. Key features for this release...","categories": ["release"],
        "tags": ["cloudera","nifi"],
        "url": "/release/Cloudera-Flow-Management-2.2.9-General-Availability/",
        "teaser": "/assets/images/nifi-logo.png"
      },{
        "title": "Cloudera Streaming Analytics - Kubernetes Operator 1.3",
        "excerpt":"Cloudera’s Data In Motion Team is pleased to announce the release of the Cloudera Streaming Analytics - Kubernetes Operator 1.3, an integral component of Cloudera Streaming - Kubernetes Operators. This release includes rebases to Apache Flink 1.20 and Apache Flink Kubernetes Operator 1.11.0. Other changes and updates are focused on...","categories": ["release"],
        "tags": ["Cloudera Streaming Analytics","flink","cloudera","kubernetes"],
        "url": "/release/Cloudera-Streaming-Analytics-Kubernetes-Operator-1.3/",
        "teaser": "/assets/images/csa-architecture.png"
      },{
        "title": "Cloudera Streams Messaging - Kubernetes Operator 1.4",
        "excerpt":"The Data In Motion team is thrilled to announce the release of Cloudera Streams Messaging - Kubernetes Operator 1.4 and the exciting new Cloudera Surveyor! This release marks a significant step forward in simplifying and enhancing your Apache Kafka management experience on Kubernetes, focusing on intuitive user experience and powerful...","categories": ["release"],
        "tags": ["csm","kafka","kubernetes","cloudera"],
        "url": "/release/Cloudera-Streams-Messaging-Kubernetes-Operator-1.4/",
        "teaser": "/assets/images/csm-op-deployment-architecture.jpg"
      },{
        "title": "Get Up To Speed With Cloudera AI 2026",
        "excerpt":"Happy New Year!!! It’s been quite some time since I had a moment to blog, and I figured the start of the new year was a good time to post about how much Cloudera has been doing in the AI space. Now, what kind of human would I be if...","categories": ["blog"],
        "tags": ["cloudera","ai","agent","ai studio","cml","amp","ai workbench"],
        "url": "/blog/Cloudera-AI/",
        "teaser": "/assets/images/clouderaai.png"
      },{
        "title": "Cloudera Data Lineage Enhancements",
        "excerpt":"Cloudera Connectivity, Spark, Kafka, NiFi, Databricks, AI, and more! The Cloudera Data Lineage Team is thrilled to announce a significant expansion of Cloudera Data Lineage. This release introduces deeper integrations for Databricks, enhanced security protocols for enterprise workloads, and expanded lineage support for Snowflake. Our goal is to provide a...","categories": ["blog"],
        "tags": ["cloudera","octopai","data","lineage"],
        "url": "/blog/Cloudera-Data-Lineage-Enhancements/",
        "teaser": "/assets/images/cloudera_data_lineage_2.png"
      },{
        "title": "Trino SQL Engine in Cloudera Data Warehouse for On-Premises",
        "excerpt":"Trino SQL Engine in Cloudera Data Warehouse (CDW) Now General Availability (GA) for On-Premises We’re excited to announce the general availability of the Trino SQL Engine in Cloudera Data Warehouse for On-Premises environments (Data Services 1.5.5 SP2). This release brings a fully managed, containerized Trino experience to your data estate....","categories": ["blog"],
        "tags": ["cloudera","trino"],
        "url": "/blog/Trino-for-Cloudera-Data-Warehouse/",
        "teaser": "/assets/images/cloudera_trino.png"
      },{
        "title": "Introducing Cloudera Data Lineage",
        "excerpt":"In a significant move to conquer “metadata chaos,” Cloudera officially acquired Octopai in late 2024. This acquisition marks a pivotal moment in Cloudera’s evolution from a big data pioneer to a comprehensive Hybrid Data and AI leader. A Brief History: From Hadoop to Hybrid AI Cloudera’s journey began in 2008...","categories": ["blog"],
        "tags": ["cloudera","octopai","data","lineage"],
        "url": "/blog/Cloudera-Data-Lineage/",
        "teaser": "/assets/images/2026-02-03-cloudera_data_lineage.png"
      },{
        "title": "Cloudera AI Inference Service GA Onpremise",
        "excerpt":"We’re excited to announce the general availability (GA) of the Cloudera AI Inference service for on-premises deployments. This milestone marks a significant expansion of our private AI vision, allowing enterprises to deploy, scale, and govern the latest generative AI (GenAI) models directly within their own data centers. Powered by NVIDIA...","categories": ["blog"],
        "tags": ["cloudera","ai","inference","onpremise"],
        "url": "/blog/Cloudera-AI-Inference/",
        "teaser": "/assets/images/cloudera_ai_inference.png"
      },{
        "title": "Cloudera AI January Release",
        "excerpt":"We’re excited to announce the latest release of Cloudera AI. This update introduces Production-Grade App Serving (Technical Preview), elevating the Cloudera AI Inference service beyond simple model serving. This new capability provides a unified environment where your custom applications and agents can live, run, and scale directly alongside your model...","categories": ["release"],
        "tags": ["cloudera","ai"],
        "url": "/release/Cloudera-AI-January-Release/",
        "teaser": "/assets/images/cloudera_ai_inference.png"
      },{
        "title": "Cloudera Streams Messaging - Kubernetes Operator 1.6",
        "excerpt":"Announcing Cloudera Streams Messaging - Operator for Kubernetes v1.6 The Cloudera’s Data In Motion Team is pleased to announce the release of the Cloudera Streams Messaging Operator for Kubernetes v1.6. This release centers on a major platform rebase to the latest Kafka standards, official certification for the Apache Iceberg Sink...","categories": ["release"],
        "tags": ["csm","kafka","kubernetes","cloudera"],
        "url": "/release/Cloudera-Streams-Messaging-Kubernetes-Operator-1.6/",
        "teaser": "/assets/images/csm-op-deployment-architecture.jpg"
      },{
        "title": "Cloudera Streams Messaging - Schema Registry",
        "excerpt":"How to get to Schema Registry UI with Cloudera Streams Messaging Operator 1.6 In this quick blog post I am going to show you how to install the CSM Operator’s Schema Registry and expost the UI using my macbook and minikube. First, lets skip the “hard install” docs, and work...","categories": ["blog"],
        "tags": ["csm","schema","registry","cloudera"],
        "url": "/blog/Schema-Registry/",
        "teaser": "/assets/images/schemaregistry.png"
      },{
        "title": "Cloudera Streams Messaging - Surveyor",
        "excerpt":"Introducing Cloudera Streams Messaging Surveyor Recently released CSM 1.6 brings Surveyor, Iceberg Connector, and Schema Registry. In my previous blog post Schema Registry, I expose the steps to get to the UI. Now let’s do the same with Surveyor. First, skip the “hard install” docs, and work with the basic...","categories": ["blog"],
        "tags": ["csm","kafka","surveyor","cloudera"],
        "url": "/blog/Surveyor/",
        "teaser": "/assets/images/surveyor.png"
      },{
        "title": "Cloudera Data Flow 3.0 for Cloudera on Cloud",
        "excerpt":"The Data In Motion Team is pleased to announce the release of Cloudera Data Flow 3.0 for Cloudera on cloud. This landmark release represents the most significant architectural shift in the history of Cloudera Data Flow. Importantly, we’ve moved beyond a single-flow deployment model to now support multi-flow deployments, offering...","categories": ["release"],
        "tags": ["cloudera","nifi","dataflow"],
        "url": "/release/Cloudera-Flow-Management-3.0-For-Cloudera-On-Cloud/",
        "teaser": "/assets/images/clouderadataflow.png"
      },{
        "title": "Cloudera Flow Management Operator for Kubernetes 3.0",
        "excerpt":"The Data In Motion Team is pleased to announce the release of Cloudera Flow Management Operator for Kubernetes version 3.0. This release introduces productivity and usability features. Release Highlights Easier Onboarding with Programmatic User Management via New Customer Resource Definition (CRD) This new CRD eliminates manual user setup by bringing...","categories": ["release"],
        "tags": ["cloudera","nifi","kubernetes"],
        "url": "/release/Cloudera-Flow-Management-Kubernetes-Operator-3.0/",
        "teaser": "/assets/images/kubernetes-logo.png"
      },{
        "title": "Cloudera Streaming Analytics Operator for Kubernetes 1.5",
        "excerpt":"Cloudera’s Data In Motion Team is pleased to announce the release of the Cloudera Streaming Analytics Operator for Kubernetes 1.5. This release advances our cloud-native streaming capabilities by introducing the Materialized View engine to Kubernetes, optimizing job handling responsiveness, and updating core infrastructure components for better performance and security. Release...","categories": ["release"],
        "tags": ["Cloudera Streaming Analytics","flink","cloudera","kubernetes"],
        "url": "/release/Cloudera-Streaming-Analytics-Kubernetes-Operator-1.5/",
        "teaser": "/assets/images/csa-architecture.png"
      },{
        "title": "Cloudera Streaming Operators",
        "excerpt":"Setting up a new Macbook for Data Engineering is quite a chore. In this guide, we will go from a fresh macOS install to running the full suite of Cloudera Streaming Operators (CFM, CSA, CSM) on a local Minikube cluster. Please note that we are utilizing the Evaluation examples for...","categories": ["blog"],
        "tags": ["cloudera","operator","nifi","kafka","flink"],
        "url": "/blog/Cloudera-Streaming-Operators/",
        "teaser": "/assets/images/surveyor.png"
      },{
        "title": "NiFi Kafka and Flink on Kubernetes",
        "excerpt":"Last week I published how I installed all of the Cloudera Streaming Operators on my MacBook. This post got quite a bit of attention and I had a few friends ask if I was going to use this setup for more in-depth demos and how to do stuff with CFM,...","categories": ["blog"],
        "tags": ["cloudera","kubernetes","nifi","kafka","flink"],
        "url": "/blog/NiFi-Kafka-Flink-on-Kubernetes/",
        "teaser": "/assets/images/2026-03-16-NififKafkaFlinkonKubernetes.jpg"
      },{
        "title": "Cloudera Data Lineage for Trino",
        "excerpt":"Native Governance and Data Lineage for the Unified Data Fabric The Cloudera Data Lineage team is happy to announce that Cloudera Data Lineage now supports Trino federated query engine for big data. This integration allows Trino users to access data wherever it lives without sacrificing governance, trust, or visibility. As...","categories": ["release"],
        "tags": ["cloudera","trino","octopai"],
        "url": "/release/Cloudera-Data-Lineage-Trino/",
        "teaser": "/assets/images/2026-03-17-CDL-trino.png"
      },{
        "title": "GPU-Accelerated Kubernetes: Setting up NVIDIA on Minikube",
        "excerpt":"If you’ve ever tried to get a GPU working inside a local Kubernetes cluster on Windows, you know the “Driver Dance” is real. 💃 But with WSL2, Docker Desktop, and a GEEKOM G1 (RTX 4060), we can finally bridge the gap between local development and production-grade AI inference. This post...","categories": ["blog"],
        "tags": ["minikube","kubernetes","nvidia","ai"],
        "url": "/blog/GPU-Setup-Minikube/",
        "teaser": "/assets/images/2026-03-17-minikube-gpu-setup.png"
      },{
        "title": "Cloudera Data Engineering 1.25.2",
        "excerpt":"We are excited to announce the latest release of Cloudera Data Engineering (CDE) on Cloud. This update introduces enhanced cost management controls, security posture for Microsoft Azure users, and expanded scalability to meet the needs of the most demanding data engineering workloads. Key Features Virtual Cluster Suspend and Resume [Generally...","categories": ["release"],
        "tags": ["cloudera","kubernetes","cde"],
        "url": "/release/Cloudera-Data-Engineering-1.25.2/",
        "teaser": "/assets/images/2026-03-18-CDE-1.25.2.png"
      },{
        "title": "Deploying vLLM with Qwen Llama on Minikube",
        "excerpt":"In my previous post GPU-Accelerated Kubernetes: Setting up NVIDIA on Minikube, we successfully exposed the GPU to our Minikube pods which so far has been the hardest part of the WSL2/Docker Desktop stack! 🛠️ Now that the RTX 4060 (8 GB VRAM) is visible, and NiFi + Kafka + Flink...","categories": ["blog"],
        "tags": ["cloudera","minikube","kubernetes","vllm","ai"],
        "url": "/blog/Deploying-vLLM-with-Qwen-Llama-on-Minikube/",
        "teaser": "/assets/images/2026-03-18-minikube-vllm-qwen-lama.png"
      },{
        "title": "Tune for Max CPU with NiFi on Minikube",
        "excerpt":"Yesterday I built a simple but brutal benchmark flow for Apache NiFi. The goal? Push a default minimal NiFi cluster on Minikube to the absolute limits of memory and CPU — without crashing it. Or Did I? :bomb: The flow JSON I used is here: NiFiBenchMarkTest.json I ran everything on...","categories": ["blog"],
        "tags": ["cloudera","kubernetes","nifi"],
        "url": "/blog/Max-CPU-with-NiFi-on-Minikube/",
        "teaser": "/assets/images/2026-03-20-MaxCPU-Nifi-minikube.png"
      },{
        "title": "RAG with Cloudera Streaming Operators",
        "excerpt":"Let’s build: StreamToVLLM — a local RAG setup that turns your Cloudera Operator deployed cluster into a real-time, streaming-aware knowledge base. No cloud APIs. No data leaving your machine. Just pure Cloudera Streaming Operators (Kafka + NiFi) + vLLM inference + Qdrant vector search. Perfect for this GPU (RTX 4060...","categories": ["blog"],
        "tags": ["cloudera","operator","nifi","vllm","ai"],
        "url": "/blog/RAG-with-Cloudera-Streaming-Operators/",
        "teaser": "/assets/images/StreamToVLLM.png"
      },{
        "title": "Managing Multiple Services and Port-Forwards Efficiently in Minikube",
        "excerpt":"Running tons of kubectl port-forward or minikube service commands manually gets painful fast (one terminal per forward, easy to lose, conflicts, etc.). Here are practical ways to handle many at once without going insane. Use Minikube Service List Before you start working with services, it is helpful to see the...","categories": ["blog"],
        "tags": ["cloudera","minikube","kubernetes"],
        "url": "/blog/Managing-Multiple-Services-Port-Forwards-Efficiently-in-Minikube/",
        "teaser": "/assets/images/2026-03-23-minikube-services.png"
      },{
        "title": "Insanely Fast Audio Transcription with Cloudera Streaming Operators",
        "excerpt":"I saw Insanely Fast Whisper posted on X the other day and thought it was really cool. I bookmarked and later forked the GitHub Repo. It turns out this is a perfect integration with my RAG demo RAG with Cloudera Streaming Operators. So follow along as I build StreamToWhisper —...","categories": ["blog"],
        "tags": ["cloudera","operator","nifi","kafka","vllm","rag","gpu","openai"],
        "url": "/blog/Audio-Transcription-with-Cloudera-Streaming-Operators/",
        "teaser": "/assets/images/2026-03-30-StreamToWhisper.png"
      },{
        "title": "Lessons Learned Audio Transcription Terminal History",
        "excerpt":"This post is comprised of the backing lessons from Insanely Fast Audio Transcription with Cloudera Streaming Operators with a summary of the hurdles, a [log of the terminal commands], terminal output 1 terminal output 2, and terminal output 3. Terminal History mkdir whisper cd whisper nano Dockerfile.whisper docker build -t...","categories": ["blog"],
        "tags": ["cloudera","operator","nifi","kafka","whisper","vllm","rag","gpu"],
        "url": "/blog/Lessons-From-Audio-Transcription-Terminal-History/",
        "teaser": "/assets/images/2026-03-30-StreamToWhisper-lessons.png"
      },{
        "title": "Lessons Learned Audio Transcription Terminal Output 1",
        "excerpt":"This post is comprised of the backing lessons from Insanely Fast Audio Transcription with Cloudera Streaming Operators with a summary of the hurdles, a log of the terminal history, terminal output 1 terminal output 2, and terminal output 3. Terminal 1 Output This terminal is mostly me building the DockerFile....","categories": ["blog"],
        "tags": ["cloudera","operator","nifi","kafka","whisper","vllm","rag","gpu"],
        "url": "/blog/Lessons-From-Audio-Transcription-Terminal-Output-1/",
        "teaser": "/assets/images/2026-03-30-StreamToWhisper-lessons.png"
      },{
        "title": "Lessons Learned Audio Transcription Terminal Output 2",
        "excerpt":"This post is comprised of the backing lessons from Insanely Fast Audio Transcription with Cloudera Streaming Operators with a summary of the hurdles, a log of the terminal history, terminal output 1 terminal output 2, and terminal output 3. Terminal 2 Output Testing Insanely Fast Whisper steven@CSO:~$ nano whisper-server.yaml steven@CSO:~$...","categories": ["blog"],
        "tags": ["cloudera","operator","nifi","kafka","whisper","vllm","rag","gpu"],
        "url": "/blog/Lessons-From-Audio-Transcription-Terminal-Output-2/",
        "teaser": "/assets/images/2026-03-30-StreamToWhisper-lessons.png"
      },{
        "title": "Lessons Learned Audio Transcription Terminal Output 3",
        "excerpt":"This post is comprised of the backing lessons from Insanely Fast Audio Transcription with Cloudera Streaming Operators with a summary of the hurdles, a log of the terminal history, terminal output 1 terminal output 2, and terminal output 3. Terminal 3 Output With each service working, I was attempting to...","categories": ["blog"],
        "tags": ["cloudera","operator","nifi","kafka","whisper","vllm","rag","gpu"],
        "url": "/blog/Lessons-From-Audio-Transcription-Terminal-Output-3/",
        "teaser": "/assets/images/2026-03-30-StreamToWhisper-lessons.png"
      },{
        "title": "Lessons Learned Audio Transcription RAG",
        "excerpt":"This post is comprised of the backing lessons from Insanely Fast Audio Transcription with Cloudera Streaming Operators with a summary of the hurdles, a log of the terminal history, terminal output 1 terminal output 2, and terminal output 3. Lessons from the Edge: Operationalizing Whisper on Local K8s Building a...","categories": ["blog"],
        "tags": ["cloudera","operator","nifi","kafka","whisper","vllm","rag","gpu"],
        "url": "/blog/Lessons-From-Audio-Transcription-with-Cloudera-Streaming-Operators/",
        "teaser": "/assets/images/2026-03-30-StreamToWhisper-lessons.png"
      },{
        "title": "Introducing Cloudera Runtime 7.3.2",
        "excerpt":"We are excited to announce the delivery of Cloudera runtime 7.3.2! This represents our most enduring Long-Term Support (LTS) release to date, with support extending through 2032. This release builds upon the unified code base for both Cloudera on premises and Cloudera on cloud that was established in the previous...","categories": ["release"],
        "tags": ["cloudera"],
        "url": "/release/Introducing-Cloudera-Runtime-7.3.2/",
        "teaser": "/assets/images/2026-04-02-Cloudera-Runtime-7.3.2.png"
      },{
        "title": "Cloudera Flow Management 4.12.0 General Availability for Cloudera 7.3.2",
        "excerpt":"The Data in Motion Team is pleased to announce the General Availability (GA) release of Cloudera Flow Management 4.12.0, supporting Apache NiFi 2.6 with Cloudera Manager on Cloudera on premises and Cloudera on cloud (Data Hub) 7.3.2. This release offers a number of new features and improvements as well as...","categories": ["release"],
        "tags": ["cloudera","nifi","cfm"],
        "url": "/release/Cloudera-Flow-Management-4.12.0/",
        "teaser": "/assets/images/2026-04-01-Cloudera-Flow-Management-4.12.0.png"
      },{
        "title": "Custom NiFi Processors with Cloudera Streaming Operators",
        "excerpt":"Ready to take NiFi beyond the out-of-the-box components? This guide dives into the practical steps for deploying custom extensions within Cloudera Streaming Operators. We’ll explore two distinct paths for extending your data flows: rapid prototyping with Python processors and the Java/NAR approach using Nar Provider. Whether you’re generating synthetic fraud...","categories": ["blog"],
        "tags": ["cloudera","nifi","python","java","nar"],
        "url": "/blog/Custom-Processors-With-Cloudera-Streaming-Operators/",
        "teaser": "/assets/images/2026-04-09-Custom-NiFi-Processors.png"
      },{
        "title": "All The New In Cloudera 7.3.2",
        "excerpt":"Cloudera Runtime 7.3.2 delivers a comprehensive set of new capabilities, modernizations, and performance improvements across the entire platform. This release modernizes the stack with JDK 17 support for multiple components (bringing better performance, security, and long-term maintainability), adds IPv6 dual-stack support in several services for enhanced network scalability and future-proofing,...","categories": ["blog"],
        "tags": ["cloudera"],
        "url": "/blog/All-the-New-in-7.3.2/",
        "teaser": "/assets/images/2026-04-14-all_the_new_in_7_3_2.png"
      },{
        "title": "Introducing Cloudera Data Explorer",
        "excerpt":"** Hue is Reborn for the Modern Data Era ** If you’ve been following Cloudera’s journey as long as I have, you know that some tools just stick. They evolve, they adapt, and sometimes they get a fresh coat of paint and a new name that better reflects where the...","categories": ["blog"],
        "tags": ["cloudera"],
        "url": "/blog/Introducing-Cloudera-Data-Explorer/",
        "teaser": "/assets/images/2026-04-20-Cloudera_Data_Explorer.png"
      },{
        "title": "Cloudera AI April Release",
        "excerpt":"We are excited to announce the latest release of Cloudera AI. This update focuses on streamlining model deployment, enhancing user experience, and expanding our ecosystem integrations within the Cloudera AI Inference service. Key highlights include the introduction of long-lived API keys for persistent authentication, new model additions, and a new...","categories": ["release"],
        "tags": ["cloudera","ai"],
        "url": "/release/Cloudera-AI-April-Release/",
        "teaser": "/assets/images/cloudera_ai_inference.png"
      },{
        "title": "Top 5 NiFi Operational Struggles",
        "excerpt":"Over the past several years I’ve worked alongside engineering teams, architects, and executive leaders to design and operate real-time data pipelines that support everything from fraud detection and supply-chain optimization to customer 360 initiatives. Apache NiFi remains one of the most versatile tools for building data flows; its visual canvas,...","categories": ["blog"],
        "tags": ["cloudera","dataflow","nifi"],
        "url": "/blog/Top-5-NiFi-Operational-Struggles/",
        "teaser": "/assets/images/2026-04-27-Cloudera_DataFlow.png"
      },{
        "title": "Persisting Schema Registry with PostgreSQL",
        "excerpt":"If you deploy the Cloudera Schema Registry using the default Helm values, it uses an in-memory database. This means that if your pod crashes or restarts (e.g., from an Out of Memory error), all of your registered schemas instantly vanish. To make your schemas immortal, we need a persistent backend....","categories": ["blog"],
        "tags": ["cloudera","kafka","schema registry","operator"],
        "url": "/blog/Persiting-Schema-with-Schema-Registry/",
        "teaser": "/assets/images/2026-05-04-Schema_Registry_PostgreSQL.png"
      },{
        "title": "Monitoring Cloudera Streaming Analytics (CSA) with Prometheus",
        "excerpt":"If you followed our previous guides on monitoring Cloudera Streams Messaging (CSM) and Cloudera Flow Management (CFM), you now have visibility into your data ingestion (NiFi) and event streaming (Kafka). But what about monitoring the streams processing jobs (FLINK) in Cloudera Streaming Analytics (CSA)? When running Flink and SQL Stream...","categories": ["blog"],
        "tags": ["prometheus","grafana","flink","csa"],
        "url": "/blog/Monitoring-Cloudera-Streaming-Analytics-(CSA)-with-Prometheus/",
        "teaser": "/assets/images/2026-05-05-CSA_metrics.png"
      },{
        "title": "Monitoring Cloudera Flow Management (CFM) with Prometheus",
        "excerpt":"In the previous guide on monitoring Cloudera Streams Messaging (CSM) we added visibility into your Kafka cluster. Data pipelines don’t start at the broker—they often start with NiFi. When running NiFi via the Cloudera Flow Management (CFM) Operator, securing the cluster with Single User Auth puts the APIs into a...","categories": ["blog"],
        "tags": ["prometheus","grafana","nifi","cfm"],
        "url": "/blog/Monitoring-Cloudera-Flow-Management-(CFM)-with-Prometheus/",
        "teaser": "/assets/images/2026-05-05-CFM_metrics.png"
      },{
        "title": "Monitoring Cloudera Streams Messaging (CSM) with Prometheus",
        "excerpt":"Apache Kafka is the undeniable backbone of modern real-time data, but monitoring its internal health on Kubernetes can often feel like trying to pick a lock. While the Strimzi-powered Cloudera Streams Messaging (CSM) Operator effortlessly spins up your brokers, the critical metrics you need to keep things running smoothly—like byte...","categories": ["blog"],
        "tags": ["prometheus","grafana","kafka","csm"],
        "url": "/blog/Monitoring-Cloudera-Streams-Messaging-(CSM)-with-Prometheus/",
        "teaser": "/assets/images/2026-05-05-CSM_metrics.png"
      },{
        "title": "Announcing Cloudera Streaming Analytics 1.17.0",
        "excerpt":"We are excited to announce the release of Cloudera Streaming Analytics 1.17.0 for on-premises deployments. This update reinforces our commitment to a stable, secure, and high-performance streaming offering. By aligning with Cloudera 7.3.2.0 and modernizing our User-Defined Function (UDF) framework, we’re providing a more robust foundation for Apache Flink and...","categories": ["release"],
        "tags": ["cloudera","csa","flink"],
        "url": "/release/Cloudera-Streaming-Analytics-1.17.0/",
        "teaser": "/assets/images/Cloudera_Streaming_Analytics_1.17.0.png"
      },{
        "title": "Observability with Cloudera Streaming Operators",
        "excerpt":"If you are running NiFi Kafka or Flink based applications and workloads in kubernetes, you know that visibility is everything. You can build the most complex data pipelines in the world, but without eyes on your throughput, queues, or other streaming metrics, you’re essentially flying blind. Welcome to the ultimate...","categories": ["blog"],
        "tags": ["prometheus","grafana","kubernetes","operator"],
        "url": "/blog/Observability-with-Cloudera-Streaming-Operators/",
        "teaser": "/assets/images/2026-05-05-Observabiliy_With_Cloudera_Streaming_Operators.png"
      },{
        "title": "How to AI with NiFi and Python",
        "excerpt":"We are all using AI to write code, but when it comes to Apache NiFi, the current landscape often resembles the Wild West. Whether you are generating synthetic data scripts or translating complex machine learning models, Large Language Models (LLMs) are incredible accelerators. However, if you ask an AI to...","categories": ["blog"],
        "tags": ["nifi","python","ai","processor"],
        "url": "/blog/How-to-AI-with-NiFi-and-Python/",
        "teaser": "/assets/images/2026-05-06-how_to_ai_with_nifi_and_python.png"
      },{
        "title": "Real-Time Monitoring with Observability",
        "excerpt":"CDP Real time Monitoring for 7.1.9+ and 7.2.18+ with Cloudera Observability SaaS is now GA We are announcing the general availability of Real-Time Monitoring (RTM) capabilities for Cloudera Data Platform (CDP) customers through our Observability SaaS offering. This update allows organizations to move beyond reactive troubleshooting by providing a live,...","categories": ["release"],
        "tags": ["cloudera","observability","cdp"],
        "url": "/release/Real-Time-Monitoring-with-Observability/",
        "teaser": "/assets/images/Real-Time_Monitoring_with_Observability.png"
      },{
        "title": "Cloudera Data Services On Premises 1.5.5 SP3 GA Schedule Revised",
        "excerpt":"To meet customer demand (e.g. Exxon, Mastercard, BofA, OCBC, Citibank, LaPoste, Australia DoD etc.) for key new features, we have moved the general availability of 1.5.5 SP3 from May 30, 2026, to the end of Q2, CY2026. This release will now contain the following capabilities added to the scope: General...","categories": ["release"],
        "tags": ["cloudera","data services","ai"],
        "url": "/release/Cloudera-Data-Services-On-Premises-1.5.5-SP3-GA-Schedule-Revised/",
        "teaser": "/assets/images/Cloudera-Data-Platform.png"
      },{
        "title": "How To Install Cloudera NiFi MCP Server",
        "excerpt":"The Cloudera NiFi MCP Server is a standard Model Context Protocol (MCP) server (an open protocol originally from Anthropic but now client-agnostic). The Cloudera NiFi MCP Server simply exposes tools for reading/writing Apache NiFi flows via Knox. Any MCP-compatible client can talk to it. In this post I am going...","categories": ["blog"],
        "tags": ["nifi","mcp","ai"],
        "url": "/blog/How-To-Install-Cloudera-NiFi-MCP-Server/",
        "teaser": "/assets/images/2026-05-18-how_to_install_nifi_mcp_server.png"
      },{
        "title": "Cloudera Data Flow 3.1 for Cloudera on Cloud",
        "excerpt":"The Data In Motion Team is pleased to announce the release of Cloudera Data Flow 3.1 for Cloudera on cloud. In this release, we’ve focused on removing friction that slows teams down. By introducing command-line interface (CLI) automations and advanced debugging tools, we’re giving developers more visibility and admins more...","categories": ["release"],
        "tags": ["cloudera","nifi","dataflow"],
        "url": "/release/Cloudera-Data-Flow-3.1-for-Cloudera-on-Cloud/",
        "teaser": "/assets/images/clouderadataflow.png"
      },{
        "title": "How To Install Cloudera Iceberg MCP Server",
        "excerpt":"This next guide walks you through Option 2 (Local Install) of the Cloudera Iceberg MCP Server on a local machine. The instructions mirror the style and detail of my previous guide: How To Install Cloudera NiFi MCP Server. The Iceberg MCP Server is a Model Context Protocol (MCP) server that...","categories": ["blog"],
        "tags": ["iceberg","ai","mcp"],
        "url": "/blog/How-To-Install-Cloudera-Iceberg-MCP-Server/",
        "teaser": "/assets/images/how_to_install_iceberg_mcp_server.png"
      },{
        "title": "Cloudera Flow Management Operator for Kubernetes 3.1",
        "excerpt":"The Data In Motion Team is pleased to announce the release of Cloudera Flow Management Operator for Kubernetes version 3.1. This release introduces powerful new security and automation features, focusing on programmatic identity and access management, automated certificate generation, and intelligent cluster lifecycle enhancements that significantly reduce admin overhead and...","categories": ["release"],
        "tags": ["cloudera","nifi","kubernetes","cfm"],
        "url": "/release/Cloudera-Flow-Management-Operator-for-Kubernetes-3.1/",
        "teaser": "/assets/images/kubernetes-logo.png"
      },{
        "title": "How To Install NiFi Registry on Kubernetes with CFM Operator",
        "excerpt":"Quick and dirty guide for getting a NiFi Registry up and running on your CFM Operator deployed Kubernetes cluster using the native LoadBalancer route. No extra ingress nonsense, no custom routes—just a clean LoadBalancer service pointed straight at the pod. This setup is perfect for edge deployments, local dev, or...","categories": ["blog"],
        "tags": ["cloudera","nifi","nifi registry","operator","cfm"],
        "url": "/blog/How-To-Install-NiFi-Registry-on-Kubernetes-with-CFM-Operator/",
        "teaser": "/assets/images/NiFi_Registry_on_Kubernetes.png"
      },{
        "title": "NiFi Kafka Flink Kubernetes with Gemini and Grok",
        "excerpt":"I wanted to dump some markdown that got old and figured why not capture it into a new post here. I like to plan with Grok and sometimes Gemini. In this series of MD I was trying to see where NiFi Kafka and Flink landed in top 10 lists. I...","categories": ["blog"],
        "tags": ["cloudera","nifi","kafka","flink"],
        "url": "/blog/NiFi-Kafka-Flink-Kubernetes-Gemini-Grok/",
        "teaser": "/assets/images/SRM.png"
      },{
        "title": "Cloudera Data Lineage Custom Lineage Connector Relaunch",
        "excerpt":"Executive Summary The Cloudera Data Lineage team is pleased to announce that we’ve enhanced the Custom Lineage Connector (F.K.A Universal Connector) to support inner system lineage and transformations. This update effectively closes the visibility gap for source systems we don’t natively support yet. Bridging the Visibility Gap for Legacy and...","categories": ["blog"],
        "tags": ["cloudera","octopai","data","lineage"],
        "url": "/blog/Cloudera-Data-Lineage-Custom-Lineage-Connector-Relaunch/",
        "teaser": "/assets/images/2026-02-03-cloudera_data_lineage.png"
      },{
        "title": "Day 1: Claude Code",
        "excerpt":"Summary Day 1 with Claude Code. Installed via brew, pointed it at my BrainShare repo, and ran a handful of agent tasks end to end from the terminal — answering questions about the project, explaining the folder structure, capturing the session into history/, then committing and pushing the change to...","categories": ["blog"],
        "tags": ["claude","claude-code","ai","cloudera"],
        "url": "/blog/Day-1-Claude-Code/",
        "teaser": "/assets/images/Day1ClaudeCode.png"
      },{
        "title": "Cloudera Data Services On Premises 1.5.5 SP3 Release",
        "excerpt":"Cloudera is pleased to announce the release of Cloudera Data Services on premises 1.5.5 SP3. This milestone Service Pack delivers powerful, production-grade upgrades to the 1.5.5 product line, specifically engineered to advance enterprise AI initiatives, maximize administrative efficiency, and harden platform resilience. Highlights include the General Availability (GA) of Cloudera...","categories": ["release"],
        "tags": ["cloudera","data services","ai"],
        "url": "/release/Cloudera-Data-Services-On-Premises-1.5.5-SP3-Release/",
        "teaser": "/assets/images/Cloudera-Data-Platform.png"
      },{
        "title": "Cloudera Flow Management 2.1.7 Service Pack 4 for Cloudera Data Platform 7.1.9 and 7.3.1",
        "excerpt":"The Data in Motion team is pleased to announce the release of Cloudera Flow Management 2.1.7 Service Pack 4. This release is based on Apache NiFi 1.28.1 and supports Cloudera on-premises 7.1.9 (all service packs) and Cloudera on-premises 7.3.1 (all service packs). This service pack improves stability and security through...","categories": ["release"],
        "tags": ["cloudera","nifi","cfm"],
        "url": "/release/Cloudera-Flow-Management-2.1.7-Service-Pack-4-Release-Announcement/",
        "teaser": "/assets/images/nifi-logo.png"
      },{
        "title": "Using Kftray and Zellij",
        "excerpt":"If you spend any real time developing against a Kubernetes cluster — minikube on your laptop, a shared dev cluster, whatever — you end up with the same painful pattern: five terminal tabs, each holding a kubectl port-forward, a minikube tunnel, or a minikube service command that has to stay...","categories": ["blog"],
        "tags": ["kftray","zellij","kubernetes"],
        "url": "/blog/Using-Kftray-and-Zellij/",
        "teaser": "/assets/images/SRM.png"
      },{
        "title": "Cloudera Edge Flow Manager on Kubernetes",
        "excerpt":"If you have ever run Cloudera Edge Flow Manager (EFM) out of the box on Kubernetes, you know the sad little moment when the pod restarts and every agent class, every flow, and every resource you painstakingly uploaded is just… gone. EFM’s default persistence lives inside the pod’s ephemeral filesystem,...","categories": ["blog"],
        "tags": ["cloudera","efm","edge flow manager","minifi","kubernetes","cem","Cloudera Edge Manager"],
        "url": "/blog/Cloudera-Edge-Flow-Manager-on-Kubernetes/",
        "teaser": "/assets/images/EFM_on_Kubernetes.png"
      },{
        "title": "Edge to AI for Dummies",
        "excerpt":"If you have ever wondered how data actually gets from a sensor sitting out in the field all the way to a real-time AI model making a decision, this book walks the whole path — and it does it in classic For Dummies style, one plain-language chapter at a time....","categories": ["blog"],
        "tags": ["cloudera","edge","ai","nifi","minifi","data in motion","dummies"],
        "url": "/blog/Edge-to-AI-for-Dummies/",
        "teaser": "/assets/images/edge_to_ai_for_dummies.jpeg"
      },{
        "title": "Month 1: Claude Code",
        "excerpt":"Summary It has been a month since Day 1: Claude Code. What started as a brew install and a handful of curious questions about a single repo has turned into a daily driver across everything I touch — Cloudera Streaming Operators, NiFi, MiNiFi, EFM on Kubernetes, Flink, Kafka, GPU workloads...","categories": ["blog"],
        "tags": ["claude","claude-code","ai","cloudera"],
        "url": "/blog/Month-1-Claude-Code/",
        "teaser": "/assets/images/month1_claude_code.jpg"
      },{
        "title": "Day 37 : Claude Code",
        "excerpt":"Most of my “Day N with Claude Code” posts are about building something. This one is about a session that had already failed — twice — before I sat back down at the keyboard. I’d asked Claude to fan out a batch of planning subagents to clean up my sprawling...","categories": ["blog"],
        "tags": ["claude-code","anthropic","ai","agentic","subagents","workflow","documentation","nifi"],
        "url": "/blog/Day-37-Claude-Code/",
        "teaser": "/assets/images/Day_37_Claude_Code.jpg"
      },{
        "title": "How to Install a Public Certificate for NiFi",
        "excerpt":"Every fresh Apache NiFi install lands you at https://&lt;host&gt;:8443/nifi/ with a self-signed cert, and the first thing every browser tells you is that the site is unsafe. That’s fine for a laptop but not for anything you want to hand a link to. This post walks through swapping that keystore...","categories": ["blog"],
        "tags": ["nifi","apache","tls","ssl","lets-encrypt","certbot","security"],
        "url": "/blog/How-to-Install-a-Public-Certificate-for-NiFi/",
        "teaser": "/assets/images/nifi-logo.png"
      },{
        "title": "Cloudera Community Edition on AWS in One Command",
        "excerpt":"Cloudera has a lot of ways to get a cluster. Almost none of them are “one command on your laptop.” cloudera-labs/cloudera-ce-aws is the exception: a Terraform + Ansible bundle that stands up a full Cloudera Private Cloud Community Edition cluster on AWS — Cloudera Manager, Kerberos, Auto-TLS, a real storage/compute...","categories": ["blog"],
        "tags": ["cloudera","aws","ansible","terraform","community-edition","cdp"],
        "url": "/blog/Cloudera-Community-Edition-on-AWS-in-One-Command/",
        "teaser": "/assets/images/cloudera-ce-cm-cluster.png"
      },{
        "title": "Disposable Clusters on One Box: The minikube Profile Swap",
        "excerpt":"I had 123 days of a Cloudera stack running on one minikube node — NiFi, EFM, Kafka, Flink, SSB, Prometheus, a whole RAG app, MiNiFi Agents, and more — and I needed to prove out MiNiFi → NiFi Site-to-Site without risking any of it. The obvious move, standing up another...","categories": ["blog"],
        "tags": ["minikube","kubernetes","cloudera","cfm","nifi","efm","minifi"],
        "url": "/blog/Disposable-Clusters-on-One-Box-The-minikube-Profile-Swap/",
        "teaser": "/assets/images/Minikube-Profile-Swap.jpg"
      },{
        "title": "Persistence with Cloudera Flow Management Operator",
        "excerpt":"Cloudera Flow Management (CFM) Operator makes it easy to stand up an Apache NiFi cluster on Kubernetes with a single Nifi custom resource. What isn’t obvious the first time you deploy it is that a “working” install still loses state in five different places the moment a pod restarts, plus...","categories": ["blog"],
        "tags": ["cloudera","cfm","nifi","kubernetes","operator","minikube"],
        "url": "/blog/Persistence-with-Cloudera-Flow-Management-Operator/",
        "teaser": "/assets/images/CFM-Cloudera_Flow_Management_Operator.png"
      },{
        "title": "Persistence with Cloudera Streaming Analytics Operator",
        "excerpt":"CSA on Kubernetes is easy to install with the Cloudera Helm chart. What’s not so obvious the first time you deploy it is that a “working” install still loses state in three separate places the moment a pod restarts: SSB metadata (materialized view definitions, projects, connectors, jobs) lives in Postgres...","categories": ["blog"],
        "tags": ["cloudera","csa","ssb","flink","kubernetes","operator","minikube"],
        "url": "/blog/Persistence-with-Cloudera-Streaming-Analytics-Operator/",
        "teaser": "/assets/images/CSA-Cloudera_Streaming_Analytics_Operator.png"
      },{
        "title": "Announcing Cloudera Streaming Analytics 1.17.1",
        "excerpt":"We are excited to announce the release of Cloudera Streaming Analytics 1.17.1 for on-premises deployments. This patch update reinforces our commitment to a stable, secure, and high-performance streaming offering. By upgrading key dependencies and refining the Cloudera SQL Stream Builder experience, we’re providing an even more robust foundation for Apache...","categories": ["release"],
        "tags": ["cloudera","csa","flink"],
        "url": "/release/Cloudera-Streaming-Analytics-1.17.1/",
        "teaser": "/assets/images/CSA-Cloudera_Streaming_Analytics_Operator.png"
      },{
        "title": "Hacking The Jetson",
        "excerpt":":warning: Danger! This is a Work in Progress article. Content and code are updating frequently until this notice is removed. I bought an NVIDIA Jetson Orin Nano developer kit, dropped it into a Yahboom CubeNano case, and then spent a few weeks turning it into something between a desk toy...","categories": ["blog"],
        "tags": ["nvidia","jetson","minifi","efm","edge","ai","oled","i2c","cloudera","tensorrt","gpu","inference"],
        "url": "/blog/Hacking-The-Jetson/",
        "teaser": "/assets/images/efm-nvidia-jetson.png"
      },{
        "title": "Announcing Cloudera Streams Messaging Operator for Kubernetes v1.7",
        "excerpt":"Cloudera’s Data In Motion Team is pleased to announce the release of the Cloudera Streams Messaging Operator for Kubernetes v1.7. This milestone release centers on a major platform update to Strimzi 1.0.1 and Apache Kafka 4.2.0, a redesigned Cloudera Surveyor experience, mandatory API standardization, and high-availability maintenance tooling with Strimzi...","categories": ["release"],
        "tags": ["csm","kafka","kubernetes","cloudera"],
        "url": "/release/Cloudera-Streams-Messaging-Kubernetes-Operator-1.7/",
        "teaser": "/assets/images/CSM-Cloudera_Streams_Messaging_Operator.png"
      },{
        "title": "How to Develop with the Waveshare AMOLED ESP32-S3",
        "excerpt":"I bought this AMOLED ESP32-S3 to build Cloudera Edge Flow Manager flows for modern microcontroller. The board runs EFM in the firmware, owns its accelerometer, touch and speaker show up in EFM as processors, and a flow can read the glass and talk back to it — and once you...","categories": ["blog"],
        "tags": ["esp32","waveshare","brookesia","edge","efm","cloudera","iot"],
        "url": "/blog/How-to-Develop-with-the-Waveshare-AMOLED-ESP32-S3/",
        "teaser": "/assets/images/2026-08-25-waveshare-amoled-esp32-s3.png"
      },{
        "title": "AI Agents in Data Platforms For Dummies",
        "excerpt":"If you have ever wondered how an AI agent actually finds the right data, understands its shape, and writes its own queries against an enterprise platform, this book walks the whole path — and it does it in classic For Dummies style, one plain-language chapter at a time. AI Agents...","categories": ["blog"],
        "tags": ["cloudera","ai","agents","lakehouse","iceberg","data platform","dummies"],
        "url": "/blog/AI-Agents-in-Data-Platforms-For-Dummies/",
        "teaser": "/assets/images/ai-agents-in-data-platforms-for-dummies.jpeg"
      },{
        "title": "Cloudera Flow Management Operator for Kubernetes 3.3",
        "excerpt":"The Data In Motion Team is pleased to announce the release of Cloudera Flow Management Operator for Kubernetes version 3.3. This release focuses on improving security, streamlining deployments, and enhancing upgrade paths. The core highlights include first-class Apache Ranger authorization, seamless inter-cluster communication, declarative flow deployments, and rolling upgrades for...","categories": ["release"],
        "tags": ["cloudera","nifi","kubernetes","cfm"],
        "url": "/release/Cloudera-Flow-Management-Operator-for-Kubernetes-3.3/",
        "teaser": "/assets/images/CFM-Cloudera_Flow_Management_Operator.png"
      },{
        "title": "Cloudera Observability for Cloudera AI on Public Cloud is Now Generally Available",
        "excerpt":"Executive Summary We are excited to announce the General Availability (GA) of Cloudera Observability for Cloudera AI (formerly CML) on Public Cloud. As organizations move from AI experimentation to full-scale production, maintaining visibility into machine learning (ML) lifecycles becomes a major operational challenge. This GA release extends our enterprise-grade observability...","categories": ["release"],
        "tags": ["cloudera","observability","cdp"],
        "url": "/release/Cloudera-Observability-for-Cloudera-AI-on-Public-Cloud/",
        "teaser": "/assets/images/Observability-For-Cloudera-AI.jpeg"
      },{
        "title": "Hacking the Petru",
        "excerpt":"I have a “Now Playing” box on my desk. It listens with a mic, and an LED matrix scrolls NOW PLAYING. I wanted it to scroll TUNA STREET. There is no source, no schematic, no datasheet, and nothing about the board anywhere on the internet. The USB-C port turns out...","categories": ["blog"],
        "tags": ["esp32","reverse-engineering","embedded","esptool","arduino"],
        "url": "/blog/Hacking-the-Petru/",
        "teaser": "/assets/images/tuna-street-petru.png"
      },{
        "title": "Hive JDBC Driver 2.6.36",
        "excerpt":"The latest Hive JDBC Driver (version 2.6.36) is now live from our downloads page. This release updates several third-party libraries to ensure stability and security compliance for your data connectivity needs. Release Highlights Updated third-party libraries: The connector now uses the following third-party libraries: httpcomponents-httpcore5 5.4.3 (previously 5.4.2) log4j-api 2.25.5...","categories": ["release"],
        "tags": ["cloudera","hive","jdbc"],
        "url": "/release/Hive-JDBC-Driver-2.6.36/",
        "teaser": "/assets/images/Cloudera-Data-Platform.png"
      },{
        "title": "Impala ODBC Driver 2.10.1",
        "excerpt":"The latest Impala ODBC Driver (version 2.10.1) is now live on our downloads page. This release introduces several enhancements including PowerShell support, improved logging configurations, and updated third-party libraries. Release Highlights Connector-wide configurations UI enhancement: On Windows, a warning message appears when users without the administrator permissions click Logging Options...","categories": ["release"],
        "tags": ["cloudera","impala","odbc"],
        "url": "/release/Impala-ODBC-Driver-2.10.1/",
        "teaser": "/assets/images/Cloudera-Data-Platform.png"
      },{
        "title": "How to Build a Native NiFi Processor in Java (the Read Side of Iceberg)",
        "excerpt":"This is the third post in the custom-processor series. The first two — Custom Processors with Cloudera Streaming Operators and How to Build and Test Custom NiFi Processors with AI — are both the Python path: drop a .py file into a mounted extensions folder, wait 30 seconds, and NiFi...","categories": ["blog"],
        "tags": ["nifi","java","nar","iceberg","cloudera","kubernetes","custom-processor"],
        "url": "/blog/How-to-Build-a-Native-NiFi-Processor-in-Java/",
        "teaser": "/assets/images/QueryFlights.png"
      },{
        "title": "Cloudera Edge Management Java Agent 4.12.0.0",
        "excerpt":"The Data in Motion Team is pleased to announce the General Availability (GA) release of Cloudera Edge Management Java Agent 4.12.0.0. This release offers new features and improvements as well as upgraded dependencies, building upon the same binaries as Cloudera Flow Management 4.12.0.0. Release Highlights Based upon Cloudera Flow Management...","categories": ["release"],
        "tags": ["cloudera","edge-management","minifi"],
        "url": "/release/Cloudera-Edge-Management-Java-Agent-4.12.0.0/",
        "teaser": "/assets/images/nifi-logo.png"
      },{
        "title": "Cloudera Flow Management Flow Migration Tool 5.1.2",
        "excerpt":"The Data in Motion Team is pleased to announce the General Availability (GA) release of Cloudera Flow Management Flow Migration Tool 5.1.2, supporting migrations from Cloudera Flow Management 2.1.7 Service Packs 3 and 4 to Cloudera Flow Management 4.11.0.0 on Cloudera on premises. This release offers new features, automations, and...","categories": ["release"],
        "tags": ["cloudera","nifi","cfm","migration"],
        "url": "/release/Cloudera-Flow-Management-Flow-Migration-Tool-5.1.2/",
        "teaser": "/assets/images/nifi-logo.png"
      },{
        "title": "Cloudera Streaming Analytics Operator for Kubernetes 1.6.0 and 1.6.1",
        "excerpt":"We are excited to announce the release of Cloudera Streaming Analytics Operator for Kubernetes 1.6.0, together with the 1.6.1 patch release. These updates reinforce our commitment to a stable, secure, and high-performance streaming offering on Kubernetes by moving to Apache Flink 1.20.5 and Flink Kubernetes Operator 1.13, while expanding deployment...","categories": ["release"],
        "tags": ["cloudera","csa","kubernetes","flink"],
        "url": "/release/Cloudera-Streaming-Analytics-Operator-for-Kubernetes-1.6.0-and-1.6.1/",
        "teaser": "/assets/images/CSA-Cloudera_Streaming_Analytics_Operator.png"
      },{
        "title": "Cloudera Streaming Analytics 1.18.0",
        "excerpt":"We are excited to announce the release of Cloudera Streaming Analytics 1.18.0 for Cloudera on premises 7.3.2.10000. This update reinforces our commitment to a stable, secure, and modern streaming offering by upgrading core components and enhancing source control capabilities. Release Highlights Upgraded Flink Runtime: This release is based on Apache...","categories": ["release"],
        "tags": ["cloudera","csa","flink","iceberg"],
        "url": "/release/Cloudera-Streaming-Analytics-1.18.0/",
        "teaser": "/assets/images/CSA-Cloudera_Streaming_Analytics_Operator.png"
      },{
        "title": "Cloudera Data Flow 3.2",
        "excerpt":"Cloudera is pleased to announce the release of Cloudera Data Flow 3.2 for Cloudera on Cloud, delivering major architectural modernization and eliminating friction across the development lifecycle. This release introduces zero-touch, cross-cluster authentication, smarter cloud resource management, and a massive upgrade to our underlying infrastructure to provide a more resilient,...","categories": ["release"],
        "tags": ["cloudera","data-flow"],
        "url": "/release/Cloudera-Data-Flow-3.2/",
        "teaser": "/assets/images/nifi-logo.png"
      },{
        "title": "Cloudera Data Platform 7.3.2 Service Pack 2",
        "excerpt":"Cloudera is thrilled to announce the General Availability of Cloudera Runtime 7.3.2 Service Pack 2 (SP2), accelerating our vision of AI Anywhere, Cloud Anywhere, and Data Anywhere. This release extends the functionality of our Long-Term Support (LTS) 7.3.2 release to on-premises environments, providing a guaranteed operational runway through March 2032...","categories": ["release"],
        "tags": ["cloudera","cdp"],
        "url": "/release/Cloudera-Data-Platform-7.3.2-Service-Pack-2/",
        "teaser": "/assets/images/Cloudera-Data-Platform.png"
      },{
        "title": "Cloudera Data Services On Premises 1.5.5 SP4 Release",
        "excerpt":"Cloudera Data Services 1.5.5 SP4 is now Generally Available, enhancing business continuity and accelerating AI capabilities across the platform. This release introduces full disaster recovery for Embedded Container Service clusters, native NVIDIA HGX/DGX and Multi-Instance GPU support, and a 100% reduction in known exploited vulnerabilities. Customers on SP2 or later...","categories": ["release"],
        "tags": ["cloudera","cdp","data-services","on-premises"],
        "url": "/release/Cloudera-Data-Services-On-Premises-1.5.5-SP4-Release/",
        "teaser": "/assets/images/Cloudera-Data-Platform.png"
      },{
        "title": "How to AI with MiNiFi",
        "excerpt":"The companion post to this one, “How to AI with NiFi and Python,” runs Python inference inside NiFi on a Kubernetes cluster with room to spare. This post is the opposite end of the wire. A MiNiFi agent on a small edge box, say a Beelink mini PC or a...","categories": ["blog"],
        "tags": ["minifi","efm","edge","ai","cloudera","kubernetes","python"],
        "url": "/blog/How-to-AI-with-MiNiFi/",
        "teaser": "/assets/images/how-to-ai-with-minifi.png"
      },{
        "title": "The Complete Guide to Edge Flow Management",
        "excerpt":"NiFi in the datacenter is well documented. Edge Flow Manager is not, until now. EFM is the central manager for agent Classes, Resources, and Edge Flows, and the hard problems are all out at the edge. A MiNiFi agent on a Jetson. A Windows box over Tailscale. A Kubernetes pod...","categories": ["blog"],
        "tags": ["minifi","efm","edge","nifi","cloudera","kubernetes"],
        "url": "/blog/The-Complete-Guide-to-Edge-Flow-Management/",
        "teaser": "/assets/images/efm-cloudera-edge-management.png"
      },{
        "title": "Cloudera Flow Management Operator for Kubernetes 3.4",
        "excerpt":"The Data In Motion Team is pleased to announce the release of Cloudera Flow Management Operator for Kubernetes version 3.4. This release focuses on maturing our custom resources, adding support for NiFi 2.11, and expanding security and operational controls through install-time namespace and role-based access control configurations. Release Highlights Stable...","categories": ["release"],
        "tags": ["cloudera","cfm-operator","kubernetes","nifi"],
        "url": "/release/Cloudera-Flow-Management-Operator-for-Kubernetes-3.4/",
        "teaser": "/assets/images/nifi-logo.png"
      },{
        "title": "Cloudera Flow Management 4.13.0.0",
        "excerpt":"The Data in Motion Team is pleased to announce the General Availability (GA) release of Cloudera Flow Management 4.13.0.0, which supports Apache NiFi 2.11 with Cloudera Manager on Cloudera on-premises and Cloudera on cloud (Data Hub) 7.3.2. This release includes critical enhancements and fixes from Cloudera Flow Management 4.12.0.0. Release...","categories": ["release"],
        "tags": ["cloudera","nifi","cfm","streaming"],
        "url": "/release/Cloudera-Flow-Management-4.13.0.0/",
        "teaser": "/assets/images/nifi-logo.png"
      },{
        "title": "How To: Local NiFi Development and Cloudera DataFlow Deployment",
        "excerpt":"Cloudera DataFlow does not expose the NiFi REST API. You cannot build a flow there from a script, and you cannot build one there with the AI. Every DataFlow build happens by hand in Flow Designer. So I build somewhere I can drive the API, on a NiFi I run...","categories": ["blog"],
        "tags": ["nifi","cloudera","dataflow","kubernetes","phoenix","hbase","jdbc","cfm"],
        "url": "/blog/How-To-Local-NiFi-Development-and-Cloudera-DataFlow-Deployment/",
        "teaser": "/assets/images/local-nifi-to-dataflow.png"
      },{
        "title": "Cloudera Edge Management C++ Agent 2.26.09",
        "excerpt":"The Data in Motion Team is pleased to announce the General Availability (GA) release of Cloudera Edge Management C++ Agent 2.26.09. This release offers new features and improvements as well as upgraded dependencies, which extend local AI inference capabilities at the edge. Release Highlights TractModelService controller service (Technical Preview): This...","categories": ["release"],
        "tags": ["cloudera","edge-management","minifi-cpp","ai-inference"],
        "url": "/release/cloudera-edge-management-c-agent-2.26.09/",
        "teaser": "/assets/images/cloudera_ai_inference.png"
      },{
        "title": "Cloudera Flow Management 2.1.7 Service Pack 5",
        "excerpt":"The Data in Motion team is pleased to announce the release of Cloudera Flow Management 2.1.7 Service Pack 5, based on Apache NiFi 1.28.1 and supporting Cloudera on-premises 7.3.2. This service pack improves stability and security by addressing bugs and upgrading dependencies, while also providing the NiFi 2 Pre-upgrade check...","categories": ["release"],
        "tags": ["cloudera","nifi","cfm","streaming"],
        "url": "/release/Cloudera-Flow-Management-2.1.7-Service-Pack-5/",
        "teaser": "/assets/images/nifi-logo.png"
      },{
        "title": "Cloudera Data Flow 3.2.1 for Cloudera on Cloud",
        "excerpt":"The Data In Motion Team is pleased to announce the release of Cloudera Data Flow 3.2.1 for Cloudera on Cloud. This release provides customers with a seamless way to change instance types for their Cloudera Data Flow environments and adds support for Apache NiFi 2.11, delivering critical enhancements to ensure...","categories": ["release"],
        "tags": ["cloudera","data-flow"],
        "url": "/release/Cloudera-Data-Flow-3.2.1-for-Cloudera-on-Cloud/",
        "teaser": "/assets/images/nifi-logo.png"
      },{
        "title": "Cloudera Data Platform 7.3.3",
        "excerpt":"Cloudera is thrilled to announce the General Availability of Cloudera Runtime 7.3.3 and Cloudera Manager 7.13.3, marking a significant milestone in our vision of AI Anywhere, Cloud Anywhere, and Data Anywhere. This release introduces a transition to Semantic Versioning (SemVer) and carries forward full Long-Term Support (LTS) coverage through 2032,...","categories": ["release"],
        "tags": ["cloudera","cdp"],
        "url": "/release/Cloudera-Data-Platform-7.3.3/",
        "teaser": "/assets/images/Cloudera-Data-Platform.png"
      },{
        "title": "Cloudera AI November Release",
        "excerpt":"Cloudera AI November release This release delivers major upgrades across Cloudera AI Workbench, Cloudera AI Registry, and Cloudera AI Inference services, focusing on enhanced operational visibility, tighter security governance, and expanded cloud compatibility. Key Features Cloudera AI Inference service Enhanced Replica Monitoring: A real-time replica status breakdown (Total, Healthy, Pull...","categories": ["release"],
        "tags": ["cloudera","cloudera-ai"],
        "url": "/release/Cloudera-AI-November-Release/",
        "teaser": "/assets/images/cloudera_ai_inference.png"
      },{
        "title": "Cloudera Flow Management Migration Tool 7.1.0",
        "excerpt":"Cloudera Flow Management Flow Migration Tool 7.1.0 General Availability The Data in Motion Team is pleased to announce the General Availability (GA) release of Cloudera Flow Management Flow Migration Tool 7.1.0, supporting migrations from Cloudera Flow Management 2.1.7 Service Packs 4 and 5 to Cloudera Flow Management 4.13.0 (all Service...","categories": ["release"],
        "tags": ["cloudera","cfm"],
        "url": "/release/Cloudera-Flow-Management-Migration-Tool-7.1.0/",
        "teaser": "/assets/images/nifi-logo.png"
      },{
        "title": "Cloudera Anywhere Cloud™ General Availability",
        "excerpt":"Cloudera Anywhere Cloud™ General Availability Executive Summary Cloudera Data Services 2.0 on Anywhere Cloud 2.0 is now Generally Available. This release delivers the enterprise data and AI platform our customers have been asking for: cloud-native architecture that runs anywhere, a unified experience across all data services, and Maui, our new...","categories": ["release"],
        "tags": ["cloudera","anywhere-cloud"],
        "url": "/release/Cloudera-Anywhere-Cloud-General-Availability/",
        "teaser": "/assets/images/Cloudera-Data-Platform.png"
      },{
        "title": "Mistral AI Suite on Cloudera Anywhere Cloud",
        "excerpt":"Now Available: Mistral AI Suite on Cloudera Anywhere Cloud Mistral AI Suite is now generally available on Cloudera Anywhere Cloud. It brings Mistral Studio and Mistral Vibe directly into the customer’s own environment, right next to their governed data. By deploying from the Anywhere Cloud Marketplace, organizations can unlock differentiated,...","categories": ["release"],
        "tags": ["cloudera","mistral-ai"],
        "url": "/release/Mistral-AI-Suite-on-Cloudera-Anywhere-Cloud/",
        "teaser": "/assets/images/cloudera_ai_inference.png"
      },{
        "title": "How To: Local AI on a Cloudera MacBook with Gemma 4 and Claude Code",
        "excerpt":"My Cloudera MacBook has 48 GB of unified memory and an M4 Pro, and most days that memory goes to minikube. Then Google shipped Gemma 4 under Apache 2.0, Ollama put it in their library, and I wanted to know if Claude Code could run on a model that lives...","categories": ["blog"],
        "tags": ["gemma","ollama","claude-code","local-ai","cloudera-ai","aws","ecs"],
        "url": "/blog/How-To-Local-AI-on-a-Cloudera-MacBook-with-Gemma-4-and-Claude-Code/",
        "teaser": "/assets/images/local-ai-cloudera-macbook-gemma4.png"
      },{
        "title": "How To: Object Detection with Nvidia Nano and Apache MiNiFi",
        "excerpt":"When MiNiFi C++ 2.26.09 came out with object detection built into the agent, I already had a Jetson Orin Nano on my desk streaming dashcam video to X with a Hailo-8 drawing the boxes. So the question was easy. Can the MiNiFi agent score the same frames on the CPU,...","categories": ["blog"],
        "tags": ["minifi-cpp","object-detection","yolo","edge-ai","efm","kubernetes","jetson","nvidia","cloudera"],
        "url": "/blog/How-To-Object-Detection-with-Nvidia-Nano-and-Apache-MiNiFi/",
        "teaser": "/assets/images/minifi-od-teaser.jpg"
      }]
