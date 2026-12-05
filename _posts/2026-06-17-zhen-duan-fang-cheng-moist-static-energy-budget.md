---
layout: post
title: "诊断方程 ｜ Moist Static Energy ｜ budget"
date: 2026-06-17
categories: [学习笔记]
tags: ["湿静能", "降水", "对流", "垂直结构"]
excerpt: "垂直积分的湿静能（Moist Static Energy，MSE）收支被广泛应用于研究不同时间尺度下大尺度气候现象对热带对流降水的影响，比如，ENSO、MJO、对流耦合赤道波动和热带降水气候态。 垂直积分的MSE主要代表大气气柱的热力学参照，主要包括热量和水汽的变化。垂直积分MSE的增加表示来自周围…"
---
{% raw %}
## Moist Static Energy 

![Vertically integrated MSE budget terms (shaded): (a) total MSE tendency, (b) horizontal advection term , and (c) effective vertical tendency term](https://files.mdnice.com/user/57394/8198ace7-8696-497b-b04c-f7f6f4c2fdb1.png)

垂直积分的湿静能（`Moist Static Energy，MSE`）收支被广泛应用于研究不同时间尺度下大尺度气候现象对热带对流降水的影响，比如，ENSO、MJO、对流耦合赤道波动和热带降水气候态。

垂直积分的MSE主要代表大气气柱的热力学参照，主要包括**热量和水汽的变化**。**垂直积分MSE的增加**表示来自周围环境的MSE输入，**通过加热和加湿过程使气柱稳定性下降**，并在此之后引起深对流降水。相反地，垂直积分MSE的减少表明大气柱在降温和干燥过程中趋于稳定，同时MSE从受影响的区域输出。MSE的变化对应于一个调节热带降水发生的充放电机制.除此之外，垂直积分MSE收支方程包含了表面和大气层顶热通量和辐射通量，可以定量地评估热强迫的作用.

## 方程推导

湿静能（moist static energy，MSE）是一个热力学变量，其定义为：

$$
h=gz+c_pT+L_vq
$$

其中g为重力加速度（$$9.8m s^{-2}$$），z是位势高度，$$c_p$$为恒压比热容（$$1004 J kg^{-1} K^{-1}$$），T是气温，$$L_v$$为蒸发潜热2.5 x
$$10^6$$J/kg，q是比湿。湿静能的垂直层结代表大气气块的稳定度。当大尺度过程迫使大气变湿变热时，低层MSE增加，使大气不稳定。大气的不稳定将导致对流活动。对流释放能量使大气干燥和冷却，然后影响大气循环
。
本文中湿静能收支方程的推导从再分析网格上视热源（apparent heat source，Q_1）和水汽汇（apparent moisture sink，Q_2）的定义出发:

$$
Q_{1}\equiv\frac{\partial s}{\partial t}+\nabla\bullet s\vec{V}+\frac{\partial s\omega}{\partial p}=Q_{R}+L_{v}\left(c-e\right)-\frac{\partial}{\partial p}s’\omega’  \quad\quad  A1
$$

$$
\quad Q_2\equiv- L_v\left(\frac{\partial q}{\partial t}\right.+\nabla\bullet q\vec{V}+\frac{\partial q\omega}{\partial p}=- L_v\left(c-e\right)-L_v\frac\partial{\partial p}q’\omega’\quad\quad  A2
$$

其中$$s=gz+c_p T$$为干静能（$$dry static energy，DSE$$），$$\vec{V}$$代表水平风速，$$\omega$$为垂直速度，$$p$$为压强。上撇号$$'$$代表次网格尺度过程。$$Q_R$$为辐射加热率，c和e分别表示凝结率和再蒸发率。
大尺度运动系统的$$Q_1$$由辐射过程、净凝结释放的潜热和垂直涡旋的垂直辐合带来的潜热输送造成的加热组成。$$Q_2$$为水汽连续方程，由净凝结和垂直涡旋的垂直辐合带来的水汽输送组成。从方程可以看出, 积云对流正是通过凝结潜热释放和对热量与水汽的水平及垂直向涡动输送而影响大尺度环境。

联立上面两个方程，可以得到：

$$
\frac{\partial h}{\partial t}+\vec{V}\bullet\nabla h+\omega\frac{\partial h}{\partial p}=Q_R-\frac\partial{\partial p}h’\omega’\quad\quad A3
$$

由于再分析数据集中并不能提供三维的辐射加热率（$$Q_R$$），根据Neelin和Held对方程A2进行垂直积分处理从表面积分到对流层顶（$$〈A〉=-g^{-1} ∫_{1000hPa}^{100hPa} Adp$$）,积分上下限分别为海表面和对流层顶（本文中分别取1000 hPa和100 hPa），得到垂直积分的湿静能收支方程：

$$
\left\langle\frac{\partial h}{\partial t}\right\rangle=-\left\langle\vec{V}\bullet\nabla h\right\rangle-\left\langle\omega\frac{\partial h}{\partial p}\right\rangle+\left\langle Q_{R}\right\rangle-\left\langle\frac{\partial}{\partial p}h’\omega’\right\rangle
$$

其中，方程左边为MSE瞬变项，代表水汽和温度随时间的变化，一般在月时间尺度以上可以看作是相对较小的量。方程右边各项分别为水平MSE平流、垂直MSE平流、气柱总辐射和热通量以及次网格尺度过程对MSE的输运。水平和垂直MSE平流分别由水汽和温度在水平和垂直方向上的输运控制，而气柱总辐射和热通量则由大气层顶的辐射通量（主要为太阳辐射和对外长波辐射）和海表面热通量（潜热通量、感热通量、长波辐射和短波辐射）组成（$$〈Q_R 〉=F_top+F_sur=R_s^net+R_t^net+E+H$$）

## MSE budget 

根据Neelin and Held (1987)和Yanai et al. (1973)，MSE收支方程为：

$$
\frac{\partial h}{\partial t}+\vec{V}\bullet\nabla h+\omega\frac{\partial h}{\partial p}=Q_R-\frac\partial{\partial p}h’\omega’
$$

垂直积分MSE收支方程如下所示：

$$
\left\langle\frac{\partial h}{\partial t}\right\rangle+\left\langle\vec{V}\bullet\nabla h\right\rangle+\left\langle\omega\frac{\partial h}{\partial p}\right\rangle=\left\langle Q_{R}\right\rangle-\left\langle\frac{\partial}{\partial p}h’\omega’\right\rangle
$$

其中，$$h$$代表 $$MSE(h=gz+c_p T+L_v q)$$，$$g$$为重力加速度$$(9.8m s^{-2})$$，$$z$$是位势高度，$$c_p$$为恒压比热容（$$1004 J kg^{-1}  K^{-1}$$），$$T$$是气温，$$L_v$$为蒸发潜热（$$2500 k J kg^{-1}$$），$$q$$是比湿。

- $$C_pT$$：气温的高低
- Gz：重力势能
- $$L_vq$$：水汽含量

$$\vec{V}$$代表水平风速，$$\omega$$为垂直速度，$$p$$为压强。

上撇号$$A'$$代表次网格尺度过程，尖括号$$〈A〉$$代表从表面积分到对流层顶（$$〈A〉=-g^{-1} ∫_{1000hPa}^{100hPa} Adp$$）。

方程左边三项分别代表**总MSE倾向、水平MSE平流和垂直MSE平流**。

$$〈Q_R 〉$$表示净辐射加热率，它由**对流层顶向下的净辐射通量、表面向上的净辐射通量与感热和潜热通量**组成（$$〈Q_R 〉=F_top+F_sur=R_t^net+R_s^net+E+H$$）。

方程右边最后一项代表次网格尺度MSE输运，它可以用来表征对流活动的强度。该项不能从再分析数据中直接计算；因此通常通过计算方程的余项来得到该项。

---

因此，影响对流活动强度的因子被分为了**水平平流、垂直平流与辐射和表面通量的总加热和加湿**。MSE收支方程中包含了直接与海温有关的海表面长波辐射和感热通量，因此可以用来定量诊断海温和大气内部过程对降水的强迫。

MSE收支方程描述了大尺度大气强迫和对流活动的平衡。这种平衡在一定的区域内是有效的，因为在有MSE补给的区域内对流仍然是随机分布的。因此，应使用面积平均来解释预算结果。应该注意的是，水平平流和垂直平流项都是非线性的。

## 水汽收支方程

水汽的变化很大程度上可以调节MSE 的变化，在大尺度过程影响降水中起重要作用。根据Chou et al. (2009)，水汽收支方程如下所示：

$$
c-e=-\frac{\partial q}{\partial t}-\vec{V}\bullet \nabla q-\omega \frac{\partial q}{\partial p}+r
$$

垂直积分得到:

$$
P=-\left< \frac{\partial q}{\partial t} \right> -\left< \vec{V}\bullet \nabla q \right> -\left< \omega \frac{\partial q}{\partial p} \right> +E+R
$$

其中c为凝结率，e为蒸发率，r为余项，P代表降水，E代表蒸发，R为方程余项。

> 	Neelin J D, Held I M. Modeling tropical convergence based on the moist static energy budget.[J]. Monthly Weather Review, 1987, 115(1): 3–12.
>
>	Yanai M, Esbensen S, Chu J-H. Determination of Bulk Properties of Tropical Cloud Clusters from Large-Scale Heat and Moisture Budgets[J]. Journal of the Atmospheric Sciences, 1973, 30(4): 611–627.
>
> Chou C, Neelin J D, Chen C A et al. Evaluating the 《rich-get-richer》 mechanism in tropical precipitation change under global warming[J]. Journal of Climate, 2009, 22(8): 1982–2005.
>
> Feng T, Yu J-Y, Yang X-Q等. Convective Coupling in Tropical-Depression-Type Waves. Part II: Moisture and Moist Static Energy Budgets[J]. Journal of the Atmospheric Sciences, 2020, 77(10): 3423–3440.
{% endraw %}
