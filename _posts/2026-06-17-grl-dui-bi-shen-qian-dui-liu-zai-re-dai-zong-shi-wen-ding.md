---
layout: post
title: "GRL ｜ 对比深浅对流在热带总湿稳定性中的作用"
date: 2026-06-17
categories: [文献阅读]
tags: ["GRL", "GMS", "对流"]
excerpt: "Yu, J.-Y., and D.-P. Dang,: Contrasting the Roles of Deep and Shallow Convection in Tropical Gross Moist Stability. 文章读着太舒服了，如果每天能读到的文章都是这个层次就好了 深对流通过…"
---
{% raw %}
Yu, J.-Y., and D.-P. Dang,:  Contrasting the Roles of Deep and Shallow Convection in Tropical Gross Moist Stability.

## 写在前面

文章读着太舒服了，如果每天能读到的文章都是这个层次就好了

## key point

- 深对流通过能量输出稳定大气，而浅对流通过能量输入破坏大气稳定
- 总湿稳定性 (GMS) 在对流区域为正值，但在副热带沉降区域为中性或负值 
- GMS 的空间分布与观测到的MJO活动的空间分布一致

## 摘要

本研究研究了在对流准平衡约束下，深对流和浅对流在塑造热带总湿稳定性（GMS）及其相关量（总干稳定性（GDS）和总水汽层结（GQS）中的作用）。利用再分析数据和区分深对流模式和浅对流模式的理论框架，我们量化了它们对能量和水汽输送的单独和综合贡献。  

结果表明，
- 深模式 GDS 和 GQS 与海面温度 (SST) 密切相关。相比之下，GMS 要小得多，并且表现出较弱的 SST 依赖性， 特别是当包括浅模式时。深模式通常通过湿静态能量输出来稳定大气，而浅模式通过湿静态能量输入来使其不稳定。
- 综合起来，GMS 在对流区域上呈正值，但在亚热带海洋和冷舌上呈负值或接近中性，并且其空间分布  与观测到的MJO活动密切对应。

## 介绍

热带对流在调节大气大尺度热力学结构和能量平衡方面发挥着关键作用。通过热量和水汽的垂直输送，对流过程不仅影响当地的大气稳定性、降水和风，而且还影响大规模热带扰动的发展，例如MJO（Neelin and Yu 1994; Maloney and Sobel 2004; Adames and Kim 2016）和赤道波（Wheeler and Kiladis 1999; Mapes 2000; Kiladis et al. 2009）。评估对流对大范围环流影响的一个关键诊断指标是“总湿稳定性”（GMS），它**量化了对流将湿静能传输出大气柱的效率**，从而影响大范围环流。

### GMS 流派1:  准平衡假设下表征大气输送湿静能的效率
GMS理论首先由Neelin and Held (1987) 在湿静能框架下，通过一个2维简单模型提出。由于只允许一种垂直模态并且对流层顶高度是固定的，因此发现 GMS 最小值与热带辐合带 (ITCZ) 区域一致。
基于这一简单的框架，Neelin and  Yu (1994), Yu and Neelin (1994) and Yu and Neelin (1997)后续在赤道 β 平面上的线性化连续分层原始方程模型中，使用简化的 Betts-Miller 对流调整方案，提供了一个更准确的关于GMS的定义（量纲，单位为 $$J kg^{−1}$$）, 以及其两个相关的分量： gross dry stability （GDS） 和 gross moisture stratification （GQS）。

在他们的理论框架中，一种类似于 MJO 的独特传播深对流模态脱颖而出，其相速度由内部定义的GMS 决定。Yu et al.(1998) 发现 GMS 总体上是正值，并且在整个热带地区变化不大，其幅度远小于 GDS 和 GQS，并且对海面温度 (SST) 的依赖性相对较小。Chou et al.(2013) 注意到GMS 倾向于在全球变暖下增加，导致更稳定的大气和减弱的热带环流。这些开创性的 GMS 研究为理解湿绝热对流准平衡 (CQE) 约束 、MJO动力学和热带波动能量学铺平了道路。

### GMS 流派2:  

GMS 理论的另一流派将其定义为无量纲量（即归一化GMS），表示为对流 5·96 柱（分子）的湿静态能量净输出与该柱内的对流强度测量值（分母）97 之间的比率（Raymond 等人，2009 年）。然而，标准化 GMS (NGMS) 的解释因其定义方式而不同。

一般来说，这些 NGMS 变体的主要区别在于分母的选择。

- 1、  Raymond et al. (2007) and Sobel and Maloney (2012) 使用柱垂直积分水汽通量作为对流强度的代表
- 2、  Inoue and Back (2015; 2017) 采用了🐷积分干静能通量
- 3、 根据水汽收支中的主要术语，Raymond  et al. (2009) 用降水量减去分母中的蒸发量代替了柱积分水汽通量。
- 4、 为了对比输出湿静能量时垂直运动剖面的地理变化，Back and Bretherton（2006）采用了 垂直风速的柱积分动能作为对流强度的替代测量

### GMS与对流模态

理论和观测研究都揭示对流的垂直结构，特别是深对流和浅对流之间的划分——在调节 GMS 及其空间变异性方面发挥着至关重要的作用。

- 头重脚轻的深对流，在对流层上部具有较大的垂直运动，通常通过输出湿静能量来稳定大气
- 而浅对流，以低层上升和高层下降为特征，往往会促进湿静能量输入，从而破坏大气的稳定

与之前大多数关于归一化 GMS（无单位）的研究不同，通常从再分析数据的主成分分析中得出垂直运动模态。而**本研究通过 Betts-Miller 对流调整方案从连续分层的原始方程模型中分析得出这些模态**。
该框架为理解热带气候变化提供了新的见解，因为拟议的 GMS（以 J/kg 为单位）确定了大规模热带波（包括 MJO）结构和传播趋势（相速度）(Neelin and Yu 1994; Yu and Neelin 1994; Dang and Yu 2025).

### SST-对流反馈

通过有两种机制，**表面通量控制机制**和**稳定性控制机制**。

- 表面通量控制机制**假设边界层中的湍流混合将空气温度与海表温度紧密耦合，产生压力梯度，驱动边界层风并在温暖的海表温度区域引起低层辐合（向上运动）** (Lindzen and Nigam 1987; Back and  Bretherton 2009; Xie et al. 2010)

- 稳定控制机制强调，深对流会迅速调整，以维持湿静能的输入（通过表面通量和辐射加热）与大规模上升的输出之间的准平衡。  这一过程通过 GMS 的概念直接将海温、对流和大气环流联系起来(Neelin and Held 1987; Woolnough et al. 2000; Singh and Neogi 2022).

尽管如此，尽管有这样的理论见解，但以往大多数 GMS 评估都集中在深对流上，相对较少关注浅对流对大气稳定性和海温-对流关系的影响。本研究将在湿绝热CQE约束下，该理论框架允许单独估计与垂直运动的第一（深）和第二（浅）斜压模式相关的垂直能量和水汽输送。具体来说，本研究旨在：
- (1) 量化和对比深浅对流在塑造热带大气稳定性中的作用，
- (2) 评估考虑不同对流模式时的 SST-GMS 关系，
- (3) 探索 GMS 对观测到的 MJO 活动的影响

## 数据方法

- ERA-interim  1979-2016，水平0.5度分辨率，37层，1000-1 hPa

- Noaa OLR

- HadISST 

方法就是在受 CQE 约束的垂直运动的第一斜压（深）和第二斜压（浅）模式，

干静能量、水汽和湿静能量的垂直柱积分输送可近似为：

$$
\left\langle\omega\partial_{p}s\right\rangle\cong\sum_{i=1}^{2}\left\langle\Omega_{i}\partial_{p}s\right\rangle\nabla\cdot\mathbf{v}_{i}=\left[\left\langle\Omega_{i}\partial_{p}s\right\rangle+\left\langle\Omega_{2}\partial_{p}s\right\rangle\frac{\nabla\cdot\mathbf{v}_{2}}{\nabla\cdot\mathbf{v}_{1}}\right]
$$

$$
\nabla\cdot\mathbf{v}_{1}\left\langle\omega\partial_{p}q\right\rangle\cong\sum_{i=1}^{2}\left\langle\Omega_{i}\partial_{p}q\right\rangle\nabla\cdot\mathbf{v}_{i}=\left[\left\langle\Omega_{i}\partial_{p}q\right\rangle+\left\langle\Omega_{2}\partial_{p}q\right\rangle\frac{\nabla\cdot\mathbf{v}_{2}}{\nabla\cdot\mathbf{v}_{1}}\right]
$$

$$
\nabla\cdot\mathbf{v}_{1}\left\langle\omega\partial_{p}h\right\rangle\cong\sum_{i=1}^{2}\left\langle\Omega_{i}\partial_{p}h\right\rangle\nabla\cdot\mathbf{v}_{i}=\left[\left\langle\Omega_{i}\partial_{p}h\right\rangle+\left\langle\Omega_{2}\partial_{p}h\right\rangle\frac{\nabla\cdot\mathbf{v}_{2}}{\nabla\cdot\mathbf{v}_{1}}\right]\nabla\cdot\mathbf{v}_{1}
$$

具体细节不讲了，代码已经开源，虽然是NCL和fortran的，找个机会给他转成python方便使用就行。

根据 Yu 和 Neelin (1997) 以及 Yu et al.(1998)，受 CQE 约束，与深对流（模式）相关的  柱积分水汽、干静能和湿静能量输送可近似为：

$$
\begin{aligned}&\left\langle\omega\partial_ps\right\rangle\cong\frac{\Delta p}{g}M_s\nabla\cdot\mathbf{v}_T\\&\left\langle\omega\partial_pq\right\rangle\cong-\frac{\Delta p}{g}M_q\nabla\cdot\mathbf{v}_T\\&\left\langle\omega\partial_ph\right\rangle\cong\frac{\Delta p}{g}M\nabla\cdot\mathbf{v}_T\end{aligned}
$$

## 结果

### 深对流和浅对流的作用

图一只考虑深对流模态时，对于GMS、GQS和GDS的贡献：

- 结果表明，整个热带海洋$$M_{s1}$$正值，在海温较高的地区幅度更大（图 1a）。

特别是，在印度洋-太平洋暖池上空发现了大片$$M_{s1}$$ 升高区域，最大值超过 800 $$J kg^{−1}$$，与最高海表温度一致。因为柱积分垂直干静能传输大约平衡了干静能量收支中的净热量源，所以 $$M_{s1}$$本质上可以作为**衡量深对流释放能量效率的指标**。换句话说，**$$M_{s1}$$ 越大，深对流从大气柱输出能量的效率就越高**

$$M_{q1}$$ 与SST之间存在类似的关系，表明更高的SST往往加强垂直水汽层结，通过边界层混合实现，导致$$M_{q1}$$的增加。

因为柱积分垂直水汽输送近似与水分收支中的总水汽汇大致平衡，可以作为**衡量深对流通过降水去除水汽效率**的指标，**$$M_{q1}$$ 越大，与深对流相关的降水越强**。

GMS 对SST 的依赖性比GDS 和GQS 更弱，这主要是由于低层湿度的增加（这往往会降低GMS）和对流顶部高度的增加（这往往会增强GMS）之间的实质性抵消（Chou et al.，2013）。

![深对流模态](https://files.mdnice.com/user/57394/cb098cf6-9b76-426d-95c9-c6b78d110ee9.png)

从图二可以发现，浅对流模态在冷舌区域更显著。

总之，深模式和浅模式之间的对比凸显了对流的垂直结构如何塑造湿静态能量传输，深对流倾向于通过输出湿静态能量来产生正 GMS，而浅对流倾向于通过输入湿静态能量来产生负 GMS。

![浅对流模态](https://files.mdnice.com/user/57394/129c11cf-f9a1-47fa-a8e1-cb88b5c3cb17.png)

图三显示了其联合的结果，具体来说，印太暖池上空较高的GMS值（30−120 $$J·kg^{−1}$$）强调了深对流通过垂直湿静能量输出的稳定作用，而副热带海洋和冷舌地区较低或负的GMS值表明浅层对流在促进近中性或不稳定条件下的重要作用.

![联合效应](https://files.mdnice.com/user/57394/fae05545-b849-4706-928a-5334f6aef9f9.png)

√- GDS和GQS无论是单独源自深模态还是同时源自两种模态，都与海温呈现出高度相关性（γ≥0.87），表明海温对热带大范围的气温和湿度廓线具有强烈的调节作用。

- 相比之下，它们的组合——GMS（对流强度的关键指标）和大气不稳定释放效率——受海温的直接影响较小，特别是当包括浅对流时。这一发现清楚地表明，浅对流过程与海表温度更加脱钩，因为这些过程主要由局部 边界层动力学或大规模下沉驱动，而不是由局部海表温度驱动。

![相关系数](https://files.mdnice.com/user/57394/82e53b89-8a51-4424-a769-1f2964060f86.png)

由于 GMS 决定了 MJO 的传播趋势（相速度），印度太平洋暖池之外的低 或负 GMS 表明这些地区的 MJO 活动有限，这强化了这样的观点：**暖池上空的强积云对流活动是驱动 MJO 的主要能源**。
在热带非洲、大西洋和南美洲观测到的 OLR 方差要弱得多，表明印度太平洋暖池之外的 MJO 对流活动有限，而证实了 GMS 和 MJO 之间的密切关系。

![](https://files.mdnice.com/user/57394/cea1819c-e033-4e04-a5b4-c9dc502a58ca.png)

## 总结

当单独与深对流模态相关时，GDS 和 GQS 与海表温度表现出很强的空间相干性，特别是在印度-太平洋暖池区域。这反应辐射对流平衡，海温对大气温度廓线的主要影响，以及通过表面湍流混合对大气水汽层化的主要影响。

相比之下，GMS（定义为GDS减去GQS）显示出更多的空间异质模式和与SST的相关性相对较弱，特别是当包括浅对流模态。这种独特的行为凸显了浅对流更加局域化和复杂的动态，它往往会通过增强低层水汽和促进湿静能量输入来破坏大气的稳定。
{% endraw %}
