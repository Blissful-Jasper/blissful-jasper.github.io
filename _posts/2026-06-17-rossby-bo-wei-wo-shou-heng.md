---
layout: post
title: "Rossby 波 ｜ 位涡守恒"
date: 2026-06-17
categories: [学习笔记]
tags: ["Rossby波", "位涡"]
excerpt: "Rossby 波是大气与海洋最熟悉也是最陌生的现象之一，具有以下特性 尺度复杂性： 大气长波、天气尺度波、定长波、准定长行星波 名字复杂性： 自由Rossby波、尺度Rossby波、地形Rossby波 机制复杂性：绝对涡度守恒？位涡守恒？准水平无辐散？正压无辐散？ 维持机制： 斜压不稳定？恢复力？基…"
---
{% raw %}
Rossby 波是大气与海洋最熟悉也是最陌生的现象之一，具有以下特性

- 尺度复杂性： **大气长波、天气尺度波**、定长波、准定长行星波
- 名字复杂性： **自由Rossby波**、尺度Rossby波、地形Rossby波
- 机制复杂性：**绝对涡度守恒**？位涡守恒？**准水平无辐散？正压无辐散？**
- 维持机制： 斜压不稳定？**恢复力？基本气流？**
- 名词拗口： **波速、群速、频散关系、上下游效应**、临界纬度
- 传播复杂性： 水平传播、垂直传播、能量传播、多平衡态

## Rossby波的形成机制与传播机制

- 绝对涡度守恒

$$
\frac{d(\zeta+f)}{dt} = 0
$$

![Picture1](https://files.mdnice.com/user/57394/6c3a282c-9fd8-4bb9-9c7c-de3d5a6f5434.png)

![](https://files.mdnice.com/user/57394/cee47159-0ba9-4502-ad52-afe723935fe3.png)

假设初始时刻在平均纬度上$$\zeta = 0$$,如果气块在平衡位置上发生南北偏移，那么在绝对涡度守恒限制下，讨论气块运动的方向？

![](https://files.mdnice.com/user/57394/bb7fe6f1-a51a-40f1-b323-ad0d9d922bec.png)

- 气块偏移平衡位置，向北摆动，f变大，根据绝对涡度守恒，产生负涡度；向南穿过平衡位置形成正涡度
- 类比与中纬度行星Rossby波

当然，上面这个推论在赤道存在一点问题，需要注意的是

- 科氏力 $$f$$ 在南北是异号的，虽然理想的涡度分布还是与之前一样

- 但是气流的方向会发生差别

![赤道上的绝对涡度守恒](https://files.mdnice.com/user/57394/bf43467d-6083-46b4-84f8-d62bd5ad29b8.png)

- 实际观测中发现，它会形成如下流场形式

- 赤道上只有纬向风，没有经向风(无经向传播)，因为经向风无法穿过赤道

- 也被称为赤道Rossby波(赤道捕获的：equatorial trapped rossby wave)，作为Rossby波的一个特例

- 南北对称的特征

![赤道存在的Rossby波风场](https://files.mdnice.com/user/57394/26f75f54-4d87-42dd-8ecb-dc9c007b6954.png)

这种赤道Rossby波可能会激发出以赤道对称的双气旋

- 影响台风的生成

---

由海洋和大气的基本方程进行简化

$$
\begin{aligned}
u_{t}+(uu_{x}+vu_{y}+wu_{z})+\sigma w-fv+\frac1\rho p_{x}& =(\nu u_{z})_{z}+E\nabla^{2}u \\
v_t+(uv_x+vv_y+wv_z)+fu+\frac1\rho p_y& =(\nu v_{z})_{z}+E\nabla^{2}v \\
w_{t}+(uw_{x}+vw_{y}+ww_{z})-\sigma u+\frac1\rho p_{z}& =-g+(\nu w_z)_z+E\nabla^2w \\
\rho_{t}+(u\rho_{x}+v\rho_{y}+w\rho_{z})& =(\kappa\rho_{z})_{z}+E\nabla^{2}\rho  \\
\rho_{t}+\nabla\cdot(\rho\vec{V})& =0 
\end{aligned}
$$

得到一个水平无辐散下的Rossby波基本方程组为：

- 两个动量方程加上一个水平无辐散的连续方程

$$
\begin{aligned}
&\frac{\partial u}{\partial t}=fv-\frac{1}{\rho}\frac{\partial p}{\partial x} \\
&\frac{\partial v}{\partial t}=-fu-\frac{1}{\rho}\frac{\partial p}{\partial y} \\
&\begin{aligned}\frac{\partial u}{\partial x}+\frac{\partial v}{\partial y}=0\end{aligned}
\end{aligned}
$$

也可能直接给出简化后得到涡度方程：

$$
\nabla_H^2\frac{\partial\psi}{\partial t}+\beta\frac{\partial\psi}{\partial x}=0
$$

最终是为了得到Rossby波频散关系，其频散曲线需要牢记

$$
\sigma=-\frac{\beta k}{k^2+l^2}
$$

![频散曲线](https://files.mdnice.com/user/57394/d95debf9-d2ea-4473-940c-d3b6afd2bfd6.png)

以上为赤道 Rossby 波的一个频散曲线示意图

其特征为：
- 位相总是西传
- 存在一个临界波数$$K_c$$,短波群速度向东，长波群速度向西 
- 波数k越靠近0波长越长，波数的倒数即为波长

![三维Rossby波的分布图](https://files.mdnice.com/user/57394/9f86fc2d-9c12-436e-895a-c2b5a6d40af3.png)

## 浅水模型概念

![浅水模型示意图](https://files.mdnice.com/user/57394/0b8e18a3-6184-4820-8151-952f3748cba8.png)

## 波动激发

- 外部周期性强迫 ： Periodic forcing
- 稳定强迫 ： Steady forcing 
- impulsive forcing

## 位涡

- 位涡守恒

$$
pv = \frac{\zeta + f} { H} = const
$$

- 什么是$$H$$，`thickness`?
- 为什么**位涡**重要?
- 位涡可以用来干什么？

### 位涡的导出

- kelvin 环流定理来导出

$$
C\equiv\oint\mathbf{U}\cdot d\mathbf{l}=\oint|\mathbf{U}|\cos\alpha dl
$$

- 可以用流体力学中的角动量守恒来理解

![](https://files.mdnice.com/user/57394/ec22fdbe-4b9e-45da-8a9e-94f58bd34ee7.png)

绝热、无摩擦情况下，存在一个正压流体的假定

$$
\frac{DC_a}{Dt}=\frac{D}{Dt}\oint\mathbf{U}_a\cdot d\mathbf{l}=\iint_A\omega_a\cdot\mathbf{n}dA=-\oint\rho^{-1}dp
$$

也就是说，对于一个正压流体，密度只是压力的函数

$$
\rho  = F(p)
$$

![绝热运动](https://files.mdnice.com/user/57394/b3f6127e-c913-4142-934c-f82b950e396b.png)

将垂直运动与环流的变化联系起来

- **位涡守恒的结果要在两根等位温线之间**

- 气柱的伸缩变化表现为温度的垂直梯度的变化，而温度的梯度($$\frac{\partial \theta}{\partial z}$$)与非绝热加热有关 | 静力稳定度

### 位涡守恒

使用前提：

- **绝热无摩擦**

非绝热过程：

- 辐射
- 凝结
- 感热

无摩擦：

- 没有内外交换、无耗散
- 孤立的系统

三维空间内位涡的表达式为：

![Ertel's pv](https://files.mdnice.com/user/57394/63f3decf-7931-44cc-aa4a-a50304290d45.png)

- 在地球流体下，考虑**旋转**(绝对涡度：$$\omega_a$$)以及**层结**(稳定度：$$\frac{\partial \theta}{\partial z}$$)效应,在**绝热无摩擦**的情况下是守恒的

---

> https://link.springer.com/chapter/10.1007/978-3-662-63941-2_4
>
> https://storm.uml.edu/~metweb/newBlog/wordpress/2019/01/30/a-brief-introduction-to-potential-vorticity-with-no-equations/
>
> https://www.semanticscholar.org/paper/Barotropic-Rossby-Waves-Radiating-from-Tropical-in-J.-Farrar/424cfe31d497178abfd120a72fc09e5aa1849d32
>
> 波动课PPT
>
> https://www.meteo.physik.uni-muenchen.de/~roger/TCLecs/Tropical%20Cyclones_Dynamics.html
{% endraw %}
