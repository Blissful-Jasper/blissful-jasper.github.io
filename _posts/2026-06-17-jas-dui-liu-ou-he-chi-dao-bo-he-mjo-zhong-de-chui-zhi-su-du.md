---
layout: post
title: "JAS ｜ 对流耦合赤道波和 MJO 中的垂直速度剖面：波数-频率域中垂直速度剖面的新诊断"
date: 2026-06-17
categories: [文献阅读]
tags: ["JAS", "MJO", "赤道波动", "对流"]
excerpt: "开发了一种新的诊断框架，并将其应用于ERA-Interim，以定量评估波数-频率域中的垂直速度(Omega)剖面。热带海洋 剖面的前两个EOF-PC对定义了两个量：顶重比和倾斜率。顶重比和倾斜率分别定义为PC1和PC2的cospectrum和正交谱除以PC1的功率谱。它们代表了对流最大时 剖面的顶重…"
---
{% raw %}
> **原文**：Inoue, K., Adames, Á. F., & Yasunaga, K. (2020). Vertical Velocity Profiles in Convectively Coupled Equatorial Waves and MJO: New Diagnoses of Vertical Velocity Profiles in the Wavenumber–Frequency Domain. Journal of the Atmospheric Sciences, 77(6), 2139–2162. https://doi.org/10.1175/JAS-D-19-0209.1

## 摘要

开发了一种新的诊断框架，并将其应用于ERA-Interim，以定量评估波数-频率域中的垂直速度(Omega)剖面。热带海洋$$\omega$$剖面的前两个EOF-PC对定义了两个量：**顶重比和倾斜率**。顶重比和倾斜率分别定义为**PC1和PC2的cospectrum和正交谱除以PC1的功率谱**。它们代表了对流最大时$$\omega$$剖面的顶重程度，以及$$\omega$$剖面在波的时空演化中包含的倾斜度。

顶部-重量比显示，随着时间尺度(空间尺度)变长(更大)，$$\omega$$剖面变得更加顶部-重量。

MJO具有最重的顶部剖面，而向东的惯性重力波(EIG)和向西的惯性重力波(WIG)具有最多的底部重剖面。倾斜比表明，属于对流耦合重力波的Kelvin波、WIG波、EIG波和混合Rossby重力波(MRG波)在omega剖面上有明显的倾斜，而属于慢运动水汽模式的赤道Rossby(ER)波和MJO波的倾斜较小。还计算了每波的总湿稳定度(GMS)、云辐射反馈和有效GMS。顶重$$\omega$$分布最大的MJO表现出较高的GMS，但由于强的云辐射反馈，具有负的有效GMS。同样，ER波也表现出负的有效GMS，具有顶部重的$$\omega$$分布。这些结果可能表明，顶重$$\omega$$廓线通过强的云辐射反馈建立了更多的湿静态能量，因此，更有利于水汽模式的不稳定。

## 介绍

很大一部分热带云是在广泛的空间和时间尺度上组织在聚集系统中的。在日常到季节内时间尺度上，这些自聚集系统通常由包括对流耦合赤道波在内的热带波扰动组织和MJO。其中，赤道波动它们是Beta赤道平面浅水方程的线性独立模态。CCEW、TD型波动和MJO与热带气旋、极端降雨和洪水等高影响天气事件有关。它们还影响全球季风系统和ENSO等气候现象。

当然模式的一个难点是在一个GCM模式中模拟出所有的CCEWs和MJO，这可能表明CCEWs和MJO是不同的机制所调控，有利于一种类型波动的模式参数化方案可能不利于其他类型波动。

### 分类

基于动力场的水平结构，热带波动可以分为两种：
- 辐散型 - Kelvin, WIG, and EIG waves
- 旋转型 - ER, MRG, and TD-type waves

或者可以分为：

- 移动较快 - Kelvin, WIG, EIG, and MRG

- 移动较慢 - ER, TD-type waves, and MJO 

![](https://files.mdnice.com/user/57394/3b30ef86-0d41-4e2a-ab31-637cfc8de812.png)

### 理论研究

对流耦合波中对于kelvin波和WIG的机制已经进行了研究：

- (e.g., Mapes 2000; Khouider and Majda 2006; Raymond and Fuchs 2007; Kuang 2008b)

水汽模态主要提出用来评估MJO的基础机制：
- (e.g., Sobel and Gildor 2003; Fuchs and Raymond 2007; Raymond and Fuchs 2007; Sobel and Maloney 2013; Sugiyama  2009; Adames and Kim 2016; Fuchs and Raymond 2017)

在上面列出的所有理论文献中，该理论最重要的组成部分之一是**垂直速度（$$\omega$$）分布**，它与**潜热分布**密切相关。更具体地说，$$\omega$$廓线的两个特性至关重要：

- 1）随着高度的倾斜结构

- 2）$$\omega$$廓线的顶部重或底部重

一般来说，CC重力波模态具有明显的倾斜，而水汽模态具有垂直堆叠的剖面，倾斜结构是CC重力波不稳定和传播的关键(Mapes 2000; Khouider and Majda 2006; Kuang 2008b)。

许多观察研究还记录了CCEW成员中属于快速移动模式的倾斜结构：

- Kelvin waves (e.g., Straub and Kiladis 2002, 2003; Kiladis et al. 2009)
- WIG waves (e.g., Takayabu et al. 1996; Haertel and Kiladis 2004; Haertel et al. 2008; Kiladis et al. 2009; Inoue and Back 2015a; Sumi and Masunaga 2016, 2019)
- EIG waves (e.g., Kiladis et al. 2009),

- MRG waves (e.g., Liebmann and Hendon 1990; Takayabu and Nitta 1993; Kiladis et al. 2009).

移动较慢的水汽模态的不稳定性一般通过由称为总湿度稳定性（GMS）的量决定。

GMS代表通过**与湿对流相关的大规模环流输出湿静态能（SSE）的效率**(e.g., Neelin and Held 1987; Raymond et al. 2009).

- GMS的高值与有效输出MSG的对流系统有关，并且被认为**不利于水汽模态的增长**。

GMS的值主要取决于$$\omega$$廓线的形状(e.g., Sobel 2007; Raymond et al. 2009; Inoue and Back 2015a,b).，一般来说，头重脚轻的剖面与GMS的高值相关，而头轻脚重的剖面与GMS的低值相关。

因此，根据水汽模态理论，底部重、GMS低的$$\omega$$廓线可能更有利于水汽模式的生长。

此外，前人研究一方面认为具有大空间尺度的MJO可能更好地通过GMS的较低值来激发。然而，Sakaeda和Roundy（2016）在各种时间和空间尺度上分析了GMS，发现GMS的值与空间尺度之间没有这种关系。

因此，本文想回答的问题是：

- 1)哪些波浪的$$\omega$$剖面形状更重或更重？
- 2)哪种波在其时空演变中倾斜（或垂直堆叠）了$$\omega$$剖面？
- 3)快速移动模式和慢速移动模式之间$$\omega$$轮廓的倾斜量是否有任何区别？
- 4)$$\omega$$曲线的倾斜程度是否存在时间尺度依赖性？

### 时空傅里叶变换方法

- 1、从整个时间序列中，我们去除了用最小二乘法计算的年周期的时间平均值和三个前导谐波[即频率为1、2和3(365天)21的谐波]。
- 2)对于y 61⁄4 0(不在赤道上)，时间序列被分成赤道附近的反对称分量和对称分量AA(x，y，t)5[a(x，y，t)2 a(x，2y，t)]/2和As(x，y，t)5[a(x，y，t)1 a(x，2y，t)]/2，其中AA和AS分别是反对称分量和对称分量。
- 3)将时间序列细分为分段，分段长度为256天，重叠长度为77天，得到66个时间序列分段。
- 4)从每一段中去掉一个用最小二乘法计算的线性趋势。
- 5)时间序列段的边缘用余弦窗(又名Hann窗)逐渐变细，从两侧开始逐渐变细，长度为12天。
- 6)最后用方程计算了时空傅里叶变换。(3)对于每个纬度和时间序列分段。

### 区域傅里叶变换

 由于我们的主要兴趣之一是MJO，因此我们选择了暖池地区的地带区域，范围从60°E到180°，该sector之外的值被**替换为零**，并用汉恩窗口逐渐缩小该扇形的边缘，从每边开始逐渐缩小长度为10°，然后计算时空傅里叶变换。
 
 ### 波数频域中的分数量计算
 
 在这项研究中，我们主要研究了作为纬向波数和时间频率函数的分数。这些是以以下形式写成的：
 
![](https://files.mdnice.com/user/57394/b366bbd5-d7c3-44b2-9e9b-d724e5c4e649.png)
其中A和B是任意复数。

### top-heaviness 和 tilt ratios

定义了两个诊断量，用来评估热带波动垂直廓线的时空演变，定义为纬向波数和频率的函数。

首先，将$$\omega$$廓线通过EOF分解得到前两个模态以及对应的PC序列:

![](https://files.mdnice.com/user/57394/406a7ba2-58ff-4d1d-8ae3-ffe136c41054.png)

然后，对于PC序列应用傅里叶变换，

![](https://files.mdnice.com/user/57394/c690f22c-58d1-4cf0-a128-4761a4186ff3.png)

将复参数$$\tau$$定义为PC2和PC1的傅里叶系数之间的比率，或者在数学上，

![](https://files.mdnice.com/user/57394/586b8d45-e7bb-4b70-9491-7dbac891d197.png)

因为是在频域上进行比较，所以$$\tau$$具有实数和虚数两个部分,分别对应PC1和PC2的cospectrum and quadrature spectrum，

![](https://files.mdnice.com/user/57394/39c87598-cec1-48e9-a6a1-cbd8404ac7bf.png)

以上两个部分的物理意义为：
$$\tau_r$$代表当PC1（降水的良好代表）的幅度最大时，$$\omega$$剖面在对流最大值时的头重脚轻（或底重）程度;

$$\tau_i$$代表波中的倾斜$$\omega$$轮廓在其时空演变中包含多少。

下面，通过构建一个理想的时间序列PC1，展示以上两个参数的实际表现：

![](https://files.mdnice.com/user/57394/cb9b65c2-d29b-47ed-bf78-d97ba0d36e25.png)
- 随着倾斜比在顶重比固定的情况下（在图2的每一行中从左到右）减少，$$\omega$$剖面的高度时间结构变得更加垂直堆叠，但最大值的高度不会改变。

## 结论

主要研究了与水汽模态不稳定性相关的量：

1）GMS

2）云-辐射反馈

3）有效GMS

### 热带海洋上空ERA-I中的波信号

这里需要测试两个要素：

- 需要验证ECMWF模型是否模拟了所有热带波的信号，因为ERA-I中的$$\omega$$廓线受到模拟技巧能的强烈限制
- 还需要测试掩盖陆地数据是否会影响热带波的谱属性。

为了做到这些，我们对ERA-I中的预测数据中的OLR（或顶部热辐射）进行了光谱分析，并将其与观测OLR进行比较，并**在陆地上进行了零填充**

![](https://files.mdnice.com/user/57394/fe039dcc-60a1-45c9-af4d-20de7615dcdc.png)

可以从上图看出，总体上强度偏弱，该有的信号都有，kelvin波有点速度偏慢

### EOF-PC对解释的方差分数

![](https://files.mdnice.com/user/57394/9a7fd743-929d-4969-bb96-5d94af79dc2e.png)

### Top-heaviness and tilt ratios

总的来说， MJO具有最强的bottom-heavy的垂直廓线，这可能归因于MJO的空间尺度选择。

- ER和**低频Kelvin波也具有头重脚轻**的廓线廓，但不像MJO那么头重脚轻。

- Kelvin波的头重脚轻比例范围很广。高频凯尔文波（3-4天周期）的头重率接近0，而低频凯尔文波（10天周期或0.1 cpd）的头重率约为0.25。

- 0.25 cpd的高频Kelvin波和EIG波在其时空演变中具有最倾斜的$$\omega$$剖面，

这和kelvin波动垂直结构是对应上的，在垂向上比较倾斜。

---
（个人猜测：

有意思的是，低频kelvin波倾斜程度很大，但是top-heaviness比率又很低（对流最大时，呈现top-heavy的结构的程度，即第二斜压模的结构），而高频又相反。

所以说明kelvin波受第一斜压和第二斜压的共同作用影响，而且应该考虑把kelvin波的频率分开研究

看到下面，果然作者也提到了这一点：

Therefore, we recommend that the Kelvin wave be separated into a high-frequency and low-frequency component when investigated for its structures. The gradual changes in the top-heaviness and tilt ratios from the Kelvin wave to the MJO might indicate a continuum between the Kelvin wave and the MJO, as suggested by previous diagnostic studies (e.g., Roundy 2012a,b) and by a theoretical hypothesis (e.g., Adames et al. 2019).

---

![](https://files.mdnice.com/user/57394/8a365cb9-cc43-4414-b7d2-fe07059d61fd.png)

![](https://files.mdnice.com/user/57394/89b8aab1-f0a5-4f70-8b1a-306105ee00ee.png)

![](https://files.mdnice.com/user/57394/c4928bc3-5145-428d-b706-73d07ff1212a.png)

总而言之，当相为$$\pi$$时，MJO（图6a）、ER（图6 b）和低频Kelvin（图6c）波在对流最大值处具有头重脚轻的$$\omega$$剖面。上升峰值发生在400百帕左右的对流层上层。

- kelvin波的top-heaviness和tilts很广，高低频不一致。

### GMS, cloud–radiation feedback, and effective GMS

这里介绍了基于之前的水汽模态理论(e.g., Sobel and Gildor 2003; Fuchs and Raymond 2007;Raymond and Fuchs 2007; Sobel and Maloney 2013; Sugiyama 2009; Adames and Kim 2016; Fuchs and Raymond 2017)，一般具有三个重要的参数用来评估水汽模态的不稳定性：

1) the gross moist stability (GMS)

the (vertical) GMS can be defined：

![](https://files.mdnice.com/user/57394/b2c45d10-ba1b-430c-8775-6d0865b666d7.png)

s是干静能，h是湿静能=s+Lq

2) the cloud–radiation feedback

![](https://files.mdnice.com/user/57394/88baf456-d012-43c6-b1cc-046396574a48.png)

$$Q_R$$是柱积分的辐射加热率，估计为：**顶部净辐射（顶部热辐射加顶部太阳辐射）减去表面净辐射（表面热辐射加表面太阳辐射）**

3) the effective GMS

![](https://files.mdnice.com/user/57394/72eaeb12-8265-4032-82e5-3cbdd138e286.png)

- 有效GMS是GMS的衡量标准，包括云辐射反馈对水汽模态的影响

在后面的图中，将上面三个量用于频谱图中进行评估

![](https://files.mdnice.com/user/57394/b4abcd6a-c92e-4042-9823-3f2358bcd212.png)

- 在严格准平衡（SQE）的极限下，温度剖面迅速松弛回潮湿的绝热剖面，存在中性或轻微衰减模式，该模式与对流耦合凯尔文波具有许多共同特征(e.g., Emanuel et al. 1994; Neelin and Yu 1994).、
- 存在Kelvin波模态和水汽模态的混合体 Adames et al. (2019)

### Geographic variability of top-heaviness

$$\omega$$剖面的形状在不同的大洋盆地之间存在显着差异。具体来说，东太平洋和大西洋的气候态$$\omega$$剖面是底部重的，而包括西太平洋和印度洋在内的暖池地区的气候态$$\omega$$剖面是顶部重的(e.g., Back and  Bretherton 2006, 2009; Back et al. 2017)。

![](https://files.mdnice.com/user/57394/b3e40606-866a-45c2-badb-99d2cb2368c9.png)

为了分析不同垂直速度的区域效应，进行了区域谱的分析

![](https://files.mdnice.com/user/57394/1daab972-f50b-4bf8-8603-853899934725.png)

![](https://files.mdnice.com/user/57394/4aa02aa2-7fcb-486a-aaf7-e885309138bc.png)

- 从区域谱上可以看出，相比全球区域，在暖池区的垂直剖面倾斜程度更明显，这可能由于高top-heaviness的原因。

- 我们可以在区域的开尔文波中观察到GMS的明显高值信号，在区域GMS图中观察到MJO的明显高值信号。此外，由于ITCZ位置在暖池区域中围绕赤道更加对称，因此与图7a不同，图10a中没有反对称开尔文波信号。重力波模态整体上展示出正的有效GMS，而水汽模态呈现负的GMS，暗示两者不同的不稳定机制。

总的来说，垂直速度的区域变率不影响主要得结论。

## 讨论

总体上工作很自洽，但是需要注意的是，**1、以上的分析前提是保真的模拟出CCEWs和MJO的信号**。但是！，ERA-I降水数据是具有明显的系统性偏差的，相比观测来说，其季节积分显著低估了CCEW和MJO的变化(e.g., Bechtold et al. 2008)。

所以，**2、目前尚不清楚本文的结果在多大程度上受到ERA-I数据集中热带波变率的系统低估的污染**。这是对于结论的慎重的地方。这可以通过ERA-5和MERRA-2数据来对比一下。

此外，**3、以上诊断方法的前提假设是每一个波动信号中PC1-PC2的相位关系都是锁定的**，但是在现实情况，这是不合理的。每个波可能有不同的垂直结构，以及不同的位相关系。

最后，**4、以上分析是独立于每一个事件的强度的。** 这可能会导致与传统的复合分析的差异。一般来说，用合成分析提取的结构主要反映了强幅度事件的特征。相比之下，在傅里叶空间中计算的头重率和倾斜比与事件的幅度无关，因此每个单独事件的加权均匀，无论其幅度如何。

### Top-heaviness and the instability of moisture modes

- 头重脚轻的系统输入对流层中层低MSE的空气，输出对流层上层高MSE的空气，导致GMS值较高。

- 相比之下，底部重系统输入对流层下层的高MSE空气，并输出对流层中层的低MSE空气，导致GMS值较低。

因此，从GMS的角度来看，底部重系统更有利于MSE的建立，从而更有利于水汽模态

- 头重脚轻的系统，与高比例的层云(e.g., Schumacher et al. 2004)，可能具有强烈的温室效应，减少进入太空的辐射冷却。这种辐射加热异常有效地充当了MSE的能量来源。

- 拥有少量层云的底部厚重系统可能不会产生如此强烈的温室效应，从而允许辐射逸出到太空中。

因此，从云-辐射反馈的角度来看，头重脚轻的系统可能更有利于水汽模态的生长

![](https://files.mdnice.com/user/57394/3dfa11b4-7893-43be-9a83-9481f4f6ecbc.png)

### Interpretation of tilts in CC gravity waves

CC重力波中的倾斜结构可以被解释为对流和对流抑制机制两者之间耦合的表现。

对流抑制机制包括：
- 对流抑制 - CIN  (e.g., Raymond and Fuchs 2007)
- 中层饱和亏欠 - midtropospheric saturation deficit(e.g., Kuang 2008b).

这种耦合调节了从浅层对流到深层对流的转变，使暖异常和正加热之间的关系同相。这种**同相关系--热变得热，冷变得冷--导致了CC重力波的不稳定性**。如果没有倾斜结构，**温暖异常就会与正加热异相，从而抑制温度异常**。

以上结论可以从两个理论对比研究中证实清晰的重要性：Fuchs and Raymond (2007) 和（Raymond and Fuchs 2007)，两个研究中只有对流参数化方案不同，但是，RF-07产生具有倾斜结构的不稳定CC重力波模式，而FR-07中的CC重力波模式垂直堆叠和衰减。

## 总结

在底部重的系统中，GMS产生的衰减效应很小，但云辐射反馈产生的放大效应也很小。相比之下，在头重脚轻的系统中，GMS产生的衰减效应很大，但云辐射反馈产生的放大效应也很大。

我们假设云辐射反馈的影响通常超过GMS的影响，因此，由于**层云而具有更强云辐射反馈的头重脚轻的$$\omega$$剖面变得更有利于水汽模态的增长**。这与传统思维形成鲜明对比，传统思维认为底部重、GMS低的$$\omega$$剖面更适合水汽模态的增长。
{% endraw %}
