---
title: CV
author: Leo Van
date: 2017-12-04
lastmod: 2025-08-23
slug: en/cv
disable_author_date: true
disable_donate: true
disable_comments: true
disable_google_adsense: true
disable_math: true
disable_highlight: true
---

<p><!-- disable capitalize the first letter --></p>

<h2 class="center no-anchor">Fan Yeliang (Leo Van)</h2>

## <i class="icon-mask icon-lucide-crosshair"></i> Research Interest

- I am working on application of **data science** in **security and risk**.
- Also I am saturated with application of **data science** in **agriculture** and **industry**.

## <i class="icon-mask icon-lucide-graduation-cap"></i> Education

- 2012.09 ~ 2015.03, **Hebei University of Technology**, M.S. in Information Management
- 2008.09 ~ 2012.07, **Hebei University of Technology**, B.S. in Business Administration

## <i class="icon-mask icon-lucide-building-2"></i> Work Experiences

### Meituan, Inc.

_2020.08 ~ Present, Risk Governance Expert_

- Led an **8**-member technical team from 0 to 1 to architect and oversee the security intelligence data mart, analysis platform, and model service ecosystem
- Excellent Project Award, Meituan Sunshine Committee (2022, Magi)
- Data Governance DaYu Award, Meituan Data Association (2022, 2023); Data Governance Progress Award, Meituan Data Association (2022)

### JD.com, Inc.

_2015.04 ~ 2020.08, Senior Algorithm Engineer_

- High-Potential (HIPO) Employee, JD Group (2019)
- Honorary Lecturer, JD Digits (JD Finance) (2017, 2018); Bronze-Certified Lecturer, JD Group (2019)
- "Innovation Seed" Award, JD Group Jingya Cup Innovation Competition (2017, All Seeing Eyes, Ranked 20/378)

## <i class="icon-mask icon-lucide-notebook-tabs"></i> Project Experiences

### Rider Risk Governance (Paladin)

_Nov. 2026 ~ Present, Project Leader_

### AI Atomic Capabilities (Omniscience)

_Aug. 2026 ~ Present, Project Leader_

- Built upon the company's AI infrastructure and open-source ecosystems to deliver more accessible, reliable, and efficient AI atomic capability services across security application scenarios, including but not limited to data acquisition, knowledge management, statistical analysis, algorithmic modeling, visualization, and report generation.

### Intelligence Model Service (Daat)

_Aug. 2024 ~ Oct. 2026, Project Leader_

- **Tag & Feature Store**: Designed and built a unified tag and feature store to improve data utilization efficiency and standardize metric definitions. Established comprehensive metadata schemas and computed rich statistical summaries to enhance usability for downstream consumers. Constructed a multi-scenario negative sample repository and ensured tag and feature effectiveness via Maximal Information Coefficient (MIC) and standard quality monitoring metrics. Cumulatively developed **100+** tags and **200+** features; beyond foundational data services, delivered real-time API services powered by platform capabilities to broaden downstream adoption.
- **Model Repository**: Continuously governed existing models by standardizing metadata and improving precision-recall performance and runtime efficiency, while partnering with Business Partners (BPs) to strengthen alignment with frontline operations and explore modeling opportunities across additional risk scenarios. Built **20+** risk models spanning business security (e.g., illicit and gray-market abuse, content safety) and public safety (highly sensitive; details omitted), achieving significant impact in business risk governance and public safety co-governance through offline, near-real-time, and real-time serving modes.
- **Service Center**: Internally encapsulated foundational models into internal SDKs and conducted ongoing service governance to standardize, consolidate, and optimize existing offline and real-time services. Externally exposed real-time API services built on long-accumulated strategy models, offering both **foundational capabilities** (e.g., tampered/Photoshopped image detection) and **composite capabilities** (e.g., automated risk intelligence classification, forged license and certificate recognition), with **8** model services launched in total.

### Automated Documentation Generation (HuoZi)

_Jan. 2023 ~ Oct. 2026, Project Leader_

- **Platform Architecture**: Designed and implemented an automated documentation generation platform built on **[Quarto](https://quarto.org)**, supporting scheduled jobs, ad-hoc runs, and one-click analysis. Integrated task management, template management, style management, and user group management modules to deliver a fully automated, end-to-end solution covering data acquisition, modeling and analysis, document generation, and content distribution. Supported 3 output formats (HTML, PDF, and Word) and both Python and R analytical templates, with built-in SDKs for Spark and NebulaGraph data services to enable flexible template authoring.
- **Template Development**: Built standardized analytical templates, including: **Panoramic Profile Analysis**, characterizing group profiles across demographics, consumption, behavior, and risk dimensions and benchmarking deviations against baseline users; **Location & Trajectory Analysis**, capturing spatial dynamics via location check-ins, crowd clustering, and trajectory migration to surface anomalies; **Relationship Network Analysis**, analyzing complex group relationships over heterogeneous graphs with billions of entities and tens of billions of edges, incorporating algorithmic models for link prediction, risk propagation, gang clustering, and explainable relationship narratives; and **Online Behavior Analysis**, examining browsing and clickstream data to uncover anomalous and similar behavioral patterns. Additionally developed **20+** customized analytical templates leveraging statistical analysis, NLP, and computer vision.

### Intelligence Analysis Platform (Magi)

_Mar. 2021 ~ Jul. 2024, Project Leader_

- **Panoramic Profiling**: Designed and implemented panoramic profiles covering **billion-scale** users, **100-million-scale** merchants, and **billion-scale** devices, encompassing basic, frequently used, risk, and tag information with multi-key lookup support. Adopted a flexible application-layer storage architecture and metadata management to enable **zero-code**, T+1 creation, updates, and deletion of tag attributes directly from the data side.
- **Trajectory Tracking**: Designed and implemented a **billion-scale** user trajectory query system supporting **multi-user, multi-day** queries (including location logs, trajectory visualization, and co-traveler detection), as well as a reverse-lookup system identifying users across **multiple regions, days**, and time windows. Applied density-based clustering at the data layer to compress raw location points while balancing spatial precision and storage efficiency. Combined custom hash indexing with real-time algorithms to achieve **second-level** query latency for hundreds of users over a 30-day window.
- **Relationship Network**: Designed and implemented a heterogeneous graph comprising **21** types of **billion-scale entities** (including users, merchants, and devices) and **56** types of **ten-billion-scale relationships**. Built on NebulaGraph and AntV G6 to support single-node graph exploration up to 4 hops in a single query, alongside entity/edge filtering, custom styling, attribute inspection, layout switching, search, path analysis, community detection, and key-entity identification. Implemented batch relationship analysis up to 4 hops across pairwise, cross-group, and intra-group modes using openCypher with meta-paths, while allowing power users to author custom queries in nGQL and openCypher.
- **Toolbox**: Designed and developed a Python- and Qt-based desktop toolbox offering **20+** utilities covering image analysis, text analysis, and batch task processing. Automated cross-platform builds for Windows and macOS via Briefcase and CI pipelines, significantly improving analysts' day-to-day case investigation efficiency.

### Intelligence Data Mart

_Oct. 2020 ~ Jul. 2024, Project Leader_

- **Data Mart**: Consolidated platform and business foundational data warehouses into a dedicated data mart tailored for security intelligence analytics, building **600+** tables across **10+** subject domains (including users, merchants, orders, and logs) spanning DWD, DWS, DIM, and ADS layers, cumulatively supporting **1,000+** downstream BI analytical tools and **10+** data products.
- **Data Governance**: Governed data services across 4 pillars—standards, quality, resources, and user experience. **Standards**: Established and refined guidelines and processes including the Data Management Specification, Data Mart Specification, and SQL Style Guide. **Quality**: Leveraged platform capabilities to implement critical job monitoring as well as feature and tag drift monitoring. **Resources**: Improved storage and compute efficiency through SQL and Spark performance tuning. **User Experience**: Enriched metadata management and deployed an intelligent QA bot for knowledge retrieval and Q&A, boosting data usability.
- **Unified ID**: Addressed the many-to-many mapping between real-world natural persons and platform identifiers (e.g., phone numbers, user IDs, bank card numbers), which caused false positives and false negatives in cross-ID identity resolution. Designed **20+** resolution strategies combining real-name records and user behavior, achieving over **90%** manually verified accuracy in both **same-person identification** and **distinct-person disambiguation**.

### Intelligent Agriculture

_2019.07 ~ 2020.08, Algorithm & Product Leader_

- **Intelligent Farming and Poultry Solutions**: Spearheaded the business model conceptualization and technical architecture for intelligent farming and poultry solutions. Led the algorithm and product teams to build the underlying data pipelines and algorithmic models, designed SaaS and mobile app prototypes, and delivered the end-to-end solution **from 0 to 1**, progressing from MVP to real-world production deployment.
- **Intelligent Environmental Control**: Designed and implemented intelligent environmental control algorithms and solutions leveraging time series analysis, deep learning, and reinforcement learning. Decoupled the framework into environment and control models to enable cross-environment model reuse for the same crops and livestock. Combined an expert knowledge engine with machine learning to reduce environmental control errors by **50%+** compared with manual operations while maintaining baseline yield, and lowered overall average costs (water, electricity, fertilizer, etc.) by **20%+**. Competed in the 24-hour Hackathon simulation of the 2019 International Autonomous Greenhouse Challenge, ranking **4/21** in AI strategy and **9/21** in virtual tomato net profit.
- **Intelligent Egg Collection**: Designed and developed an intelligent egg collection device and algorithm powered by computer vision and IoT sensors. During caged-poultry egg collection, fused camera and IoT sensor streams to perform egg counting and source-cage identification with **99%+** accuracy. Cage-level attribution enabled precise feed-to-egg ratio analysis to guide hen culling decisions while providing finer-grained data for egg traceability.

### Complex Network & Knowledge Graph

_2018.04 ~ 2019.06, Project Leader_

- **Data Knowledge Engineering & QA System**: Designed ontologies spanning data warehouses, data marts, and data tooling, and built the corresponding knowledge base via knowledge extraction. Developed a data knowledge QA system featuring intent recognition, slot filling, query rewriting, result ranking, and deep semantic question matching to assist data users with querying warehouse and mart assets and answering questions on concepts, workflows, and tools. Served **3,000+** internal users and reduced manual support volume for data inquiries by **50%+**.
- **Automated Sensitive Information Identification**: Built an automated sensitive-data detection model for tables ingested into the data warehouse to support data encryption policies. Constructed a Wide & Deep network combining metadata (e.g., table names, table comments, column names, column comments) and stored column values—feeding engineered traditional features into the Wide component and text features via Char Embedding + CNN into the Deep component—achieving an F1-score of **0.95+** on test data.
- **Large-Scale Heterogeneous Network Embedding**: Implemented heterogeneous network embedding algorithms operating at the scale of **tens of millions of entities** and **hundreds of millions of relationships**. Employed the Alias method for efficient weighted node sampling and generated node embeddings based on business-meaningful meta-paths and other graph algorithms, supplying learned entity representations (e.g., users, products) as features for risk control, marketing, and recommendation systems.
- **User Network & Behavior-Based Recommendation and Marketing**: Constructed a multi-type heterogeneous network of users and items (physical goods, wealth management products, etc.) from historical purchase records and generated node embeddings across entity types. Combined embeddings with traditional user features and online behaviors to build recommendation candidate-generation and marketing audience-targeting models, yielding an average **20%+** performance lift in downstream business models.

### Chinese Address Analytics (All Seeing Eyes)

_2015.04 ~ 2018.04, Project Leader_

- **Address Analytics Algorithm Engine**: Designed and developed foundational Chinese address algorithms and services—including segmentation, classification, completeness scoring, POI recognition, and similarity matching—achieving an average accuracy of **90%+**.
- **Address Profiling System**: Built the address POI profiling metric taxonomy, storage architecture, and serving framework atop the address analytics engine. Internally supported marketing and operations in scenarios such as offline payments, lifting user conversion rates by **30%+** on average; externally integrated with JD Credit and other platforms, delivering exact, fuzzy, and geospatial bounding-box queries as an external FinTech capability.
- **Credit Scoring & Anti-Fraud Models**: Developed credit strategies grounded in address profiles, assisting in screening and extending credit to over **10 million users**. Built anti-fraud models (such as intermediary cash-out detection) leveraging address analytics and profiles, identifying approximately **200,000 CNY/day** in fraudulent cash-out orders.
- **Enterprise Address Profiling System**: Modeled relationships among enterprises, addresses, and users and developed the enterprise address profiling metric system for JD Blue Whale Credit, providing both offline data feeds and real-time query services internally and externally.
- **Rural Finance Service Station Site-Selection Model**: Built an offline site-selection model and decision-support system for rural finance service stations based on the address profiling system and rural finance business domain.

### User Behavior Analytics

_2017.10 ~ 2017.12, Algorithms Engineer_

- Designed and developed an online user behavior representation method and built a hybrid anomaly detection model combining hierarchical clustering and depth-first search. Applied to campus Baitiao intermediary activation and account takeover scenarios, increasing the number of detected anomalous users by **3+ times** compared with traditional Bag of Words and N-gram representations while maintaining **80%+** precision.

### Chattel Financing

_2015.04 ~ 2015.10, Algorithms Engineer_

- Designed and developed a product life-cycle identification model combining the Bass diffusion model, optimized time-series similarity measures, and clustering algorithms, achieving **95%+** accuracy in identifying excess/end-of-life inventory to support lenders' collateral admission decisions and pledge-rate setting.
- Designed and developed a cross-source product information fusion model achieving **90%+** identical-product matching accuracy, paired with an Elasticsearch-based fuzzy search service to provide accurate pricing and related reference data for goods-pledged financing.

## <i class="icon-mask icon-lucide-settings"></i> Skills

### Programing Languages

<i class="icon icon-python"></i> Python, <i class="icon icon-r"></i> R, <i class="icon icon-javascript"></i> JavaScript, <i class="icon icon-typescript"></i> TypeScript, <i class="icon icon-sql"></i> SQL

### Core Tech Stack

Data Warehousing & Governance, Risk Control Algorithms & Model Engineering, Graph Computing, AI & Agents

### Foreign Languages

English (CET-6: 518), fluent in reading technical literature, authoring technical documentation, and spoken communication.

## <i class="icon-mask icon-lucide-award"></i> Research Achievements

### Papers

1. Zhou, F., Yin, H., Zhan, L., Li, H., **Fan, Y.**, & Jiang, L. (2018). A Novel Ensemble Strategy Combining Gradient Boosted Decision Trees and Factorization Machine Based Neural Network for Clicks Prediction. In _2018 International Conference on Big Data and Artificial Intelligence (BDAI)_ (pp. 29-33). IEEE.
2. Li, J., **Fan, Y.\***, Xu, Y., & Feng, H. (2013). An Improved Forecasting Algorithm for Spare Parts of Short Life Cycle Products Based on EMD-SVM. In _Information Science and Cloud Computing Companion (ISCC-C), 2013 International Conference on_ (pp. 722-727). IEEE.
3. **Fan, Y.**, Li, J., & Chu, C. (2014). [IEAF: A Hybrid Method for Forecasting Short Life Cycle Spare Parts](https://cdn.leovan.me/publication/2014_IEAF_A_Hybrid_Method_for_Forecasting_Short_Life_Cycle_Spare_Parts.pdf). _Unpublished_.

### Patents

1. A kind of Chinese address segmenting method and system ([CN 105159949](https://patents.google.com/patent/CN105159949B/en), 2015)
2. Product inventory predicting method and product inventory predicting device ([CN 106056239](https://patents.google.com/patent/CN106056239B/en), 2016)
3. Data warehouse information processing method, device, system, medium ([CN 109388637](https://patents.google.com/patent/CN109388637B/en), 2018)
4. A kind of data processing method, device, equipment and medium ([CN 110309235](https://patents.google.com/patent/CN110309235B/en), 2019)
5. Method and apparatus for generating information ([CN 110309235](https://patents.google.com/patent/CN112395490B/en), 2019)

### Open Source

- **Website**: [https://leovan.tech](https://leovan.tech)
- **GitHub**: [https://github.com/leovan](https://github.com/leovan) ![](https://img.shields.io/github/followers/leovan?style=social&label=Follow)

#### Tutorials

1. [Data Science Introduction With R](https://ds-r.leovan.tech): a getting started tutorial of data science based on R (in Chinese). ![](https://img.shields.io/github/stars/leovan/data-science-introduction-with-r.svg?style=social&label=Stars)
2. [Data Science Introduction With Python](https://ds-python.leovan.tech): a getting started tutorial of data science based on Python (in Chinese). ![](https://img.shields.io/github/stars/leovan/data-science-introduction-with-python.svg?style=social&label=Stars)
3. [Cytoscape Manual](https://cytoscape.leovan.tech): Cytoscape manual (Chinese Version). ![](https://img.shields.io/github/stars/leovan/cytoscape-manual.svg?style=social&label=Stars)

#### Projects

1. [Sci-Hub EVA](https://github.com/leovan/SciHubEVA): Sci-Hub EVA is a cross-platform Sci-Hub GUI application. ![](https://img.shields.io/github/stars/leovan/SciHubEVA.svg?style=social&label=Stars)
2. [XGMML](https://github.com/leovan/xgmml): XGMML is a Python library for parsing and generating XGMML files. ![](https://img.shields.io/github/stars/leovan/xgmml.svg?style=social&label=Stars)
3. [Duckling Chinese](https://github.com/leovan/duckling-chinese)：Duckling Chinese is Python wrapper of [duckling-fork-chinese](https://github.com/XiaoMi/MiNLP/tree/main/duckling-fork-chinese) based on Jpype1, which provides parsing service in Chinese of time, data, numeral, etc. ![](https://img.shields.io/github/stars/leovan/duckling-chinese.svg?style=social&label=Stars)
4. [Hive Functions](https://hive-functions.leovan.tech): useful custom Hive functions. ![](https://img.shields.io/github/stars/leovan/hive-functions.svg?style=social&label=Stars)
5. [Quarto Pseudocode Extension](https://github.com/leovan/quarto-pseudocode): A Quarto extension to render pseudocode for `html` and `pdf` document. ![](https://img.shields.io/github/stars/leovan/quarto-pseudocode.svg?style=social&label=Stars)
6. [Quarto Watermark Extension](https://github.com/leovan/quarto-watermark): A Quarto extension to add watermark for `html` and `pdf` document. ![](https://img.shields.io/github/stars/leovan/quarto-watermark.svg?style=social&label=Stars)
7. [Quarto Style Text Extension](https://github.com/leovan/quarto-style-text): A Quarto extension to render style text for `html` and `pdf` document. ![](https://img.shields.io/github/stars/leovan/quarto-style-text.svg?style=social&label=Stars)

<p style="text-align: right;">Updated on: 2026-12-13</p>
