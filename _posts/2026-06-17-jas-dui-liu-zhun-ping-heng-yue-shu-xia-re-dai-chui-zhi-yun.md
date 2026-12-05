---
layout: post
title: "JAS ｜ 对流准平衡约束下热带垂直运动的求解"
date: 2026-06-17
categories: [文献阅读]
tags: ["JAS", "对流", "赤道波动", "湿静能"]
excerpt: "提出了一种新的热带对流（垂直运动）解法，将深层模式（第一模态）和浅层模式（第二模态）结合，并在对流准平衡（CQE）约束下进行分析。在CQE假设下，热带对流的垂直运动 可被分解为高度相关变量 与空间相关变量 的乘积，其中高度依赖的部分受湿静能（MSE）或干静能（DSE）扰动的约束，具体取决于大气柱是上…"
---
{% raw %}
> **原文**：Dang, D.-P., Yu, J.-Y., 2024. Solutions for Tropical Vertical Motion under Convective Quasi-Equilibrium Constraints. Journal of the Atmospheric Sciences 81, 1371–1381. https://doi.org/10.1175/JAS-D-23-0218.1

## 摘要Solutions for Tropical Vertical Motion under Convective Quasi-Equilibrium Constraints

提出了一种新的热带对流（垂直运动）解法，将深层模式（第一模态）和浅层模式（第二模态）结合，并在对流准平衡（CQE）约束下进行分析。在CQE假设下，热带对流的垂直运动$$\omega( p , x , y)$$
可被分解为高度相关变量$$\Omega_i(p)$$与空间相关变量$$\nabla \cdot \mathbf{v}_{i}(x, y)$$ 的乘积，其中高度依赖的部分受湿静能（MSE）或干静能（DSE）扰动的约束，具体取决于大气柱是上升还是下降运动主导。

研究进一步评估了深层和浅层对流模式在水汽和静能输送中的作用，并与欧洲中期天气预报中心（ECMWF）的重分析数据进行对比。结果表明，深层模式的水汽输送与观测的空间分布相似，但在东太平洋辐合带（EPCZ）和冷舌区域存在显著的低估，其中浅层模式的贡献可达总水汽输送的25%。相比之下，深层模式的MSE输送表现较差，特别是在EPCZ区域，观测数据显示MSE输送为负，而深层模式预测为正。考虑浅层模式的贡献可以显著改善这一缺陷，因为浅层模式更好地再现了EPCZ区域上升运动的底部重结构。该研究还表明，这一改进适用于几乎整个热带地区，尽管远离辐合带时，相关性略有下降。

## 介绍

潜热释放被认为是热带扰动（如热带低压、对流耦合赤道波和马登-朱利安振荡等）能量的主要来源（Sobel et al. 2014；Feng et al. 2020a,b；Mayta and Adames 2023；Tsai and Yu 2023）。

根据天气雷达观测，Houze（1989）和Johnson等（1999）发现，热带地区主要有两种类型的对流，即**深对流和浅对流**。深对流根据其结构可进一步分为“顶部重（top-heavy）”（如积雨云）和“底部重”（bottom-heavy）（如积云），这两类对流在对流层中具有统一的垂直运动方向。

而浅对流则可分为“正向”（如trade cumulus clouds）和“负向”（如层云），其特征为对流层上下部分的垂直运动方向相反。基于再分析大气数据的观测研究表明，对流的能量输送可能对对流的结构敏感（Back and Bretherton 2006；Bui et al. 2016；Chen et al. 2016；Chen and Yu 2021）。

对于深对流，顶部重的对流通过向外输送湿静能（MSE）来稳定大气，而底部重的对流则通过向内输入MSE来造成大气的不稳定。

对于浅对流，正向对流通过输入MSE来破坏大气稳定性，而负向对流则通过输出MSE来稳定大气。Chen and Yu（2021）最近指出，浅对流在充电和放电大气方面可能发挥着不可忽视的作用，尤其是在深层对流受到抑制的地区（例如东太平洋、热带辐合带边缘和冷舌区域）。

在简单的大气模式中，复杂的积云对流过程往往通过假定一个可以直接或间接与下垫面海温异常(Gill 1980; Lindzen and Nigam 1987; Neelin and Held 1987)或边界层(Wang and Li 1993; Raymond and Zeng 2005; Li and Titi 2016; Fan and Dommenget 2021)相联系的加热(或强迫)来大大简化。

从另一个角度来看，Yu和Neelin ( 1997 )采用了一个理想化的对流准平衡( CQE )假设，即在一个线性化的原始方程模型中，上升气块中的温度和湿度扰动遵循湿绝热(即MSE扰动的守恒性)，以获得热带气流的简单解析解。在这个CQE假设下，热带流可以分解为由热力学约束决定的垂直结构和类似于浅水方程的水平结构，而湿赤道波的相速度(或等效深度)由"总湿稳定度"决定( Yu et al.1998)。通过加入边界层和辐射参数化，Neelin和Zeng ( 2000 )， Zeng等( 2000 )将该CQE模式进一步细化为中等复杂程度的准平衡热带环流模式( QTCM )，以弥合GCM与简单大气模式之间的鸿沟。

浅对流(第二斜压模态)在激发和预处理大尺度热带湿扰动中的重要作用，包括对流耦合赤道波( CCEWs )和MJO ，已经在简单或理论模式研究中得到证实(Khouider and Majda 2007; Mapes 2000; Zhang et al. 2020)。

本研究扩展了Yu and Neelin ( 1997 )的早期工作，重新构造热带对流(垂直运动)的解，包括对流的第一(深)和第二(浅)模态，并受各种CQE约束。

## 数据

利用ECMWF中期计划( Dee et al 2011)的大气再分析产品作为观测参考，推导了CQE约束下热带对流(垂直运动)的解，并评估了深浅模态在水汽和能量输送中的作用。

### 方法：对流准平衡近似

受CQE约束的热带垂直运动可近似为：

$$
\omega(p, x, y)=\Omega(p) \nabla \cdot \mathbf{v}_{T}(x, y)
$$

- 其中$$\Omega ( Pa )$$，定义为负值,描述了对流的垂直结构和强度;

- $$\mathbf{v}_{T}(m s^{-1}; vector)$$ 表示斜压风矢量由斜压梯度驱动，归因于湿对流调整的作用。

- $$\nabla \cdot\mathbf{v}_{T}$$描绘了上升区和下降区的空间分布。,其正（负）表示向上(向下)运动。

由于最近的研究表明：除了公认的深对流外，浅对流在输送大气MSE中的重要性。
在本研究中，我们包括对流的第一(深)和第二(浅)斜压模态，并重新构造了方程。

$$
\omega(x,\,y,\,p)\cong\sum_{i=1}^{2}\omega_{i}(x,\,y,\,p)=\sum_{i=1}^{2}\Omega_{i}(p)\nabla\!\cdot\!\mathbf{v}_{i}(x,\,y),
$$

其中，

$$
\begin{array}{l}\Omega_{i}(p)=\int_{p_{0}}^{p}[A_{i}^{+}(\grave{p})-\widehat{A_{i}^{+}}]\,d\grave{p};\quad i=1,\,2,\\A_{i}^{\,+}(p)=\kappa\!\!\int_{p_{0}}^{p}A_{i}(\grave{p})\,d\ln\grave{p}\,;\quad i=1,\,2,\\\widehat{A_{i}^{+}}(p)=\Delta p_{t}^{-1}\int_{p_{0}}^{p}A_{i}^{+}(\grave{p})\;d\grave{p};\quad i=1,2.\end{array}
$$

以上是由$$A_{i}$$廓线计算得到的一组积分函数，其中$$A_{i}$$描述了受第$${i}$$个对流模态约束的温度扰动廓线。

- $$\kappa=R/C_p$$表示常压下大气气体常数R与热容$$C_p$$的比值

- $$\Delta p_{t}=p_0- p_t$$是对流的深度,用$$p_0$$和$$p_t$$表示表面浮力和中性浮力。中性浮力层$$p_t$$定义为从边界层中上升的空气团的湿绝热线失去浮力的程度，$$p_0$$为1000hPa

- $$\Omega_i(p)$$描述了由$$A_i$$剖面计算得到的与对流第$$i$$模态相关的垂直结构

- $$\nabla\!\cdot\!\mathbf{v}_{i}(s^{-1})$$,通过将垂直运动$$\omega$$剖面投影到相应的$$\Omega_i$$剖面上，并通过后者的方差重新rescaled得到,如下所示：

$$
\nabla\!\cdot\!{\bf v}_{i}(x,\,y)=\frac{\int_{p_{t}}^{p_{0}}\omega(p,\,x,\,y)\!\cdot\!\Omega_{i}(p)d p}{\int_{p_{t}}^{p_{0}}\Omega_{i}^{2}(p)d p};\quad i=1,\,2.
$$

### 深对流和浅对流的A廓线

对于第一个斜压(深)模态，我们让A廓线沿着云底$$p_b$$以下的干对流层(即DSE扰动的守恒性)和从$$p_b$$b开始的湿对流层(即MSE扰动的守恒性)，通常定义在抬升凝结层( LCL )到中性浮力层( $$p_t$$ )。

$$
\begin{array}{l}A_{1}(p)=(1\,+\,\gamma_{b})^{-1}\biggl(\frac{p}{p_{b}}\biggr)^{\kappa},\quad p_{0}\,\geq\,p\,\geq\,p_{b},\\A_{1}(p)=(1\,+\,\gamma)^{-1}\,\times\,\exp\Biggl[-\kappa\int_{p}^{p_{b}}(1\,+\,\gamma)^{-1}\ d\ln\,\grave{p}\Biggr],\\{p}_b\,\ge \,p\,\ge \,p_t,\end{array}
$$

其中，$$A_1$$描述受对流第一斜压模态约束的温度扰动廓线

- $$\gamma=d q_{s a t}/d T$$

- $$q_{sat}$$是饱和比湿，由克劳修斯- Clapeyron方程控制。

对于第二个斜压(浅)模态，在保持$$p_b$$以下$$A$$廓线不变的情况下，我们让$$A$$廓线的下半部分遵循湿对流层，而$$A$$廓线的上半部分遵循干对流层，并且在干对流层的前面加上一个负号来表示辐射冷却在晴空大气柱中的主导地位:

$$
\begin{aligned}
 & A_2(p)=(1+\left.\gamma_b\right)^{-1}\left(\frac{p}{p_b}\right)^{\kappa},\quad p_0\geq p\geq p_b, \\
 & A_2(p)=(1+\gamma)^{-1}\times\exp[-\kappa\int_p^{p_b}(1+\gamma)^{-1}d\ln p], \\
 & p_b\geq p\geq p_m, \\
 & A_2(p)=-(1+\gamma_b)^{-1}\left(\frac{p}{p_b}\right)^k,\quad p_m\geq p\geq p_t,
\end{aligned}
$$

其中，$$m$$表示对流层中层。这里，$$p_m = (p_0 + p_t)/2$$ ,$$p_b = 950hPa$$

## 结果

### 第$$i$$个对流模态约束下的温度扰动廓线，对流的垂直结构和强度的廓线

展示了变量的垂直结构，下标1，2分别表示第一和第二模态
- 与深模态相关的温度扰动在整个对流层都是正的，在225hPa左右达到最大值，并随着高度的进一步增加而开始减小(图1a )
- 与浅薄模态相关的温度扰动在对流层低层为正，而在高层为负(图1b )
- $$\Omega_1$$剖面表现出典型的第一斜压结构，在整个对流层中具有相同的符号
- $$\Omega_2$$显示了第二个斜压结构，对流层低层和高层的符号相反(图1f )。

![](https://files.mdnice.com/user/57394/fc1de0e9-9d25-46ae-bfde-fcadbf8757d0.png)

由ECMWF再分析资料估算的中性浮力位$$p_t$$的空间气候态分布表明，$$p_t$$值在热带辐合带( ITCZs )内一般较小，而在其他地方较大(图2 )。
分布图表明：

- 下垫面海表温度( SST )分布对中性浮力水平具有强烈的调制作用，这与前人的研究结果一致(Yu et al. 1998; Zhao et al. 2020).

![](https://files.mdnice.com/user/57394/10454373-51d8-4ad4-b9b8-2b33b9d483fe.png)

## 上升区和下沉区的空间分布

图3展示了$$\nabla \cdot {\bf v}_{1}$$ 和$$\nabla \cdot {\bf v}_{2}$$的空间气候态模式

由于$$\nabla \cdot {\bf v}_{1}$$ 和$$\nabla \cdot {\bf v}_{2}$$在整个研究区域内大小相当，这清楚地暗示了除了公认的深对流外，浅对流可能在垂直输送水分和能量方面起着不可忽略的作用。

![](https://files.mdnice.com/user/57394/16d1794d-79c1-4f87-bb45-69ed84e82a5f.jpg)

### 垂直运动的空间pattern

图4 展示了与深对流和浅对流模态相关的垂直运动的空间气候模式。

- 深模态( $$\omega_1$$在450hPa上)的强度主导了印度洋-太平洋暖池上空的上升运动。相反，浅模态(  $$\omega_2$$在800 hPa ) (图4b )在EPCZ、大西洋辐合带、SPCZ的部分地区以及印度暖池的南部边缘上空似乎贡献了显著的低层上升运动。

- 值得注意的是，浅模态在太平洋和大西洋冷舌区上空也贡献了显著的低层下沉运动，这意味着叠加到深模态上时，该地区的下沉运动具有头重脚轻的结构。

![](https://files.mdnice.com/user/57394/30411328-a330-47d4-9c42-3c81aca84070.jpg)

### 水汽和能量输送的评估

进一步利用ECMWF再分析资料评估了除了普遍认可的更重要的深层模态外，**浅层模态在输送水汽、DSE和MSE方面的作用**。

垂直积分的水汽、DSE和MSE分别通过深对流和浅对流模式的传输可以表示为：

$$
\begin{gathered}
\langle\omega\partial_pq\rangle\cong\sum_{i=1}^2\langle\omega_i\partial_pq\rangle=\sum_{i=1}^2\langle\Omega_i\frac{\partial q}{\partial p}\rangle\nabla\cdot\mathbf{v}_i, \\
\langle\omega\partial_ps\rangle\cong\sum_{i=1}^2\langle\omega_i\partial_ps\rangle=\sum_{i=1}^2\langle\Omega_i\frac{\partial s}{\partial p}\rangle\nabla\cdot\mathbf{v}_i, \\
\langle\omega\partial_ph\rangle\cong\sum_{i=1}^2\langle\omega_i\partial_ph\rangle=\sum_{i=1}^2\langle\Omega_i\frac{\partial h}{\partial p}\rangle\nabla\cdot\mathbf{v}_i,
\end{gathered}
$$

其中，

- $$q$$是大气比湿，单位为：$$J kg^{-1}$$
- $$s=T + \phi$$是干静能 ，单位为：$$J kg^{-1}$$
- $$h = s+q$$是湿静能，单位为：$$J kg^{-1}$$

- 在恒压$$C_P=1.005 \times 10^3 J Kg^{-1} K^{-1}$$下，通过吸收热容来获得单元中的温度

- 角括号表示垂直积分

水汽输送结果如下：

- 对流水汽输送$$\langle\omega\partial_pq\rangle$$,在ITCZ内都是负的其他地方都是正的，在前者中，水分净输入大气柱(也就是说,加湿大气)；在后者中，水分净输出大气柱(也就是说,干燥大气)。
- 单独考虑深模态的水汽输送(Fig. 5b),，表现出与观测非常相似的模式(图5a )，在ITCZ内的相关性为0.94，在ITCZ外的相关性为0.86。说明主导了水汽输送
- 浅模态的水汽输送(图5c )与深模态相比要弱得多，除了在EPCZ和冷舌区域，浅模态可能占总水汽输送的25 %。
- 当两者模态相加(Fig. 5d)，相关系数显著提高到0.99在ITCZ内，0.94在ITCZ外，这种改进主要是由于加入了文中所讨论的浅模态，使得EPCZ (由上升运动的底重结构所主导)和冷舌区(由一个自上而下的下降运动结构决定)上空的总水汽输送得到了更好的表征

![](https://files.mdnice.com/user/57394/f82ca385-0487-4e19-8616-b9181c4a6e8b.png)

干静能结果如下：

- 以相反的方式，表现出与水汽部分类似的模式：在ITCZs内，DSE从大气柱(即,稳定大气)中净输出；在ITCZs外，DSE从大气柱(也就是说,使大气不稳定)中净输入。
- 与单独的深模态情况相比，浅模态它几乎没有对DSE输运的空间模式产生影响

![](https://files.mdnice.com/user/57394/9f390253-caf8-45ed-aa10-0511221be3f9.png)

湿静能结果如下：

MSE是DSE和位能(水汽凝结)之和，且后两者的垂直梯度一般符号相反。

- 只考虑深模态时，相关性很差（FIg.7.c）
- 当两种模态联合时，相关系数显著提高

这明确指出除了在ITCZs内和ITCZs外公认的更重要的深层模式外，浅层模式在传输MSE中的重要作用。

这些显著的改进来自于在EPCZ中对上升底重结构的更好表征，以及在冷舌区上空的下沉运动的顶重结构，由于包含浅模态。

![](https://files.mdnice.com/user/57394/d03206ac-dc02-447f-91f4-12be54faca9e.jpg)

## 总结示意图

为了解释为什么在热带地区的一些区域，列积分MSE的传输对浅模式的依赖如此之大，绘制了一个示意图来对比深、浅模式在传输MSE中的不同作用。

- 热带地区气候态MSE廓线的特征是**对流层中层的MSE最小，近地面和对流层顶的MSE较大**。相应地，具有顶重结构的深对流倾向于在对流层低层产生较弱的辐合，在对流层高层产生较强的辐散，从而导致垂直积分**MSE (具有稳定作用)的净输出**。相比之下，具有更低的上升运动和更高的下沉运动结构的浅对流有利于MSE聚集的层(对流层低层和高层)的辐合和MSE缺少的层(对流层中层)的辐散，从而导致**垂直积分MSE (一种失稳效应)的净输入**。

此外，Chen和Yu ( 2021 )最近注意到，在以EPCZ和冷舌等底重或浅积云为主的区域，积分的浅模式MSE输送可以与深模式MSE输送相媲美。

![](https://files.mdnice.com/user/57394/0d83d549-039a-46fd-bb29-2a2c41a517a2.png)
{% endraw %}
