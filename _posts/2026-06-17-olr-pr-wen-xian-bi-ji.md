---
layout: post
title: "OLR&PR ｜ 文献笔记"
date: 2026-06-17
categories: [学习笔记]
tags: ["赤道波动", "降水", "对流", "云与辐射"]
excerpt: "Wheeler and Kiladis (1999) 这是热带波研究里最经典的文章之一。它直接用卫星 OLR 的时空谱来识别 convectively coupled equatorial waves，说明 OLR 是研究热带对流耦合波最常用的代理量之一。 你从这篇里要抓住的不是“OLR等于降水”，…"
---
{% raw %}
## 1. 先建立最基础的认识：为什么大家常用 OLR 代表热带对流

- Wheeler and Kiladis (1999)

这是热带波研究里最经典的文章之一。它直接用卫星 OLR 的时空谱来识别 convectively coupled equatorial waves，说明 OLR 是研究热带对流耦合波最常用的代理量之一。

你从这篇里要抓住的不是“OLR等于降水”，而是：

**OLR 能很好抓住有组织的深对流活动
尤其适合做 wavenumber–frequency 分析
所以在 Kelvin 波研究里，OLR 常比降水更“干净”地显示波动结构。**
Kiladis et al. (2009, Review)

![](https://files.mdnice.com/user/57394/cd21780d-3fea-4546-bc32-b610eccb9328.png)

它强调 CCEWs 控制了热带相当一部分降水变率，同时**这些波的云形态通常表现为：前方浅对流、随后深对流、再往后是层状降水/砧云**。它暗示了：**云顶辐射信号和地面降水最大值在时间和空间上本来就不必完全重合**。

![](https://files.mdnice.com/user/57394/3ee853f6-e126-469a-9133-c22c4425dd9b.png)

## 2. 再看“OLR 和降水通常相关，但不总是同步”的经典背景

###  Liebmann et al. (1998)

- 这篇比较了 tropical Pacific 上的 rainfall、OLR 和 divergence。搜索结果给出的摘要信息是：**OLR 对观测降水的预测能力明显强于散度或模式降水，不论是年循环还是 10–30 天时间尺度。**

![](https://files.mdnice.com/user/57394/7d77b45e-f2cc-4c1b-b16e-0b43bf1d3ff9.png)

这篇对你的启发是：
- OLR 常常是比某些动力量更直接的对流指标；
- 但“OLR 更像降水”并不意味着它们总是同向变化；
- 它只是说明在很多热带背景下，低 OLR 通常对应更强深对流。

### Yoo and Carton (1988)

这篇非常早，但很重要。它**研究了热带大西洋中 rainfall–OLR 关系的空间依赖性**，并构建了从 OLR 估计降水的区域公式。关键点在于：**这种关系具有明显空间依赖，不是全球统一的单一转换关系**。

这正好对应你现在的问题：即使在同一个模式里，不同分辨率下，OLR–PR 的关系也可能变化，因为云型和降水效率变了。

### Sharma et al. (2020)

这篇更直接。它指出 OLR 与 precipitation 通常有较强负相关，但存在显著空间差异；并且有些区域会出现“有明显对流云覆盖但几乎不下雨”的情况。

![](https://files.mdnice.com/user/57394/01be372f-15a2-43c8-a6f0-ceee58140ed0.png)

这句话对你现在的结果几乎是直接支持：

- 低 OLR 可以表示高冷云很多；
- 但这些高冷云不一定对应同样强的地面降水；
- 特别是在有大面积砧云或层状云的时候，这种脱钩更明显。

## 3. 为什么 OLR 会和 precipitation 脱钩：高云、砧云、冰相过程

### Lopez et al. (2009)

这篇文章比较了云解析模式中的降水和热带对流云。它发现：

- 模式对“降水率和厚冷云（convective core）关系”的模拟还不错；
- 但对 anvil cloud 的模拟太少，且对雨率变化不够敏感；
- 调整云物理后，增加冰云、减少液态云，可以改进 anvil cloud 的模拟。

这给你的直接启发是：

**降水与深对流核心有关，但 OLR 往往还强烈受上层砧云/冰云控制。**

所以，当分辨率提高后**如果 ICON 产生更多高层冰云、砧云和冷云顶，OLR 完全可以增强，而 pr 不一定增强**。

### Jeevanjee and Romps (2022)

这篇和你现在的问题联系非常紧。它讨论分辨率对 anvil cloud fraction 和 precipitation efficiency 的影响，结论摘要很关键：**分辨率提高会增强中低层上升气流中的蒸发混合，降低 precipitation efficiency，从而增加整体质量通量、增强 anvil level detrainment，最终提高 anvil cloud fraction**。

这几乎就是你可以拿来解释“OLR增强、pr减弱”的一条机制链：

- 更高分辨率
- 更低降水效率
- 更多 detrainment 到砧云层
- 更大 anvil cloud fraction
- 更低 OLR
- 但地面降水未必更强。

如果你后面在 ICON 里也看到 IWP、高云量、qi/snow 增强，这篇会是很强的理论支撑。

### Wang and Yuan (2024)

这篇从观测追踪复杂对流组织，明确把 precipitation 和 anvil cloud amount 放在一起研究。它表明：对流组织寿命、累计降水和累计砧云量都和冷核亮温有简单关系，而且衰减阶段对 precipitation 和 anvil 的贡献都很大。

对你最有用的是这层认识：

- 对流并不是“云最深的时候就只有雨”；
- 一个系统在衰减和扩展阶段也会维持大面积砧云；
- 因此 OLR 信号可以因为长寿命冷云盾而维持很强，而地面降水响应可能已经减弱或更局地化。

## 5. 如果你想把它和“热带波中的 OLR–pr 关系”直接连起来
- GRL 2024: The Longwave Cloud-Radiative Feedback in Tropical Waves

这篇比较新，摘要信息显示它直接研究了热带波中 OLR 与降水的关系，还特别看了 wavenumber–frequency 空间里的关系。它很值得你作为“最新背景”去读。

虽然我这边没成功打开全文，但从摘要线索看，它正对应你的问题：**热带波里 OLR 并不仅仅是被动示踪量，它还和长波云辐射反馈及波的演变有关。**

## 6. 你现在可以把背景知识先总结成 4 句话

你做 ICON 分析前，脑子里先固定这 4 条：

- 第一，OLR 是深对流和高冷云顶的代理量，不是降水本身。 在晴空区 OLR 高，在高云区 OLR 低，因为它受云顶温度强烈控制。

- 第二，OLR 与降水通常负相关，但这种关系并不唯一，且有明显区域和情景依赖。 有些地方会出现明显云盖却少雨，说明云和雨可以脱钩。

- 第三，在热带波里，OLR 经常比 precipitation 更能清晰显示有组织的波动结构，因此 Wheeler–Kiladis 谱通常首选 OLR。

- 第四，更高分辨率可能通过降低 precipitation efficiency、增加 anvil detrainment 和冰云覆盖，导致 OLR 增强而降水不增强甚至减弱。

## 五、如果结果出来后，分别怎么解释
### 情况 A

- 如果 IWP 明显增强，而 LWP 变化不大：
说明主要是冰云/砧云增强，不是单纯液态云变化。

### 情况 B

- 如果 IWP 和 OLR 高度同步，但 pr 不同步：
说明 OLR增强主要来自高层冷云信号，而非地面降水增强。

### 情况 C

- 如果 pr/IWP 随分辨率升高而降低：
说明 柱冰云增加但落地降水效率下降。

### 情况 D

- 如果 LWP 反而跟 pr 更相关，而 IWP 跟 OLR 更相关：
这个结果非常经典，也很合理。它意味着：

  - LWP 更接近产雨云
  - IWP 更接近高层辐射云盾

这正好能解释 OLR 与 pr 的相反变化。基于只有 LWP 和 IWP，我建议你把主线收缩成一句话：
我们检验分辨率升高后，是否主要增强了柱积分冰云而非地面降水，从而导致 OLR 与 precipitation 呈现相反的分辨率响应。
然后通过三步证明：

- IWP 随分辨率升高增强
- IWP 与 OLR 的联系比与 pr 更强
- 单位 IWP 对应的降水减少

最先做下面四个就够判断方向：
- mean/std 的 IWP、LWP 图
- Kelvin-filtered std 的 IWP、LWP 图
- IWP–OLR、IWP–pr 散点图
- pr/IWP 和 pr/(LWP+IWP) 的分辨率对比

如果这四步已经显示：

- IWP↑
- OLR 对 IWP 更敏感
- pr/IWP↓

那你的解释就已经很站得住了。
{% endraw %}
