---
layout: post
title: "JAMS ｜ 总湿稳定度机制"
date: 2026-06-17
categories: [文献阅读]
tags: ["JAS", "GMS", "湿静能", "降水"]
excerpt: "总湿稳定性将大气对流区域的湿熵或湿静态能的净侧向流出与该区域对流强度的某种测量联系起来。如果总湿度稳定性可以预测为当地环境条件的函数，那么它就成为了解大规模流如何控制对流的关键因素。 涉及到的几个项目： 对流质量通量 位温通量散度的垂直积分 水汽辐合的垂直积分 GMS是湿绝热过程中保存的某些强度量的…"
---
{% raw %}
> **原文**：Raymond, D. J., Sessions, S. L., Sobel, A. H., & Fuchs, Ž. (2009). The Mechanics of Gross Moist Stability. Journal of Advances in Modeling Earth Systems, 1(3), JAMES.2009.1.9. https://doi.org/10.3894/JAMES.2009.1.9

## 摘要

总湿稳定性将大气对流区域的湿熵或湿静态能的净侧向流出与该区域对流强度的某种测量联系起来。如果总湿度稳定性可以预测为当地环境条件的函数，那么它就成为了解大规模流如何控制对流的关键因素。

涉及到的几个项目：

- 对流质量通量 
- 位温通量散度的垂直积分
- 水汽辐合的垂直积分
- 湿静能
- 有效位温
- 比湿熵

![](https://files.mdnice.com/user/57394/63a1bf5a-5991-49ad-a8a1-68b2258415c5.png)

## 介绍

GMS是湿绝热过程中保存的某些强度量的垂直积分水平散度的比率，是单位面积湿对流强度的衡量标准。

使用了不同的对流强度测量方法，包括单位面积的对流质量通量（Neelin and Held 1987）、位温通量的垂直积分散度(Fuchs and Raymond 2007)、水蒸气垂直积分辐合(Raymond et al. 2007).

## 动机和定义

GMS在对流和对流强迫中很重要，让我们考虑在压力坐标中的特定湿熵s和总云水混合比（蒸汽加平流凝结物）r的垂直积分守恒方程，用方括号表示对流层上的垂直压力积分：

![](https://files.mdnice.com/user/57394/57422382-3805-489a-92a9-47007f14df5f.png)

![](https://files.mdnice.com/user/57394/3255748c-3c83-4145-b2b4-b0db684977f4.png)

$$V$$是水平风场，$$F_s$$是湿熵通量，$$R$$是由于辐射冷却而导致的熵汇的压力积分，$$E$$和$$P$$是表面蒸发率和降水率.

在每种情况下，我们都假设表面和对流层顶的压力垂直速度为零，因此$$[\partial \omega s /\partial p = 0]$$, Raymond et al. (2007)定义了GMS的一个特殊版本，表示为归一化总湿稳定性:

![](https://files.mdnice.com/user/57394/9610a43a-f914-4da1-a3c8-bbe913cf6f06.png)

在一个稳定状态下，净降水量$$P$$ - $$E$$ 与 强迫$$F_s$$-$$R$$成正比，NGMS越小，比例常数越大。

![](https://files.mdnice.com/user/57394/379910ce-4478-4989-a99b-6aa1872bcf16.png)

以上公式左边表示： **净降水**，$$F_S -R$$是熵强迫

表面热量和水汽通量越强，其熵强迫越大，海洋上的热量和水汽通量越高，其结果是海表面温度（CST）越高，表面风越强。同样，**如果辐射冷却因对流层中上层的层云量或湿度增加而减少，则强迫也会增加**。

水汽增加和不稳定性减少是热带地区对流活跃地区的特征，当这些条件保持时，对于给定的熵强迫，会产生更多的降雨。

这里将NGMS分为两个部分：

$$
\left[\nabla\!\cdot\!\left(s\nabla\right)\right]=\left[\mathbf{v}\!\cdot\!\nabla\!s\right]+\left[s\nabla\!\cdot\!\mathbf{v}\right].
$$

$$
\nabla\cdot{\bf v}+\frac{\partial\omega}{\partial p}=0
$$

同时加上压力坐标系下的连续性方程，并进行垂直积分$$[s\nabla \cdot \mathbf{v}]=[\omega(\partial s/\partial p)]$$，得到

$$
\Gamma_{R}\,=\,\Gamma_{H}+\,\Gamma_{V}
$$

其中：

$$
\Gamma_{H}=-\;\frac{T_{R}[{\bf v}\!\cdot\!{\bf V}s]}{L[{\bf V}\!\cdot\!(r{\bf v})]}
$$

$$
\Gamma_{V}=-\,\frac{T_{R}[\omega(\partial s/\partial p)]}{L[\nabla\!\cdot\!(r\mathbf{v})]}\,.
$$

以上两个可以当作是水平和垂直平流分量，在确定湿静能分布方面有重要的作用。

Back and Bretherton (2006)结果表明，东太平洋热带辐合区的垂直平流项趋于负值，而西太平洋暖池区的垂直平流项趋于正值，反映了两个区域垂直速度垂直廓线的系统差异.

大规模模型中不同的积云参数化方案可能会无意中导致GMS的值，从而排除或过度强调某些过程。调整这些方案以重现热带环境中GMS的实际模式，应该对提高热带地区大规模模式预报的质量大有帮助。

## 理论基础

在本节中，我们介绍了计算和测量NGMS的各种方法。在大多数情况下，需要执行一定量的平均值才能得到NGMS的稳定估计。然而，必须小心进行平均，以便平均量具有物理意义。此外，还讨论了NGMS定义中使用的准守恒热力学量的各种选择的优点和缺点。

$$
\frac{\partial[s]}{\partial t}+\nabla\!\cdot\![{\bf v}s]=F_{s}-R
$$

上述方程的右边包括所有非等熵过程，其中最突出的是热辐射和太阳辐射的释放和吸收，以及热量和水汽从表面扩散到大气中。

一种不可忽视的部分是熵的不可逆性，Pauluis and Held (2002a)发现这种效应的主要机制是不可逆的相变和水蒸气的扩散，摩擦耗散起着相对较小的作用。

湿熵：
- 在一个缓慢、湿，且干绝热过程中是守恒的

湿静能：
- 非守恒的，取决于静力近似，在应用于快速、加速的气团时，静力近似不完全有效

---

实际上，在大气中的潮绝热运动中，湿静能的非守恒相对较小，并且湿熵和湿静能收支之间的差异通常可以忽略不计。

### NGMS over a region

为什么要计算在一个区域内的NGMS：
- 当根据单个积云的快照计算时，NGMS是毫无意义的，因为这种规模上的信息量和水汽的辐散通量非常嘈杂。

如上所述，唯一有用的方法是分别对分子和分母进行平均：

$$
\left[\overline{\nabla\cdot(s v)}\right]={\frac{1}{A}}[\int_{\partial A}\nabla\cdot(s v)\cdot d A]={\frac{1}{A}}[\oint_{\partial A}s v\cdot n d l]
$$

其水汽部分可以用于定义区域A上有意义的平均NGMS：

$$
\overline{{{he}}}=-\,\frac{[T_{R}\oint_{\partial A}s v\cdot n d l]}{[L\oint_{\partial A}r v\cdot n d l]}
$$

这里可以将S分为平均和扰动项，且$$\overline{{{\Gamma_{R}}}}$$可以分为对称和反对称部分：$$\overline{{{\Gamma_{R}}}} = \overline{{{\Gamma_{S}}}}+\overline{{{\Gamma_{A}}}}$$

通过使用连续方程，

$$
\begin{array}{l}{\mathbf{s}}={\tilde{\mathbf{s}}}+{\mathbf{s}}^{*}\\\mathbf{\nabla}\cdot\mathbf{v}+{\frac{\partial\mathbf{\omega}}{\partial\mathbf{p}}}=\mathbf{0}\end{array}
$$

再进行积分，可以得到：

$$
\bar{\Gamma}_{S}=-A T_{R}\left[\bar{\omega}\frac{\partial\tilde{s}}{\partial\dot{p}}\right]\Big/\left[L\oint_{\partial A}r{\bf v\cdot n}d l\right]
$$

这里，$$\overline{\omega}$$是区域A平均的结果，表示区域A内平均的压力垂直速度，$$\partial \overline{\omega} /\partial p$$通过连续性方程得到，

$$
{\frac{\partial \overline{\omega}}{\partial p}}=-{\frac{1}{A}}\oint_{\partial A}v\cdot n d l
$$

也就是说，即使$$\overline{\omega}$$是区域A平均的结果，但是它实际上是通过水平速度得到的。

这里，$$\overline{\Gamma}_S$$ 物理意义类似为：NGMS的非平均**垂直平流项**， $${\Gamma}_V$$

另一个分量的计算是类似的：

$$
\bar{\Gamma}_{A}=-\left[T_{R}\oint_{\partial A}s^{*}{\bf v\cdot n}d l\right]\Big/\left[L\oint_{\partial A}r{\bf v\cdot n}d l\right].
$$

该项通常代表通风的影响，在许多情况下类似于非平均的**水平平流项**。

以上两个分量在计算一些扰动时非常有用，比如说热带气旋，因为这些扰动往往是移动的，可以将$$V$$定义为相对于随扰动移动的参考系。

### NGMS in models

在大尺度模式中，风场和热力场通过有限网格分辨率有效地进行低通滤波。通过角括号定义这种低通过滤，可以将熵和速度分成滤波部分和剩余部分：

$$
s= \langle s \rangle + s^{\prime}
$$

$$
\bf v= \langle \bf v \rangle + \bf v^{\prime}
$$

$$
<\!\!\nabla\cdot(s{\bf v})\!\!>\;=\;\nabla\cdot(<\!\!s\!><\!\!{\bf v}\!\!>)\,+\,\nabla\cdot<\!\!s^{\prime}{\bf v}^{\prime}\!\!>,
$$

$$<\!s^{\prime}\!<\!\!\mathbf{v}\!>\;=\;0$$ 

在现实中通常可以忽略：$$\nabla \cdot <s^{\prime} \bf v^{\prime}>$$

## GMS 和环境条件

### Neelin-Held (1987) model

- 2层模型
- 在固定的海-气温度差和相对湿度的假设下，**SST决定了对流层低层的湿静能**
- 用来揭示对流对SST的敏感性： 
  - 可以用来揭示气候态 ，但是由于它无法解释在SST升高区域的对流-降水的高变率，所以不支持day-to-day

### Raymond (2000) hypothesis
- 假设： 温暖热带海洋上的降水仅是柱相对湿度（column relative humidity）或饱和率（saturation fraction，SF）（可降水量除以饱和可降水量）的函数，为降水强迫提供了替代模型。鉴于这一假设，降水强迫问题就归结为理解饱和率的定律。

个人猜测就是说：将饱和率与降水直接挂钩，而饱和率在对流参数化方案里是重要的。

- 平均降水率对对流层湿度有很强的敏感性 (Lucas et al. 2000; Derbyshire et al. 2004; Raymond and Zeng 2005)

![](https://files.mdnice.com/user/57394/fd30c5b5-1df7-49cb-acf6-05cc72a73986.png)

- 对于温暖热带海洋上深对流大规模变化，可以公平地说，SF的变化是降水率变化的主要因素。

### Boundary layer quasi-equilibrium

然而，上述结果几乎没有提供对NGMS的过程的物理见解，Raymond边界层准平衡（BLQ）模型揭示了这个问题。在 Raymond (1995) 和 Emanuel (1995) 的研究中，边界层保持在对流边缘，这是因为表面潜热和感热通量之间的平衡一方面增加了边界层的湿熵，另一方面对流下沉气流、清澈空气被夹带入边界层以及直接辐射冷却减少了边界层的湿熵。

![](https://files.mdnice.com/user/57394/d0d7243a-62af-45c7-834b-0aa94b3b27b6.png)

- SF + 表面风速 + 表面热&水汽通量
- 柱稳定性：CIN 或者CAPE

最近的工作表明，BLQ不适用于某些快速移动的扰动，例如对流耦合的赤道kelvin波。这可能存在另一种对流强迫机制，它不那么的强烈的依赖于饱和率SF。

### Transient flows

如果降水率和对流层湿度随着时间而变化，那么我们需要考虑NGMS也在变化的可能性。

- if precipitation rate & tropospheric humidity = F(t) -->  NGMS= f(t)

![](https://files.mdnice.com/user/57394/ec66e1d8-4828-4a0f-b7ab-272372b6ad88.png)
- 阶段1：新生成的局地对流，其周围发生补偿的下沉气流
- 阶段2：补偿下沉信号以重力波的速度快速向外移动，垂直尺度等于对流的速度，已穿过控制体积的墙。

这意味着与对流辐散辐合相关的侧向流现在穿透了控制体积壁。

- 阶段3：辐合和辐散流以及来自对流的出流都已到达体积的外墙，并且体积的内部接近统计稳定状态

---
真够抽象的，要是有个动画展示就好了，，

![](https://files.mdnice.com/user/57394/797cfe2f-dee7-47c7-b473-40883f117ee5.png)

上图显示了热带地区典型的湿熵廓线，以及分别代表对流和层状条件的质量通量廓线。

需要了解到的物理概念是：

- 在对流云case中，$$-\overline{\omega}$$在对流层低层通常是最大的，因为$$\partial\widetilde{s}/\partial p>0$$, 这意味着$$\mathrm{:}\left[\bar{\omega}(\partial\tilde{s}/\partial p)\right]<0,$$ 那么表明：侧向流将熵输入到包含对流的控制体积中，NGMS为负。

- 在层云case中，$$-\overline{\omega}$$在对流层高层最大，因为$$\partial\widetilde{s}/\partial p<0$$, 这意味着NGMS在这在情况下是正的，侧向气流输出熵。

因此，**假设温度分布保持不变**，对流降水（）往往会增加嵌入其中的柱的饱和分数SF，而层状降水往往会降低饱和分数SF。

### Multiple equilibria

Raymond（2000）展示了在GMS正的情况下，对流活跃地区的降水将如何演变。

![](https://files.mdnice.com/user/57394/db724dc5-3075-45f8-a14d-3d727e8d057a.png)

- 湿熵输入，NGMS <0； 湿熵输出，NGMS>0.

与层状机制相比**，对流机制往往与更小的饱和分数SF相关，并且被证明输入湿熵，因此表现出负GMS**。层状机制表现出相反的行为。

![](https://files.mdnice.com/user/57394/14ed5fc9-c005-417c-bc44-e096a314438b.png)

上图 显示了**随着饱和分数增加**而**从负变为正的NGMS**的存在

- 饱和deficit , key parameter

## GMS 与 大尺度环流

这里介绍了包括ITCZ、统计准平衡模型，但是我先只看我关心的kelvin波和水汽模态。

统计准平衡模型具有这样的特征：**与其假设的第一斜压模结构不一致的垂直结构被迅速衰减**，因此无法替代这种垂直结构是固有特征的扰动。但是不得不说Emanuel这位巨佬的牛比，在哪都有他的身影。niubi

### Moisture and Kelvin modes

在对流耦合波动的模型中，对流是由对流抑制convective inhibition 或者对流有效位能集中在对流层下层，所控制。相关研究为：Mapes (2000)、Majda and Shefter (2001a,b), Majda et al. (2004), Khouider and Majda (2006, 2007, 2008), Kuang (2008a,b), Andersen and Kuang (2008)

这在模型产生的不稳定波动，**呈现出第一斜压和第二斜压模结合的垂直结构**。

Sobel等人（2001）以及Fuchs和Raymond（2002，2005）的简化模型预测了一种不同类型的模式。在这些模型中，降水量由对流层饱和分数SF控制。在没有表面平均风或云-辐散相互作用的情况下，当GMS为负时，会形成具有相对较小尺度选择的静止不稳定模态。如果施加表面东风，WISHE机制会导致向东传播，较长的波长模式传播得更快。随着经向水汽梯度，这些模态对于弱正GMS变得不稳定。对于这在水汽在动力学中占据重要作用的杯称为：水汽模态。

Raymond and Fuchs (2007)拓展了Fuchs and Raymond (2007)的模型，通过一个额外控制对流抑制的参数：

$$
\begin{array}{l}\frac{d^{2}w(z)}{d z^{2}}+m^{2}w(z)=\frac{k^{2}}{\omega^{2}}\,S_{B}(z),\\b=(i/\omega)\bigl(S_{B}-\Gamma_{B}w\bigr),\\e=(i/\omega)(S_{E}-\Gamma_{E}w),\end{array}
$$

其中，$$\;m=\pi/h,$$ h是对流层高度，B是下面由对流闭合确定的一个常数。对流闭合条件为：

$$
\begin{array}{l}\int_{0}^{h}S_{B}d z=B\\=\alpha\int_{0}^{h}q(z)\,d z+\mu_{C I N}(e_{s}-e_{t})\end{array}
$$

后面的没看懂，一堆公式推导。

### GMS和MJO

模拟的一个有趣特征是，这些线内强对流的存在与负NGMS的发展相一致。说明MJO至少是一个水汽模态

![](https://files.mdnice.com/user/57394/a01d96b0-9115-46fc-a0c5-08adb9b25378.png)

## 总结

1、GMS的定义与计算

GMS描述了大气对流区域中湿熵或湿静能的净侧向流出与对流强度之间的关系。文章详细比较了GMS的不同定义方式，并指出从观测和模型中计算GMS时需注意的复杂性。

2、GMS的理论模型

作者综述了多种理论，解释GMS如何由局地环境条件（如温度、湿度廓线）决定，并强调其对理解大尺度流场调控对流的关键作用。

- 负的GMS源于净对流或者说底部重的垂直质量通量廓线，而正的GMS与顶部重的层云质量通量廓线有关。

3、GMS在热带环流中的作用

作为对流-环流耦合的核心参数，GMS影响热带辐合带（ITCZ）和季风系统的动力学。
特别讨论了负GMS的可能效应：**当GMS为负时，可能促进热带扰动（赤道波）的发展**。

- 最有趣的结果是对流耦合重力波传播速度（或等效深度）的平方与GMS成正比

4、应用与意义

研究GMS有助于改进气候模型中对流参数化方案，并深化对热带气候变率（如MJO、ENSO）机制的理解[1]。
{% endraw %}
