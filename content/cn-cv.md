---
title: 简历
author: 范叶亮
date: 2017-12-04
lastmod: 2025-08-23
slug: cn/cv
disable_author_date: true
disable_donate: true
disable_comments: true
disable_google_adsense: true
disable_math: true
disable_highlight: true
---

<h2 class="center no-anchor">范叶亮</h2>

## <i class="icon-mask icon-lucide-crosshair"></i> 研究兴趣

- 现从事**数据科学**在**安全风险**领域的**技术应用**和**产品设计**。
- 对**数据科学**在**农业**和**工业**领域的应用充满兴趣。

## <i class="icon-mask icon-lucide-graduation-cap"></i> 教育背景

- 2012.09 ~ 2015.03 **河北工业大学** 信息管理 硕士
- 2008.09 ~ 2012.07 **河北工业大学** 工商管理 学士

## <i class="icon-mask icon-lucide-building-2"></i> 工作经历

### 美团

_2020.08 ~ 至今，风险治理专家_

- 曾带领 **8** 人技术团队从 0 到 1 统筹安全情报数据集市、分析平台及模型服务体系建设
- 美团阳光委员会优秀项目奖（2022，三贤）
- 美团数据公会数据治理大禹奖（2022、2023）；美团数据公会数据治理进步奖（2022）

### 京东

_2015.04 ~ 2020.08，高级算法工程师_

- 京东集团 HIPO 高潜力员工（2019）
- 京东数字科技（京东金融）荣誉讲师（2017、2018）；京东集团铜牌认证讲师（2019）
- 京东集团京芽杯创新大赛“创新种子奖”（2017，全视之眼，排名 20/378）

## <i class="icon-mask icon-lucide-notebook-tabs"></i> 项目经历

### 骑手风险治理（圣骑士）

_2026.11 ~ 至今，项目负责人_

### AI 原子能力（全知）

_2026.08 ~ 至今，项目负责人_

- 在公司 AI 基建和外部开源项目基础上为安全各应用场景提供更加便捷、稳定、高效的 AI 原子能力服务，包括但不限于数据获取、知识管理、统计分析、算法建模、可视化、报告生成等能力。

### 情报模型服务（大案牍术）

_2024.08 ~ 2026.10，项目负责人_

- **标签库 & 特征库**：为提高数据使用效率和统一数据口径，设计并构建了统一的标签库和特征库。通过制定完善的标签和特征元数据，计算丰富的标签和特征统计信息，提升下游用户使用的便捷性。构建多场景的负样本库，通过计算标签和特征的最大信息系数和其他常规质量监控指标来确保标签和特征有效性。累计开发 **100+** 标签和 **200+** 特征，除提供基础数据服务外，基于平台能力提供实时接口服务，拓宽标签和特征的下游应用。
- **模型库**：持续开展现有模型的治理，包括：规范元数据、提升准召率和运行效率，同时联合业务 BP 加强同一线业务的沟通，探索更多风险场景模型的建设。在业务安全（黑灰产、内容安全等）和公共安全（高敏不宜展示）等多个安全场景构建风险模型 **20+** 个，通过离线、准实时、实时等多种服务方式在业务风险治理与公共安全共治方面取得显著成效。
- **服务中心**：对内针对基础模型封装内部 SDK，持续开展服务治理，对现有离线与实时服务进行规范、整合与提效；对外基于长期积累的策略模型提供包含**基础能力**（例如：图片 PS 识别）和**复合能力**（例如：风险情报自动分类、虚假证照识别等）的实时接口服务，累计完成 **8** 个模型服务上线。

### 自动化文档生成（活字）

_2023.01 ~ 2026.10，项目负责人_

- **平台建设**：以 **[Quarto](https://quarto.org)** 工具为基础，设计和实现了一个自动化文档生成平台。平台提供定时任务、单次任务、一键分析等多种文档生成方式。通过任务管理、模板管理、样式管理、用户组管理等多个组件提供覆盖数据获取、建模分析、文档生成与内容分发的全自动一站式解决方案。平台支持 HTML、PDF 和 Word 共 3 种文档格式，模板支持 Python 和 R 分析语言，并提供 Spark 和 Nebula 图数据等基础服务 SDK，实现了灵活的分析模板构建。
- **模板建设**：开发完成通用分析模板，包括：**全景画像分析**，从人口、消费、行为、风险等多角度刻画群体全景画像并通过比对常规用户分析差异；**定位轨迹分析**，从定位打点、群体聚集、轨迹迁移等多角度刻画群体位置变化并从中挖掘异常；**关系网络分析**，基于十亿级别实体和百亿级别关系的异构网络数据实现群体复杂关系分析，结合算法模型实现链路预测、风险传播、团伙聚集、可解释性关系说明等功能；**在线行为分析**，基于在线浏览和点击数据，分析用户在线行为模式，挖掘可能存在的异常行为和相似行为。同时基于统计分析、自然语言处理和计算机视觉等技术开发完成定制化分析模板 **20+** 个。

### 情报分析平台（三贤）

_2021.03 ~ 2024.07，项目负责人_

- **全景画像（洞见）**：设计和实现了**十亿**级别用户、**一亿**级别商户、**十亿**级别设备的全景画像，包括基础信息、常用信息、风险信息和标签信息，支持多类型主键查询。采用灵活的应用层数据存储方案和元数据管理，实现从数据侧**零代码**对标签信息进行增删改等 T+1 控制。
- **轨迹追踪（舆图）**：设计和实现了**十亿**级别用户支持**多人多日**的轨迹查询系统（涵盖定位明细、轨迹可视化与同行识别），以及支持**多区块多日**不同时段的轨迹反查用户系统。数据层通过基于密度的聚类算法减少明细数据量，实现数据精准度和数据存储效率之间的有效平衡。通过构建不同的哈希索引，配合实时算法实现百人 30 天时间窗口内**秒级**结果返回。
- **关系网络（脉络）**：设计和实现了包含用户、商户、设备在内的共 **21** 种**十亿级别实体**和 **56** 种**百亿级别关系**的异构网络。基于 Nebula 图数据库和 AntV G6 前端框架实现单点一次性最大 4 步的图探索，以及实体关系过滤、自定义样式、属性展示、布局切换、内容搜索、路径分析、团伙分析、核心实体识别等功能。基于 openCypher 结合元路径实现了成对、交叉、内部共 3 种不同模式的最大 4 步批量关系分析。系统允许高级用户通过 nGQL 和 openCypher 语言自定义分析查询。
- **工具箱（粒子刀）**：设计和实现了基于 Python 和 Qt 的包含图像分析、文本分析、任务批处理等 **20+** 功能在内的工具箱。基于 Briefcase 和持续集成实现 Windows 和 macOS 双平台客户端的自动构建，显著提升用户日常案事件分析研判效率。

### 情报数据集市

_2020.10 ~ 2024.07，项目负责人_

- **数据集市**：基于平台和业务的基础数据仓库整合构建更加适配安全情报分析的数据集市，完成 DWD、DWS、DIM 和 ADS 层包含用户、商户、订单、日志等共计 **10+** 主题 **600+** 张数据表建设，累计支持下游 **1000+** BI 分析工具和 **10+** 数据产品。
- **数据治理**：从规范域、质量域、资源域、体验域共 4 个维度对数据服务进行治理。**规范域**：制定并完善了《数据管理规范》《数据集市规范》《SQL 样式指南》等规范和流程。**质量域**：基于平台基础能力，开展重点作业监控、特征和标签变异监控等数据质量监控。**资源域**：通过开展 SQL 性能优化和 Spark 性能优化提升存储和计算资源使用效率。**体验域**：丰富完善元数据管理，通过智能问答机器人提供知识检索和问答服务，提高数据使用效率。
- **统一 ID**：现实世界中的自然人同各平台 ID（例如：手机号、用户 ID、银行卡号等）之间存在多对多关系，导致在不同平台 ID 是否为相同自然人识别过程中存在误判和漏判等问题。基于实名信息和用户行为设计构建 **20+** 种策略，**相同自然人识别**和**不同自然人修正**人工验证准确率超 **90%**。

### 智慧农业

_2019.07 ~ 2020.08，算法 & 产品负责人_

- **智能种植和智能禽类解决方案**：主导构思和设计了智能种植和智能禽类商业模式和技术解决方案。带领算法和产品团队设计和实现了整个解决方案中的相关数据和算法模型，完成 SaaS 和 APP 原型设计，**从 0 到 1** 地实现了整体解决方案从 MVP 到真实生产环境的落地。
- **智能环控**：设计和实现了基于时间序列分析、深度学习和强化学习的智能环控算法和解决方案。将智能环控算法拆解为环境模型和控制模型两部分，实现了同一作物和家畜在不同环境下种养殖模型的复用。通过专家知识引擎和机器学习算法实现了在保持现有产量不变的前提下各项环境指标控制误差相比于人工降低了 **50%+**，整体平均成本（水、电、肥等）降低 **20%+**。参加 2019 年国际智慧温室种植挑战赛，在 24 小时 Hackathon 模拟挑战赛中，获得人工智能策略方法 **4/21** 名，虚拟西红柿种植净利润 **9/21** 名。
- **智能集蛋**：设计和实现了一套基于计算机视觉和 IoT 传感器的智能集蛋装置和算法。在笼养模式集蛋过程中，利用摄像头和 IoT 传感器采集的数据实现了鸡蛋计数和隶属笼体的识别，准确率 **99%+**。通过鸡蛋隶属笼体识别可以精准分析不同笼体内的料蛋比，为淘汰鸡提供强有力的数据支持，同时也为蛋品的溯源提供了更细粒度的数据。

### 复杂网络和知识图谱

_2018.04 ~ 2019.06，项目负责人_

- **数据知识工程和知识问答系统**：设计和构建数据仓库、数据集市和数据工具领域的知识本体，并据此进行知识抽取和知识库构建。设计和实现了数据知识问答系统，包括：用户问题意图识别、槽填充、查询改写、结果排序以及基于深度语义模型的问题匹配。问答系统主要用于辅助数据使用者对于仓库和集市数据的查询使用，以及相关概念、流程、工具等方面问题的解答。系统服务内部 **3000+** 用户，数据相关问题咨询人工解答量降低 **50%+**。
- **自动化敏感信息识别**：用于数据仓库在数据接入过程中的表的敏感信息识别，进一步辅助数据加密策略实施。根据数据的元信息（例如：表名、表注释、字段名、字段注释等）和值信息（即字段存储的数据值），利用 Wide & Deep 网络构建识别模型。提取传统特征构建 Wide 网络，针对文本特征，利用 Char Embedding + CNN 构建 Deep 网络，模型测试数据的 F1-Score 为 **0.95+**。
- **大规模异构网络嵌入**：实现针对**千万级别实体**和**亿级别关系**的异构网络嵌入算法。通过 Alias 方法进行高效的加权节点采样，实现了基于具有丰富业务含义元路径（Meta-Path）和其他算法的网络节点嵌入。利用异构网络节点嵌入结果作为节点特征（例如：用户、商品等）为风控、营销和推荐等业务模型和系统提供服务。
- **基于用户网络和用户行为的推荐和营销**：通过用户的历史购买记录构建包含用户、商品（实物、理财等）等多类型节点和边的异构网络，并利用异构网络嵌入算法构建不同类型节点的向量表示。结合用户传统特征和用户在线行为，构建推荐候选结果生成和营销人群生成模型，结合最终业务模型，平均辅助提升效果 **20%+**。

### 中文地址分析 (全视之眼)

_2015.04 ~ 2018.04，项目负责人_

- **地址分析算法引擎**：设计和开发中文地址分词、分类、完整度、POI 识别、相似度等基础算法和服务，算法平均准确率 **90%+**。
- **地址画像系统**：依托地址分析算法引擎，设计地址 POI 画像相关指标体系、存储和服务框架。对内，服务于线下支付等场景下的营销和运营，平均提升用户转化率 **30%+**；对外，接入京东征信等多个平台，提供精确查询、模糊查询和经纬度范围查询等多种查询方式，实现金融科技的对外输出。
- **授信和反欺诈模型**：依据地址画像构建授信策略，辅助筛选和授信用户超过 **1000 万人**。依托地址分析算法和地址画像，构建中介套现识别等反欺诈模型，识别套现订单金额约 **20 万元/日**。
- **企业地址画像系统**：构建企业、地址和用户关系，设计和开发企业地址画像相关指标体系，服务于京东蓝鲸征信，对内外部提供离线数据和实时查询服务。
- **农村金融小站选址模型**：基于地址画像系统，结合农村金融业务构建线下小站选址模型与决策系统。

### 用户行为分析

_2017.10 ~ 2017.12，算法设计和开发_

- 设计开发用户在线行为表示方法，基于层次聚类和深度搜索，构建了一个用于识别用户异常行为的混合模型。在校园白条中介激活和账号盗用问题上，相比传统的 Bag of Words 和 N-gram 等表示方法，在保证准确率 **80%+** 的前提下，提高异常用户识别数量 **3+ 倍**。

### 动产融资

_2015.04 ~ 2015.10，算法设计和开发_

- 设计开发一种基于 Bass 扩散模型、优化的时间序列相似度和聚类算法的产品生命周期识别模型，尾货识别准确率 **95%+**，辅助贷款方商品质押准入决策和质押率的制定。
- 设计开发不同数据源的商品信息融合模型，相同商品识别准确率 **90%+**，配合 Elasticsearch 开发商品模糊匹配查询服务，为商品质押业务提供精准的价格等相关信息。

## <i class="icon-mask icon-lucide-settings"></i> 专业技能

### 开发语言

<i class="icon icon-python"></i> Python、<i class="icon icon-r"></i> R、<i class="icon icon-javascript"></i> JavaScript、<i class="icon icon-typescript"></i> TypeScript、<i class="icon icon-sql"></i> SQL

### 核心技术栈

数据仓库与治理、风控算法与模型工程化、图计算、AI 与智能体

### 外语能力

- 英语: CET6 518，能说，会写，看菜单略费劲...

## <i class="icon-mask icon-lucide-award"></i> 研究成果

### 论文

1. Zhou, F., Yin, H., Zhan, L., Li, H., **Fan, Y.**, & Jiang, L. (2018). A Novel Ensemble Strategy Combining Gradient Boosted Decision Trees and Factorization Machine Based Neural Network for Clicks Prediction. In _2018 International Conference on Big Data and Artificial Intelligence (BDAI)_ (pp. 29-33). IEEE.
2. Li, J., **Fan, Y.\***, Xu, Y., & Feng, H. (2013). An Improved Forecasting Algorithm for Spare Parts of Short Life Cycle Products Based on EMD-SVM. In _Information Science and Cloud Computing Companion (ISCC-C), 2013 International Conference on_ (pp. 722-727). IEEE.
3. **Fan, Y.**, Li, J., & Chu, C. (2014). [IEAF: A Hybrid Method for Forecasting Short Life Cycle Spare Parts](https://cdn.leovan.me/publication/2014_IEAF_A_Hybrid_Method_for_Forecasting_Short_Life_Cycle_Spare_Parts.pdf). _Unpublished_.

### 专利

1. 一种中文地址分词方法及系统 (发明，[CN 105159949](http://epub.cnipa.gov.cn/patent/CN105159949B)，**授权**，第一发明人，2015)
2. 一种产品库存预测方法及装置 (发明，[CN 106056239](http://epub.cnipa.gov.cn/patent/CN106056239B)，**授权**，第一发明人，2016)
3. 数据仓库信息处理方法、装置、系统、介质 (发明，[CN 109388637](http://epub.cnipa.gov.cn/patent/CN109388637B)，**授权**，第一发明人，2018)
4. 一种数据处理方法、装置、设备及介质 (发明，[CN 110309235](http://epub.cnipa.gov.cn/patent/CN110309235B)，**授权**，第一发明人，2019)
6. 用于生成信息的方法和装置 (发明，[CN 110309235](http://epub.cnipa.gov.cn/patent/CN112395490B)，**授权**，第一发明人，2019)

### 开源

- **主页**：[https://leovan.tech](https://leovan.tech)
- **GitHub**：[https://github.com/leovan](https://github.com/leovan) ![](https://img.shields.io/github/followers/leovan?style=social&label=Follow)

#### 教程

1. [R 语言数据科学导论](https://ds-r.leovan.tech)：一份以 R 语言为基础的数据科学入门教程。![](https://img.shields.io/github/stars/leovan/data-science-introduction-with-r)
2. [Python 数据科学导论](https://ds-python.leovan.tech)：一份以 Python 为基础的数据科学入门教程。![](https://img.shields.io/github/stars/leovan/data-science-introduction-with-python.svg?style=social&label=Stars)
3. [Cytoscape 中文用户手册](https://cytoscape.leovan.tech)：Cytoscape 中文用户手册。![](https://img.shields.io/github/stars/leovan/cytoscape-manual.svg?style=social&label=Stars)

#### 项目

1. [Sci-Hub EVA](https://github.com/leovan/SciHubEVA)：Sci-Hub EVA 是一个跨平台的 Sci-Hub 界面化应用。![](https://img.shields.io/github/stars/leovan/SciHubEVA.svg?style=social&label=Stars)
2. [XGMML](https://github.com/leovan/xgmml)：XGMML 是一个用于解析和生成 XGMML 文件的 Python 库。![](https://img.shields.io/github/stars/leovan/xgmml.svg?style=social&label=Stars)
3. [中文 Duckling](https://github.com/leovan/duckling-chinese)：中文 Duckling 是基于 Jpype1 的 [duckling-fork-chinese](https://github.com/XiaoMi/MiNLP/tree/main/duckling-fork-chinese) 的 Python 封装版本，提供例如时间、日期、数字等中文解析服务。![](https://img.shields.io/github/stars/leovan/duckling-chinese.svg?style=social&label=Stars)
4. [Hive 函数](https://hive-functions.leovan.tech)：实用自定义 Hive 函数集。![](https://img.shields.io/github/stars/leovan/hive-functions.svg?style=social&label=Stars)
5. [Quarto 伪代码扩展](https://github.com/leovan/quarto-pseudocode)：一个用于在 `html` 和 `pdf` 文档中渲染伪代码的 Quarto 扩展。![](https://img.shields.io/github/stars/leovan/quarto-pseudocode.svg?style=social&label=Stars)
6. [Quarto 水印扩展](https://github.com/leovan/quarto-watermark)：一个用于在 `html` 和 `pdf` 文档中添加水印的 Quarto 扩展。![](https://img.shields.io/github/stars/leovan/quarto-watermark.svg?style=social&label=Stars)
7. [Quarto 样式文本扩展](https://github.com/leovan/quarto-style-text)：一个用于在 `html` 和 `pdf` 文档中渲染样式文本的 Quarto 扩展。![](https://img.shields.io/github/stars/leovan/quarto-style-text.svg?style=social&label=Stars)

<p style="text-align: right;">更新于：2026-12-13</p>
