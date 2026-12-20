---
title: 指标异动归因分析
subTitle: Part 2 - 基础方法篇
date: 2026-12-06
slug: metric-anomaly-root-cause-analysis-part-2-basic-method
categories:
  - 数据
tags:
  - 指标
  - 异动
  - 异动分析
  - 归因分析
  - Root Cause Analysis
  - RCA
  - 根本原因分析
  - Delta 法
  - LMDI 法
  - 链式拆解法
  - 组间组内拆解法
  - KOB 分解
  - Kitagawa–Oaxaca–Blinder Decomposition
---

本篇将围绕加法、乘法、漏斗、比率四类典型指标结构介绍基础分析方法。

## Delta 法

Delta 法的核心思想是通过指标分解模型，将整体指标拆解为多个因子的贡献。则指标变动可以定义为：

`$$
\begin{equation}
\begin{split}
\Delta Y &= Y^1 - Y^0 \\
&= \sum_{i=1}^{n} \alpha_i X_i^1 - \sum_{i=1}^{n} \alpha_i X_i^0 \\
&= \sum_{i=1}^{n} \alpha_i \left(X_i^1 - X_i^0\right) \\
&= \sum_{i=1}^{n} \alpha_i \Delta X_i
\end{split}
\end{equation}
$$`

{{< admonition type="example" title="用户增长分析" >}}
本期新增用户数 120 万，较基期 100 万的用户增长 20 万。用户增长来自广告投放、社交裂变、自然流量共 3 个渠道，经过计算各渠道贡献程度如下：

| 因子 \\ 指标 | 基期 | 本期 | 贡献度 | 绝对贡献 | 相对贡献 |
| :----------- | :--- | :--- | :----- | :------- | :------- |
| 广告投放 | 50 | 60 | 50\% | 10 | 10\% |
| 社交裂变 | 30 | 20 | -50\% | -10 | -10\% |
| 自然流量 | 20 | 40 | 100\% | 20 | 20\% |
| 合计 | 100 | 120 | 100\% | 20 | 20\% |

以社交裂变为例，贡献度：

`$$
C_i = \dfrac{\Delta X_i}{\Delta Y} \times 100\% = \dfrac{20 - 30}{120 - 100} \times 100\% = -50\%
$$`

相对贡献：

`$$
R_i = \dfrac{\Delta X_i}{Y^0} \times 100\% = \dfrac{20 - 30}{100} \times 100\% = -10\%
$$`

因此可以得出结论，自然流量是用户增长的最大贡献渠道，社交裂变贡献度为负，拖累了用户的增长。
{{< /admonition >}}

## LMDI 法

LMDI（Logarithmic Mean Divisia Index，对数平均迪氏指数）法是一种指数分解分析方法，通过对数变换的方式，将原本的乘法关系转换为加法关系，从而可以计算各个影响因素的贡献度。假设指标 $Y$ 是由多个因子相乘得到：

`$$
Y = X_1 \times X_2 \times \cdots \times X_n
$$`

对两侧取对数后有：

`$$
\Delta \ln Y = \Delta \ln X_1 + \Delta \ln X_2 + \cdots + \Delta \ln X_n
$$`

则每个因子 $X_i$ 对于指标 $Y$ 变化的贡献度为：

`$$
C_i = \dfrac{\Delta \ln X_i}{\Delta \ln Y} \times 100\% = \dfrac{\ln X_i^1 - \ln X_i^0}{\ln Y^1 - \ln Y^0} \times 100\%
$$`

绝对贡献为：

`$$
V_i = L \left(Y^1, Y^0\right) \cdot \Delta \ln X_i = \dfrac{Y^1 - Y^0}{\ln Y^1 - \ln Y^0} \cdot \left(\ln X_i^1 - \ln X_i^0\right)
$$`

当整体波动 $\Delta Y \approx 0$ 时，贡献度 $C_i$ 会因分母趋近于 0 而失真，但绝对贡献 $V_i$ 仍然稳定可用。

{{< admonition type="example" title="GMV 变化分析" >}}
针对电商平台的 GMV，我们拆解成流量（UV）、转化率（CVR）和客单价（AOV）三者的乘积，经过计算各项贡献程度如下：

| 因子 \\ 指标 | 基期 | 本期 | 环比 | 对数变化 | 贡献度 |
| :----------- | :--- | :--- | :--- | :----- | :----- |
| UV | 100 | 90 | -10\% | -0.1054 | -35.11\% |
| CVR | 5\% | 6\% | 20\% | 0.1823 | 60.75\% |
| AOV | 200 | 250 | 25\% | 0.2231 | 74.36\% |
| GMV | 1000 | 1350 | 35\% | 0.3001 | 100\% |

以 AOV 为例，贡献度：

`$$
\begin{equation}
\begin{split}
C_{AOV} &= \dfrac{\Delta \ln AOV}{\Delta \ln GMV} \times 100\% \\
&= \dfrac{\ln \left(250\right) - \ln \left(200\right)}{\ln \left(1350\right) - \ln \left(1000\right)} \times 100\% \\
&= \dfrac{\ln \left(1.25\right)}{\ln \left(1.35\right)} \times 100\% \\
&= 74.36\%
\end{split}
\end{equation}
$$`

因此可以得出结论，GMV 的增长主要来自客单价的增长。
{{< /admonition >}}

LMDI 法存在如下优劣势：

- **优势**：通过对数将乘法指标分解为加法指标后，因子的贡献度可以 100\% 分解无残差。
- **劣势**：由于对数函数性质无法处理零值和负数，对较小数值的因子敏感。LMDI 法建立在指标独立的基础上，但实际指标之间存在交互效应，因此可能导致低估或高估某些因子的影响。

## 链式拆解法

链式拆解法是指将一个指标按照过程或路径逐级拆分的方法，也称为漏斗转化拆解法，其本质上是乘法归因的一种特殊形式，适用于多阶段转化指标，逐级拆解各阶段贡献。令指标 $Z = \dfrac{X}{Y}$，可以拆解为如下形式：

`$$
Z = \dfrac{X}{Y} = \dfrac{X}{W_1} \times \dfrac{W_1}{W_2} \times \dfrac{W_2}{W_3} \times \cdots \times \dfrac{W_n}{Y}
$$`

指标整体的变化体现为每个环节变化的乘积结果，从而分析各个环节的影响。在互联网业务中，常见的场景如用户转化分析，从访问、浏览、加购、下单、支付等环节，可以帮助运营识别用户转化过程中在各个环节的瓶颈和问题。

{{< admonition type="example" title="用户转化分析" >}}
某电商平台的不同阶段的用户数如下：

| 阶段 \\ 用户数 | 基期 | 本期 |
| :------------- | :--- | :--- |
| 访问 | 100000 | 105000 |
| 浏览 | 80000 | 82000 |
| 加购 | 20000 | 21000 |
| 下单 | 10000 | 10200 |
| 支付 | 8000 | 8100 |

经过计算各阶段转化率和贡献度如下：

| 阶段 \\ 指标 | 基期转化率 | 本期转化率 | 贡献度 |
| :----------- | :--------- | :--------- | :----- |
| 访问 → 浏览 | 80\% | 78.10\% | 66.26\% |
| 浏览 → 加购 | 25\% | 25.61\% | -66.26\% |
| 加购 → 下单 | 50\% | 48.57\% | 79.71\% |
| 下单 → 支付 | 80\% | 79.41\% | 20.29\% |
| 合计 | 8\% | 7.71\% | 100\% |

以“访问 → 浏览”为例，贡献度：

`$$
C = \dfrac{\ln \left(\dfrac{82000}{105000}\right) - \ln \left(\dfrac{80000}{100000}\right)}{\ln \left(\dfrac{8100}{105000}\right) - \ln \left(\dfrac{8000}{100000}\right)} \times 100\% = 66.26\%
$$`

因此可以得出结论，0.29 pp 的转化率降低主要是由于“加购 → 下单”和“访问 → 浏览”两处转化率降低导致。
{{< /admonition >}}

## 组间组内拆解法

组间组内拆解法（Between-Within Decomposition，BWD）是一种针对比率型指标的归因方法，它将总体指标变化拆解为子群体指标变化和子群体占比变化两部分。考虑一个指标 $Y$ 是一个比率型指标：

`$$
Y \left(G\right) = \dfrac{P \left(G\right)}{Q \left(G\right)} = \dfrac{\sum_{i=1}^{n} P \left(G_i\right)}{\sum_{i=1}^{n} Q \left(G_i\right)}
$$`

其中，$G_i$ 表示群体 $G$ 中的第 $i$ 个子群体，$P \left(G_i\right)$ 表示第 $i$ 个群体的指标，$Q \left(G_i\right)$ 表示第 $i$ 个群体的数量。则有：

`$$
\Delta Y = Y^1 - Y^0 = \dfrac{P \left(G^1\right)}{Q \left(G^1\right)} - \dfrac{P \left(G^0\right)}{Q \left(G^0\right)} = \dfrac{\sum_{i=1}^{n} P \left(G_i^1\right)}{\sum_{i=1}^{n} Q \left(G_i^1\right)} - \dfrac{\sum_{i=1}^{n} P \left(G_i^0\right)}{\sum_{i=1}^{n} Q \left(G_i^0\right)}
$$`

其中，$G_i^0$ 和 $G_i^1$ 分别表示基期和当期第 $i$ 个子群体。为了将 $\Delta Y$ 拆解到子群体的指标变化和子群体占比变化上，定义 $Y \left(G_i\right) = \dfrac{P \left(G_i\right)}{Q \left(G_i\right)}$ 表示子群体的相对指标，$R \left(G_i\right) = \dfrac{Q \left(G_i\right)}{Q \left(G\right)}$ 表示子群体占全部的数量占比。则 $\Delta Y$ 可以改写为：

`$$
\begin{equation}
\begin{split}
\Delta Y &= \dfrac{\sum_{i=1}^{n} P \left(G_i^1\right)}{\sum_{i=1}^{n} Q \left(G_i^1\right)} - \dfrac{\sum_{i=1}^{n} P \left(G_i^0\right)}{\sum_{i=1}^{n} Q \left(G_i^0\right)} \\
&= \dfrac{\sum_{i=1}^{n} \dfrac{P \left(G_i^1\right)}{Q \left(G_i^1\right)} \cdot Q \left(G_i^1\right)}{\sum_{i=1}^{n} Q \left(G_i^1\right)} - \dfrac{\sum_{i=1}^{n} \dfrac{P \left(G_i^0\right)}{Q \left(G_i^0\right)} \cdot Q \left(G_i^0\right)}{\sum_{i=1}^{n} Q \left(G_i^0\right)} \\
&= \sum_{i=1}^{n} \dfrac{P \left(G_i^1\right)}{Q \left(G_i^1\right)} \cdot \dfrac{Q \left(G_i^1\right)}{\sum_{i=1}^{n} Q \left(G_i^1\right)} - \sum_{i=1}^{n} \dfrac{P \left(G_i^0\right)}{Q \left(G_i^0\right)} \cdot \dfrac{Q \left(G_i^0\right)}{\sum_{i=1}^{n} Q \left(G_i^0\right)} \\
&= \sum_{i=1}^{n} Y \left(G_i^1\right) \cdot R \left(G_i^1\right) - \sum_{i=1}^{n} Y \left(G_i^0\right) \cdot R \left(G_i^0\right)
\end{split}
\end{equation}
$$`

将 $\Delta Y$ 严格按照基期展开有：

`$$
\Delta Y = \underbrace{\sum_{i=1}^{n} \left(Y_i^1 - Y_i^0\right) R_i^0}_{\text{组内}} + \underbrace{\sum_{i=1}^{n} \left(Y_i^0 - Y^0\right) \left(R_i^1 - R_i^0\right)}_{\text{组间}} + \underbrace{\sum_{i=1}^{n} \left(Y_i^1 - Y_i^0\right) \left(R_i^1 - R_i^0\right)}_{\text{交互效应}}
$$`

将交互效应合并到组内或组间可以得到 $\Delta Y$ 的两种拆解方法，归于组内：

`$$
\begin{equation}
\begin{split}
组内 &= \sum_{i=1}^{n} \left(Y \left(G_i^1\right) - Y \left(G_i^0\right)\right) \cdot R \left(G_i^1\right) \\
组间 &= \sum_{i=1}^{n} \left(Y \left(G_i^0\right) - Y \left(G^0\right)\right) \cdot \left(R \left(G_i^1\right) - R \left(G_i^0\right)\right)
\end{split}
\end{equation}
$$`

归于组间：

`$$
\begin{equation}
\begin{split}
组内 &= \sum_{i=1}^{n} \left(Y \left(G_i^1\right) - Y \left(G_i^0\right)\right) \cdot R \left(G_i^0\right) \\
组间 &= \sum_{i=1}^{n} \left(Y \left(G_i^1\right) - Y \left(G^0\right)\right) \cdot \left(R \left(G_i^1\right) - R \left(G_i^0\right)\right)
\end{split}
\end{equation}
$$`

归于组内时业务解释上更友好：

1. **组间项没有跨期相减**：$Y \left(G_i^0\right) - Y \left(G^0\right)$ 同属基期，衡量一个群体原本高于还是低于大盘均值。
2. **组内项贴合当期体量**：用当期占比 $R \left(G_i^1\right)$ 给组内变动加权，如果当期出现了一个新群体（$R_i^0 = 0$），归于组间会把组内贡献算成 0，归于组内则能保留当期权重视角。

在人口学、经济学和统计学界，公认的标准是 KOB 分解（Kitagawa–Oaxaca–Blinder Decomposition）[^kitagawa1955components]，核心思想是不偏袒任何一方，把交互效应 $\Delta Y_i \Delta R_i$ 各平分一半：

`$$
\begin{equation}
\begin{split}
组内 &= \sum_{i=1}^{n} \left(Y \left(G_i^1\right) - Y \left(G_i^0\right)\right) \cdot \dfrac{R \left(G_i^0\right) + R \left(G_i^1\right)}{2} \\
组间 &= \sum_{i=1}^{n} \left(\dfrac{Y \left(G_i^0\right) + Y \left(G_i^1\right)}{2} - Y \left(G^0\right)\right) \cdot \left(R \left(G_i^1\right) - R \left(G_i^0\right)\right)
\end{split}
\end{equation}
$$`

{{< admonition type="example" title="用户转化分析" >}}
某电商平台的基期和当期不同性别用户的占比和转化率如下：

<table>
  <thead>
    <tr>
      <th rowspan="2">性别 \ 指标</th>
      <th colspan="3">基期</th>
      <th colspan="3">当期</th>
    </tr>
    <tr>
      <th>用户量</th>
      <th>转化量</th>
      <th>转化率</th>
      <th>用户量</th>
      <th>转化量</th>
      <th>转化率</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>男性</td>
      <td>3000</td>
      <td>800</td>
      <td>26.67%</td>
      <td>3500</td>
      <td>950</td>
      <td>27.14%</td>
    </tr>
    <tr>
      <td>女性</td>
      <td>2000</td>
      <td>300</td>
      <td>15.00%</td>
      <td>2500</td>
      <td>400</td>
      <td>16.00%</td>
    </tr>
    <tr>
      <td>整体</td>
      <td>5000</td>
      <td>1100</td>
      <td>22.00%</td>
      <td>6000</td>
      <td>1350</td>
      <td>22.50%</td>
    </tr>
  </tbody>
</table>

经过计算（交互效应归于组内）贡献如下：

<table>
  <thead>
    <tr>
      <th rowspan="2">性别 \ 指标</th>
      <th colspan="3">占比</th>
      <th colspan="3">转化率</th>
      <th colspan="3">贡献</th>
    </tr>
    <tr>
      <th>基期</th>
      <th>当期</th>
      <th>变化</th>
      <th>基期</th>
      <th>当期</th>
      <th>变化</th>
      <th>组间</th>
      <th>组内</th>
      <th>整体</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>男性</td>
      <td>60.00%</td>
      <td>58.33%</td>
      <td>-1.67%</td>
      <td>26.67%</td>
      <td>27.14%</td>
      <td>0.48%</td>
      <td>-0.078 pp</td>
      <td>0.278 pp</td>
      <td>0.200 pp</td>
    </tr>
    <tr>
      <td>女性</td>
      <td>40.00%</td>
      <td>41.67%</td>
      <td>1.67%</td>
      <td>15.00%</td>
      <td>16.00%</td>
      <td>1.00%</td>
      <td>-0.117 pp</td>
      <td>0.417 pp</td>
      <td>0.300 pp</td>
    </tr>
    <tr>
      <td>整体</td>
      <td>100.00%</td>
      <td>100.00%</td>
      <td>0.00%</td>
      <td>22.00%</td>
      <td>22.50%</td>
      <td>0.50%</td>
      <td>-0.194 pp</td>
      <td>0.694 pp</td>
      <td>0.500 pp</td>
    </tr>
  </tbody>
</table>

以男性为例：

`$$
\begin{equation}
\begin{split}
组内 &= \left(Y \left(G_{男}^1\right) - Y \left(G_{男}^0\right)\right) \cdot R \left(G_{男}^1\right) \\
&= \left(\dfrac{950}{3500} - \dfrac{800}{3000}\right) \cdot \dfrac{3500}{6000} \\
&= 0.278 \,\text{pp}
\end{split}
\end{equation}
$$`

`$$
\begin{equation}
\begin{split}
组间 &= \left(Y \left(G_{男}^0\right) - Y \left(G^0\right)\right) \cdot \left(R \left(G_{男}^1\right) - R \left(G_{男}^0\right)\right) \\
&= \left(\dfrac{800}{3000} - \dfrac{1100}{5000}\right) \cdot \left(\dfrac{3500}{6000} - \dfrac{3000}{5000}\right) \\
&= -0.078 \,\text{pp}
\end{split}
\end{equation}
$$`

因此可以得出结论，女性相比男性整体对转化率的提升贡献更大；组内贡献 0.694 pp，组间贡献 -0.194 pp，说明增长主要来自组内各自的增长，组间的结构性变化带来的是负增长。
{{< /admonition >}}

## 总结

本篇介绍了四种最常用的基础指标拆解方法，它们分别适用于不同的指标结构与业务场景：

| 方法 | 适用指标结构 | 核心思想 | 特点与局限 |
| :--- | :--- | :--- | :--- |
| **Delta 法** | 加法型（可加指标） | 直接按线性差分计算各因子贡献 | 简单直观、无残差；仅适用于线性加性关系 |
| **LMDI 法** | 乘法型（复合指标） | 通过对数变换将乘法转为加法，结合对数平均分配贡献 | 可 100\% 分解无残差；无法处理零值与负数，未显式拆分交互效应 |
| **链式拆解法** | 漏斗型（多阶段转化率） | 将总转化率逐级拆解为各环节转化率乘积，再套用 LMDI | 贴合转化路径，便于定位漏斗瓶颈；本质同属乘法归因，继承对数法局限 |
| **组间组内拆解法** | 比率型（结构加权指标） | 将整体波动拆解为子群体自身变化（组内）与占比变化（组间） | 能有效解释“辛普森悖论”；存在交互项归属选择，多维交叉下钻时较繁琐 |

在实际分析中，通常会先结合业务含义明确指标的数学结构与可加性，再选择对应的拆解方法。可以看到，当指标存在乘法或比率关系时，因子之间往往伴随**交互效应**——例如在组间组内拆解法中，KOB 分解通过将交互项在组间与组内之间对称平分来消除顺序偏袒。如果指标涉及更多因子或更复杂的非线性耦合关系，又该如何实现无偏、公平的贡献分配？下一篇我们将介绍源自合作博弈论的 **Shapley 值**归因方法。

## 参考

- [指标异动归因分析——理论框架整理](https://zhuanlan.zhihu.com/p/26862998391)
- [指标异动归因分析——各类归因分析方法整理](https://zhuanlan.zhihu.com/p/27094648930)
- [指标异动归因分析——各类归因分析方法整理 （第二期，完结版）](https://zhuanlan.zhihu.com/p/28425638202)

[^kitagawa1955components]: Kitagawa, Evelyn M. "Components of a difference between two rates." _Journal of the American Statistical Association_ 50.272 (1955): 1168-1194.
