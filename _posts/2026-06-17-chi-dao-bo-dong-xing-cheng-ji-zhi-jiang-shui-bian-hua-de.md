---
layout: post
title: "赤道波动形成机制 ｜ 降水变化的诊断方程"
date: 2026-06-17
categories: [学习笔记]
tags: ["赤道波动", "降水", "对流", "垂直结构"]
excerpt: "与中纬度理论一样，为了深入了解热带地区的大气现象，一般会对纳维－斯托克斯方程进行了广泛的简化。然而，由于地球自转对热带地区的影响较弱(科里奥利参数 f 在赤道为零) ，准地转理论和其他准平衡流理论并不适用。因此，热带地区的环流结构不会受到很大的限制，也不应期望类似于典型的中纬度模式。 此外，热带地区…"
---
{% raw %}
## 大尺度赤道波的形成机制 

与中纬度理论一样，为了深入了解热带地区的大气现象，一般会对纳维－斯托克斯方程进行了广泛的简化。然而，由于地球自转对热带地区的影响较弱(科里奥利参数 `f` 在赤道为零) ，准地转理论和其他准平衡流理论并不适用。因此，热带地区的环流结构不会受到很大的限制，也不应期望类似于典型的中纬度模式。

此外，热带地区的温度梯度比中纬度地区小得多，这分别得到以下热力学能量方程：
- 热带地区

$$
\frac{\Delta\theta}{\theta}=\frac{U^{2}}{gH}
$$

- 中纬度地区

$$
\\\frac{\Delta\theta}{\theta}=\frac{fUL}{gH}
$$

---
在这里，$$\theta$$是位温

- **位温的垂直梯度决定了大气的干燥静态稳定性**。如果位温随高度增加，那么从初始高度绝热升起的气块将总是比周围环境更冷，因此密度也更大，并将下沉回到原来的压力。如果位温随高度降低，则升高的气块比其周围环境温暖，并且在浮力的作用下向上加速; 因此，如果位温随高度降低，则温度剖面是不稳定的。

$$
\begin{array}{cc}\frac{d\theta}{dz}>0&\text{Stable}\\\frac{d\theta}{dz}<0&\text{Unstable}\end{array}
$$

---

$$H$$ 为典型尺度高度，$$L$$ 为典型水平尺度，重力加速度 $$g ~ 10 m s^{-2}$$。

- 对于热带地区，合理取值为 U ~ $$1 m s^{-1}$$和 H ~ $$10^4m$$
- 对于中纬度地区, f ~$$10^{-4} s^{-1}$$, U ~$$10 m s^{-1}$$, L ~$$10^6$$ m, and H ~$$10^4$$ m

将这些数值代入热力学能量方程的表达式，热带地区的数值为$$10^{-3}$$，而热带地区的数值为$$10^{-2}$$

所以，热带地区的水平温度梯度比中纬度地区小得多，因此，水平平流不能平衡湿对流区域观测到的大幅加热。

所以，**加热必须由垂直运动来平衡**。湿对流的加热可能达到`5 k/day` 或更多，相当于几`cm/s`的强烈上升，而周围地区的下沉数量级较弱。

---

在热带，非绝热加热的剖面显示的最大值在对流层中低层，在底层和高层显示较弱的冷却。这种模态在对流层中层具有最大的垂直速度，而在地面和对流层顶的垂直速度为0.通过连续性，这些垂直变化导致水平速度和压力扰动，在地面和对流层顶有最大值，并且在这些层之间是不相位的，在对流层中部垂直运动最大。

因此，**对流层低层辐合对应于低地面气压和中层对流层垂直运动**，与此相关的是对流层高层辐散和高空高压异常。在热带地区观察到的对流层低层辐合(辐散)和对流层上部辐散(辐合)的模式相当接近，反映了热带地区大规模运动的这种简单的垂直结构，正如对对流加热占主导地位的地区所预期的那样。

![gill_b](https://files.mdnice.com/user/57394/3de29aac-7bb5-49de-b462-c6c51fa5eb39.gif)

这种结构的一个例外发生在印度洋地区的北方夏季。在这个季节，一条宽阔的的强经向气流条带将东非亚热带沿海地区的东风与印度上空的季风西风连接起来。这条温暖潮湿的输送带平行于索马里的季节性洋流，有效地输送水汽，为亚洲夏季风提供能量来源。

- 对流层低层辐合(辐散)和对流层高层辐散(辐合)伴随着连接这两层的中层上升(下沉)意味着热力效应会直接翻转。这些热力效应生成的单元沿着恒定的纬度(即在经度-高度平面上)，伴随着大陆上强烈加热的深对流上升运动。

由于这种加热而产生的湿对流和相关的垂直和水平运动解释了被称为沃克环流的东西热带环流向上和向下分支的位置。对热带风场的季节平均值的检查表明，这些沃克环流几乎消除了相反的纬向风和较弱的经向运动。这种缺乏经向运动的现象解释了为什么热带地区经向涡输送较弱。沃克环流不是大气对热带热源的唯一反应，揭示出隐藏在热带地区重要的次海盆尺度结构: **赤道波动**。

---

## 大气水汽收支方程：

$$
\partial_tq+\mathbf{v}\cdot\nabla q+\omega\partial_pq=e-c
$$

各项表示为：
- 水汽变化率
- 水平平流引起的水汽变化
- 垂向对流引起的水汽变化
- 蒸发
- 凝结

对上述公式等号两侧从大气顶垂直积分到地球表面，积分算子为：$$\langle A\rangle=g^{-1}\int_{p_s}^{p_t}Adp$$

得到：

$$
\langle\partial_tq\rangle+\langle\mathbf{v}\cdot\nabla q\rangle+\langle\omega\partial_pq\rangle=E-P
$$

将任一变量$$A$$的当前气候平均值看做标准态，标记为$$\overline{A}$$ ，而未来的降水量标记为$$\tilde{A}$$，则有$$\tilde{A}=\bar{A}+A^\prime$$

其中，$$A^\prime$$为未来相对于当前气候状态的变化。

$$
\begin{aligned}\langle\partial_{t}\overline{q}\rangle+\langle\overline{{\mathbf{v}}}\cdot\nabla\overline{q}\rangle+\langle\overline{\omega}\partial_{p}\overline{q}\rangle&=\overline{E}-\overline{P}\\\langle\partial_{t}\tilde{q}\rangle+\langle\widetilde{\mathbf{v}}\cdot\nabla\tilde{q}\rangle+\langle\widetilde{\omega}\partial_{p}\tilde{q}\rangle&=\widetilde{E}-\widetilde{P}\end{aligned}
$$

将上式中的各个变量按照$$\tilde{A}=\bar{A}+A^\prime$$展开，并且相减，得到**降水变化的诊断方程**

$$
P^{\prime}=-\langle\overline{\mathbf{v}}\cdot\nabla q^{\prime}\rangle-\langle\mathbf{v}^{\prime}\cdot\nabla\overline{q}\rangle-\langle\overline{\omega}\partial_pq^{\prime}\rangle-\langle\omega^{\prime}\partial_p\overline{q}\rangle+E^{\prime}+R
$$

等号左边表示为**未来降水变化**

等号右边各项分别表示：
- 水平热力项：**水汽水平梯度变化造成的降水变化**
- 水平动力项： **水平风场的变化造成的降水变化**
- 垂直热力项： **水汽垂直层结的变化所造成的降水变化**
- 垂直动力项： **垂直速度的变化造成的降水变化**
- 蒸发： **表面蒸发率变化的贡献**
- 余项： **包含瞬变项，和水平、垂直非线性作用过程的贡献**

其中：

$$
R=-\langle\partial_tq'\rangle-\langle\mathbf{v}'\cdot\nabla q'\rangle-\langle\omega'\partial_pq'\rangle
$$

> https://www.chanthaburi.buu.ac.th/~wirote/met/tropical/textbook_2nd_edition/navmenu.php_tab_5_page_1.3.0.htm
{% endraw %}
