---
layout: post
title: "JC ｜ 西半球对流耦合波的湿热力学"
date: 2026-06-17
categories: [文献阅读]
tags: ["JC", "赤道波动", "对流"]
excerpt: "、 MSE的垂直平流是西传惯性重力（WIG）波、kelvin波和MJO-W中柱MSE传播的主要驱动力，而水平平流在混合罗斯比重力（MRG）和TD波中发挥核心作用 、 云辐射加热和MSE水平平流控制大部分对流耦合波的维持 我们了解CCW的一个挑战是我们对大规模热带环流与深对流相互作用的过程缺乏了解。众…"
---
{% raw %}
> **原文**：Mayta, V. C., & Adames, Á. F. (2023). Moist thermodynamics of convectively coupled waves over the Western Hemisphere. Journal of Climate, 36(9), 2765–2780.

## 摘要

 1、 MSE的**垂直平流**是西传惯性重力（WIG）波、kelvin波和MJO-W中柱MSE传播的主要驱动力，而**水平平流**在混合罗斯比重力（MRG）和TD波中发挥核心作用
 
 2、 云辐射加热和MSE水平平流控制大部分对流耦合波的维持
 
 
 ## 介绍
 
 
 我们了解CCW的一个挑战是我们对大规模热带环流与深对流相互作用的过程缺乏了解。众所周知，自由对流层水汽在热带深对流的发生和组织中发挥着关键作用。它还可以主导缓慢发展运动的热力学行为，导致所谓的水汽模态(Kim et al. 2014; Adames and Kim 2016; Adames and Maloney 2021)。
 
 
 
 许多研究人员利用湿静能量（MSE）收支来了解对流和大规模环流如何相互作用，因为已发现高值的MSE与热带对流有关。
 
 本文要做的的工作是使用MSE去评估西半球的对流耦合波动，回答以下问题：
 
- 1)热带西半球CCW的热力学特征是什么？
- 2)热带西半球CCW的MSE预算是否与暖池上空CCW的MSE预算不同？
- 3)这些结果告诉我们哪些关于热带波的对流耦合？例如，哪些行为类似于水汽模态

## 方法

滤波方法与Wheeler and Kiladis (1999)中的一致，以下是滤波参数：

![](https://files.mdnice.com/user/57394/8ef8c17e-ad09-4c45-89c7-c6dca1783fce.png)

考虑到滤波后的数据，包含背景噪声，所以又使用了EOF提取了主要得模态信号，EOF的限制区域为10°S-15°N，120°W-0°。

### 线性回归

通过将每个网格点处的原始$$T_b$$和ERA5数据投影到相关的主成分（PC）时间序列上来获得与相应的CCW相关的动力场。

同样，通过使用线性回归来确定CCW波动和MSE预算项之间的关系：

## 结论

### 合成kelvin波水平动力结构

- 在热带南美洲和大西洋地区上空的异常对流经常被从东太平洋传播到该地区的预先存在的开尔文波激发(e.g., Liebmann et al. 2009; Mayta et al. 2021)。

![](https://files.mdnice.com/user/57394/8495d45b-b936-474d-805f-3c3c399e36ec.jpg)

### 热力结构

定义一个波动是否为水汽模态的准则：
- 1、波必须表现出与降水异常高度相关的较大水汽特征
- 2、遵从WTG近似
- 3、水汽控制了MSE的演变

可以通过一个无量纲参数来判断波动是否受到热力过程主导：

$$
N_{\mathrm{mode}}\simeq\frac{c_{p}^{2}\tau}{c^{2}\tau_{c}},
$$

当$$N_{\mathrm{mode}}$$ 远大于1，说明波的热力学主要由热扰动驱动，从而产生重力波模态；反之为水汽模态。

![](https://files.mdnice.com/user/57394/9e3abb93-eee6-4e40-91af-394a4f422c68.png)

结果明显，kelvin波是重力-水汽混合模态 

### MSE 收支

下面就是用MSE方程进行诊断，这没啥好说的。此外，还通过分别将每个MSE各项投影到MSE趋势和MSE异常上来估计不同过程对CCW的传播和维持的贡献(e.g., Andersen and Kuang 2012; Adames 2017; among others)：

$$
\mathrm{Proj}(F,\partial\langle m\rangle/\partial t)=\frac{\|F\times\partial\langle m\rangle/\partial t\|}{\|\partial\langle m\rangle/\partial t\times\partial\langle m\rangle/\partial t\|},
$$

$$
\mathrm{Proj}(F,\,\langle m\rangle)=\frac{\|F\times\langle m\rangle\|}{\|\langle m\rangle\times\langle m\rangle\|},
$$

对于kelvin波来说，比较明显的就是：水平MSE平流贡献了MSE的异常。但是这在其他波里面好像是类似的结果

其次，是垂直MSE平流的贡献比较明显

![](https://files.mdnice.com/user/57394/c733d678-e963-4ae1-9852-c05285544668.png)

- 对于kelvin波的传播来说，水平和垂直平流同样重要，而对于维持来说，垂直平流更重要。

![](https://files.mdnice.com/user/57394/925b2950-2c4e-4656-b0a4-ad641e426a05.png)

又使用ERA5算了一遍类似的收支

- MSE和降水基本同位相变化

![](https://files.mdnice.com/user/57394/4a56c3e3-240f-4bc8-99a0-1c3aac6298e6.png)

![](https://files.mdnice.com/user/57394/3d90c83d-0f3d-40b2-9f47-db47612c9cfe.png)

/但是只给了一些计算的描述，没有解释具体的原因/

## 总结

总体上，文章结构方法很清晰。

- 对于kelvin波来说，垂直MSE平流是贡献MSE传播的主要来源，水平MSE平流是TD型波动和MRG波的主要传播的贡献来源。

- ERA5的数据严重低估了垂直MSE平流的贡献

当然，以上分析是基于西半球的，在东半球的结论也许有所不同。总之，对于波动的区域性机制解释是明显不同的。
{% endraw %}
