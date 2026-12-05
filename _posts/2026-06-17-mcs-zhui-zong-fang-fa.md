---
layout: post
title: "MCS 追踪方法"
date: 2026-06-17
categories: [数据处理与工具]
tags: ["MJO", "赤道波动", "降水", "对流"]
excerpt: "一般来说，高亮温（brightness temperature，Tb）值对应于从地表或附近发射的辐射，较低值对应于从云层发射的辐射。提供了表面温度和对流随一天时间的演变的清晰概述。 首先，利用观测到的窗口亮温（Tb）和通量等效亮温（Tf）之间的关系将模型的OLR转换为等效亮温， 其中， 是1.228…"
---
{% raw %}
##  MCS track method

### OLR-亮温转化

一般来说，高亮温（brightness temperature，Tb）值对应于从地表或附近发射的辐射，较低值对应于从云层发射的辐射。提供了表面温度和对流随一天时间的演变的清晰概述。

首先，利用观测到的窗口亮温（Tb）和通量等效亮温（Tf）之间的关系将模型的OLR转换为等效亮温，

$$
T_f=T_b(a+bT_b),
$$

其中，$$a$$是1.228，$$b=-1.106\times10^{-3} K^{-1}$$

而：

$$
OLR = \sigma T^4_f
$$

 $$\sigma$$ 是普朗克常数。
 
 > Yang, G.-Y., and J. Slingo, 2001: The Diurnal Cycle in the Tropics. Mon. Wea. Rev., 129, 784–801, https://doi.org/10.1175/1520-0493(2001)129%253C0784:TDCITT%253E2.0.CO;2.

 
 ## 用于跟踪和识别中尺度对流系统（MCS）的阈值比较
 
- Feng et al., 2025) 中尺度对流系统追踪方法对比（MCSMIP）：在DYAMOND全球公里尺度模拟中的应用
![](https://files.mdnice.com/user/57394/6a2e2f0c-349a-41b0-b303-9c8617ad54fa.png)

![](https://files.mdnice.com/user/57394/d2979684-e1a1-4914-aeaf-72cce17d97c3.png)
![](https://files.mdnice.com/user/57394/291655d5-9f2f-4292-925c-3836a61603dc.png)
![](https://files.mdnice.com/user/57394/e240f503-bd9c-41f9-86e4-71c3689acad2.png)

---

不同追踪器得到的MCS轨迹差异显著（图 4a-4j）。一些追踪器生成了少量非常大的MCS（例如simpeTrack、TAMS、DL、ATRACKCS）。相比之下，TOOCAN和MOAAP生成了大量小型MCS，而其余追踪器则生成中等大小的MCS。该示例表明，MCS跟踪器的数量对跟踪器的设计高度敏感，尽管其简单易用，但可能并非评估模型模拟的可靠指标。
![](https://files.mdnice.com/user/57394/f5f8997a-e30c-4cc3-8e34-6194c00bb9be.jpg)

DYAMOND模型模拟热带MCS频率的能力差异很大，一些模型对陆地和海洋的观测值均严重低估，低估幅度高达90%（例如ARPEGE、SCREAM、GRIST），而另一些模型则高估，高估幅度高达300%（例如SCREAMv1、ICON、MPAS）。除**少数例外（MPAS、ICON）外**，各追踪器的模型偏差总体上保持一致（同一行颜色/值相似）。
![](https://files.mdnice.com/user/57394/4f9ef641-715a-49d1-a0e9-e69e686ce9ad.jpg)

### MCS 定义细节 Feng.Z et al.(2021)
Feng.Z et al.(2021)的全球 MCS 数据库，其中使用 NASA 亮温 (Tb)(Janowiak et al., 2017) 和从GPM 0.1 分辨率的降水特征 (PF) 每小时跟踪 MCS。
 
这两个数据集可以更准确地识别 MCS，其中考虑了 MCS 的寿命演化和内部结构（例如表现为降雨率的对流和层状特征）。简而言之，如果满足以下标准超过 4 小时，则可认定为 MCS：

- (a) Tb 中定义的冷云系统面积超过 $$4 × 10^4 km^2$$，并且至少包含 IMERG 中长轴长度大于 100 km 的 PF。 
- (b) PF面积、平均降雨率、降雨率偏度和大雨量比率大于相应的与寿命相关的阈值。热带地区的 MCS 在两个纵向域（180°–50°E 和 30°E−180°）内进行全球跟踪。

![](https://files.mdnice.com/user/57394/f655d112-2d9c-4f38-b210-e71261be42a7.jpg)

通过允许 MCS 从东向西跟踪而不是在边界附近的相反方向，将两个域缝合在一起。因此，需要谨慎解释这些地区的 MCS 轨迹，仅分析 15°N/S 以内的 MCS。

#### MCS 特征

在MCS数据集中，每个冷云系统都有每小时的质心位置。这些值在 MCS 生命周期内取平均值，以获得该 MCS 的平均位置和时间。如果通过距平均 MCS 位置最近的网格点和距平均 MCS 时间最近的 3 小时时间戳测量的 CCEW 相应幅度等于或大于 CCEW 过滤降雨量的一个标准差，则 MCS 被确定为与活动 CCEW 同时发生。请注意，由于热带对流是在不同的时间尺度上组织的，因此 MCS 可以与不止一种类型的活跃 CCEW 相关联。

我们计算 MCS 的五个代表性特征，以评估其强度、大小和持续时间。三个强度指标是生命周期总降雨量、平均降雨率和最大降雨率。生命周期总降雨量是 MCS 云盾整个生命周期内降雨量的总和，以毫米 (mm) 表示。该指标可以转换为以千克为单位的降雨量。平均降雨率（以 mm hr−1 为单位）是 MCS 整个生命周期中最大 3 个 PF 的平均降雨率。使用三个 PF 是因为 MCS 跟踪数据集仅包含来自最大 3 个 PF 的降水统计数据，这 3 个 PF 平均产生超过生命周期总降水量的 70%。最大降雨率（以 mm hr−1 表示）定义为 MCS 生命周期内云盾内最重的降水像素。 MCS 的大小以 km2 表示，即冷云屏蔽在其生命周期内的平均面积。持续时间是每个跟踪的冷云系统的总小时数。每个 MCS 的每个指标都有一个值来代表其整体特征。

### MCS的空间分布

通过使用对地静止卫星红外亮温（Tb）和来自 GPM 降水数据集综合多卫星反演的降水特征（PF）特征来联合跟踪 MCS，构建全球（60°S–60°N）长期（2000–2019 年）高分辨率（∼10 km h）中尺度对流系统（MCS）数据库。独立验证表明，星基MCS数据集能够重现源自美国和中国地面雷达网络观测的重要MCS统计数据。

MCS降水量的分布很大程度上遵循MCS密度（图10b），其中最大的年平均MCS降水量出现在哥伦比亚海岸的热带东太平洋近海、苏门答腊岛以西的印太暖池以及所罗门群岛附近的周边海域。
- MCS对大部分热带带（15°S–15°N）年总降水量的贡献超过50%，一些洋盆达到60%以上，包括印度太平洋暖池、孟加拉湾、热带东大西洋和热带东太平洋（图10c）。
![](https://files.mdnice.com/user/57394/cdd91d66-8bd7-48a1-a0cd-d5dfcc9a0092.jpg)

> Feng, Z., and Coauthors, 2021: A Global High‐Resolution Mesoscale Convective System Database Using Satellite‐Derived Cloud Tops, Surface Precipitation, and Tracking. JGR Atmospheres, 126, e2020JD034202, https://doi.org/10.1029/2020JD034202.

## MCS与MJO或者其他赤道波动耦合

本文概述了东南亚北方延长冬季 (NDJFMA) 期间的 MCS 特征，并研究了 MJO 和赤道波不同阶段 MCS 降雨量的变化。我们展示了 MJO 阶段如何影响不同类型的 MCS，根据它们的寿命和移动速度、频率、强度、大小和位置进行分类。

在东南亚 10°S 至 10°N 之间，MCS 占北方延长冬季（11 月至 4 月）降水的 45% 至 70%。在该地区的大部分地区，极端降雨天的 MCS 对降雨量的贡献高于平均水平 (>55%)。长寿命（>12 小时）MCS 的贡献不成比例，尽管仅占所有 MCS 的 34%，但提供了 85% 的降雨量。 MJO 周期期间 MCS 降雨量的变化占总降雨量变化的 50% 以上，这主要是由于对流活跃 MJO 阶段 MCS 数量较多。由于层状比例的变化而导致的 MCS 大小和平均降雨率的变化提供了补偿效应。在该区域的西部，在活动 MJO 阶段向较快移动的 MCS 和在非活动阶段向较慢移动的 MCS 转变，导致快速移动的 MCS 对 MJO 相关变异性的影响最大。西部地区的变异性大于东部地区。赤道开尔文波调节 MCS 降雨，MCS 占当地降雨异常的 20-50%。这种变异性在西方再次增强。

图 12 显示了低层 (850 hPa) 开尔文波不同相位相关的异常：**开尔文波相位中与辐合相关的强烈湿异常**（图 12d,h,l,p,t）和与辐散相关相位中相应的干异常（图 12b,f,j,n,r）。对于正 u，在指定经度以东存在较小的湿异常，这些湿异常与东部辐合阶段的异常相关。
![](https://files.mdnice.com/user/57394/febac48a-7092-4306-9d63-04f99148abe1.png)

各次区域总降雨量距平有较大贡献来自于其他降雨，这种其他降雨可能是组织性较差的对流，可以通过低水平的辐合触发或加强，但不会长时间维持显着的结构，并且类似地可能更容易被微弱的辐散风（例如开尔文波引起的风）驱散。
- 这可以解释为什么信号比 MCS 更清晰，MCS 具有更多的内部结构和独立的寿命。
不符合 MCS 分类的规模或寿命阈值的较小组织系统也可能导致其他降雨。然而，**开尔文波周期期间多达一半的降雨异常可归因于 MCS 的变化**，这一事实表明 **MCS 对于理解和预测与开尔文波相关的降雨具有相当重要的意义**。尽管由于每个经度每个相位存在的风暴数量较少，我们无法对不同开尔文波相位的 MCS 特性进行统计分析，但我们确实发现，所有经度冷云像素包围该经度的 MCS 的平均 MCS 频率、平均 Ra 和平均 A 在辐合阶段均大于辐散阶段。
![](https://files.mdnice.com/user/57394/449c9d15-b8a6-47ac-80d3-8c959d24838b.png)

本文的MCS的定义：

- MCS 被归类为在其生命周期中的某个时刻，冷云 (Tb < 233 K) 的邻近区域达到至少 10,000 平方公里面积的任何风暴。生命周期必须至少为 6 小时，并且相关的降雨量必须在其生命周期的某个时刻达到冷云上至少 1 mm⋅hr−1 的平均速率。
![](https://files.mdnice.com/user/57394/f6a65be4-955b-4ed8-865d-a84f583a0869.png)

### 极端 MCS 的 MCS 频率和风险比
中尺度对流系统 (MCS) 产生了超过 50% 的热带降水，并造成了大部分极端降雨和洪水事件。 MCS 被认为是大规模对流耦合赤道波 (CCEW) 的组成部分。虽然 CCEW 可以为对流提供有利的环境，但 CCEW 如何系统地影响有组织的对流，从而影响 MCS 特性尚不清楚。我们通过分析全球 MCS 跟踪数据集来研究这个问题。**在 CCEW 的活跃阶段，MCS 频率增加，MCS 降雨量更大，产生更多的生命周期总降雨量，并且规模变得更大。出现极端 MCS 的可能性也会增加。当 MCS 与开尔文波和热带低压型波相关时，这些变化最为明显**，而与马登-朱利安振荡相关时则不太明显。这些结果可以作为改进 MCS 与大规模环流相互作用的模型表示的基准，并可用于在延长的交付时间内对高影响力的 MCS 进行运行预测。

定义了两个比率来评估 CCEW 相对于气候造成的 MCS 频率的变化。每个网格框中 MCS 出现的频率比 $$R_{freq}$$ 定义为，

$$
R_{freq}=\frac{\mathrm{MCS}_{wave}/\mathrm{t}_{wave}}{\mathrm{MCS}_{all}/\mathrm{t}_{all}}
$$

MCSwave 是与特定 CCEW 并发的 MCS 数量，twave 是该 CCEW 处于活动状态的次数。 MCSall是MCS总数，tall是总次数。对于每种 CCEW 类型，所有数字都是针对 2001 年至 2019 年各自考虑的 6 个月期间计算的。Rfreq 的分子描述了 CCEW 活跃时 MCS 的频率，分母是 MCS 的气候频率。总而言之，Rfreq 测量与气候学标准化的 CCEW 相关的 MCS 频率。大于 1 的值表示 CCEW 的存在增加了 MCS 的频率。

同样，我们定义了一个风险比来衡量极端 MCS 的频率变化。极端 MCS 的阈值定义为每 6 个月期间每个网格框的前 10 个百分位，因此气候概率极端 MCS 的比例为 10%。针对五个 MCS 特征中的每一个特征计算极值。我们将每个位置的风险比率 Rrisk 定义为：

$$
R_{risk}=\frac{\text{Extreme MCS}_{wave}/\mathrm{MCS}_{wave}}{10\%}.
$$

极端 MCSwave 表示与特定 CCEW 并发的极端 MCS 的数量。 “极端 MCS 波”通过与 CCEW 并发的 MCS 计数进行归一化，因为不同的波以不同的方式调制 MCS 的发生。分子作为一个整体计算与该特定 CCEW 相关的所有 MCS 中某个 MCS 被归类为极端的概率。 Rrisk 值大于 1 表明，相对于 10% 的气候值，CCEW 提高了极端 MCS 的概率。使用前 5% 的阈值可以产生几乎相同的结果，但我们呈现前 10% 的结果以增加极端 MCS 的样本量。
![](https://files.mdnice.com/user/57394/657daed3-cae1-427d-b1ad-aa0acc435c76.png)

> Cheng, Y., J. Dias, G. Kiladis, Z. Feng, and L. R. Leung, 2023: Mesoscale Convective Systems Modulated by Convectively Coupled Equatorial Waves. Geophysical Research Letters, 50, e2023GL103335, https://doi.org/10.1029/2023GL103335.

### MCS对于SST表面增温和提升CO2的响应

海温变暖导致海洋地区 MCS 发生增加，而陆地地区 MCS 发生减少。
- 变暖增加了大气水汽（图6d），这加剧了海洋上空的对流和降水，而MCS在海洋上已经很常见（图4b和图9）。然而，在 P4K 实验中，对流层上层相对于地表的变暖更强，与湿绝热调节一致，增加了大气的静态稳定性。

![](https://files.mdnice.com/user/57394/359fb99c-3fcd-48f3-b8c9-710a8ce3d536.jpg)
与此同时，二氧化碳浓度升高会导致海洋区域出现类似的增加，但对陆地产生相反的影响。
- 二氧化碳强迫通过辐射过程改变大气温度结构。对流层加热的增强和 OLR 的降低起到稳定低层大气并抑制对流的作用（图 4e）。然而，由于陆地表面的热容量较低且蒸发冷却有限，其变暖速度比海洋更快。这增强了陆海热力对比，这是季风环流的关键驱动因素（图 6b）。放大的热梯度增强了陆地上空的低层辐合，促进了水汽从海洋到大陆的输送，逐渐重新引入对流不稳定性并有利于内陆的 MCS 活动。

> Dong, W., M. Zhao, L. Harris, K. Cheng, L. Zhou, and V. Ramaswamy, 2025: Response of Global Mesoscale Convective Systems to Increased CO2 and Uniform SST Warming in a Global Storm‐Resolving Model. Earth’s Future, 13, e2024EF005776, https://doi.org/10.1029/2024EF005776.

## 日极端降水的增强来自于更多的有组织对流
在模拟和观测中，每日极端降水量在更有组织的状态下增加，与规模更大但频率较低的风暴相关。在气候变暖的情况下重复模拟会导致月平均每日降水极端值大幅增加。降水百分位数越高，对对流组织的敏感性就越高，预计这种敏感性会随着变暖而增加。如果组织不发生变化，热带海洋上空最强的日极端降水量将以接近克劳修斯-克拉佩龙 (CC) 比例的速度增加。因此，在未来气候变暖、组织增多的情况下，海洋上空最强的日极端降水量的增加速度比 CC 缩放速度更快。
![](https://files.mdnice.com/user/57394/5e1ff13c-0373-40fe-b765-db61ff1b4af1.png)

> Bao, J., B. Stevens, L. Kluft, and C. Muller, 2024: Intensification of daily tropical precipitation extremes from more organized convection. Science Advances, 10, eadj6801, https://doi.org/10.1126/sciadv.adj6801.

> Cheng, Y., J. Dias, G. Kiladis, Z. Feng, and L. R. Leung, 2023: Mesoscale Convective Systems Modulated by Convectively Coupled Equatorial Waves. Geophysical Research Letters, 50, e2023GL103335, https://doi.org/10.1029/2023GL103335.

> Crook, J., and Coauthors, 2024: Impact of the Madden–Julian oscillation and equatorial waves on tracked mesoscale convective systems over southeast Asia. Quart J Royal Meteoro Soc, 150, 1724–1751, https://doi.org/10.1002/qj.4667.

>
{% endraw %}
