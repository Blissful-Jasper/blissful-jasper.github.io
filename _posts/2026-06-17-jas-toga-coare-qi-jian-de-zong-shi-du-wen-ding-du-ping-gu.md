---
layout: post
title: "JAS ｜ TOGA COARE期间的总湿度稳定度评估：总湿度稳定度的各种解释"
date: 2026-06-17
categories: [文献阅读]
tags: ["JAS", "GMS", "湿静能", "对流"]
excerpt: "分析日平均TOGA COARE数据以研究对流放大/衰减机制。 总湿稳定度（GMS）代表与对流相关的大规模环流的湿静能（SSE）输出效率，与两个量一起研究，称为临界GMS（非绝热强迫与对流强度的比率）和干燥效率[有效GMS的一种版本（GMS减去临界GMS）]。 在对流放大阶段干燥效率的变率（varia…"
---
{% raw %}
> **原文**：Inoue, K., & Back, L. E. (2015). Gross Moist Stability Assessment during TOGA COARE: Various Interpretations of Gross Moist Stability. Journal of the Atmospheric Sciences, 72(11), 4148–4166. https://doi.org/10.1175/JAS-D-15-0092.1

## 摘要

分析日平均TOGA COARE数据以研究对流放大/衰减机制。

**总湿稳定度（GMS）代表与对流相关的大规模环流的湿静能（SSE）输出效率**，与两个量一起研究，称为临界GMS（非绝热强迫与对流强度的比率）和干燥效率[有效GMS的一种版本（GMS减去临界GMS）]。

- 在对流放大阶段干燥效率的变率（variability of the drying efficiency）主要由垂直MSE平流（或垂直GMS）解释，它通过底重垂直速度剖面（与负垂直GMS相关）输入MSE，并最终开始通过顶重垂直剖面（与正垂直GMS相关）输出MSE。

- 相比之下，对流衰减阶段干燥效率的变率（variability of the drying efficiency during the decaying phase）可以通过水平MSE平流来解释。临界GMS（由于非绝热强迫而产生的加湿效率）在整个对流生命周期中大致保持不变，这表明非绝热强迫总是倾向于以持续的方式破坏对流系统的稳定。

## 介绍

GMS - **它代表与湿对流相关的大规模环流的湿静能输出效率**

NGMS - 单位对流强度的湿绝热过程中守恒的某些度量的输出效率，本文中定义为：

$$
\Gamma\equiv\frac{\nabla\cdot\langle h \mathbf{v}\rangle}{\nabla\cdot\langle s \mathbf{v}\rangle} \quad\quad\quad(1)
$$

$$s$$ 是干静能， $$h$$是湿静能， $$\mathbf{v}$$是水平风场，角括号代表从对流层顶到表的质量加权垂直积分。

- 有组织的对流扰动的爆发通常始于底部重的垂直速度剖面，随着对流的发展，该速度剖面逐渐演变为顶部重的剖面。

![](https://files.mdnice.com/user/57394/b92e9473-8a68-47d9-a576-fea59d83490d.png)

如上图所示：

- 一个底部重的廓线，伴随着对流层低层丰富的MSE辐合和对流层中层的MSE较少的辐散，导致垂直环流净输入MSE，从而通过气柱增湿使对流系统不稳定;这种情况与负GMS有关。

- 相反，一个头重脚轻的廓线伴随着对流层中层辐合及较少的MSE，和对流层高层辐散及丰富的MSE，与MSE的净输出和正的GMS有关，这导致对流衰减。

## 理论框架

从垂直积分的能量和水汽方程开始：

$$
{\frac{\partial\langle s\rangle}{\partial t}}+\langle\mathbf{v}\cdot\nabla s\rangle+\left\langle\mathbf{\omega}{\frac{\partial s}{\partial p}}\right\rangle=\langle Q_{R}\rangle+L P+H  \quad\quad\quad(2)
$$

$$
{\frac{\partial\langle L q\rangle}{\partial t}}+\langle\mathbf{v}\cdot\nabla L q\rangle+\left\langle\mathbf{\omega}{\frac{\partial L q}{\partial p}}\right\rangle=L E-L P  \quad\quad\quad(3)
$$

其中，$$s\equiv c_{p}T+g z$$,是干静能，$$C_pT$$是焓，$$gz$$是位势，$$Q_R$$辐射加热率,$$L$$是蒸发潜热，$$P$$是降雨率,$$H$$表面感热通量,

$$q$$是比湿，$$E$$是表面蒸发，尖括号代表1000至100 hPa的质量加权柱积分，

假设$$\omega$$在表面和对流层顶压力下消失，使用连续性方程，进行积分，得到：

$$
\frac{\partial\langle s\rangle}{\partial t}+\nabla\cdot\langle s v\rangle=\langle Q_{R}\rangle+L P+H  \quad\quad\quad(4)
$$

$$
\frac{\partial\langle L q\rangle}{\partial t}+\nabla\cdot\langle L q v\rangle=L E-L P \quad\quad\quad(5)
$$

从而得到方程中的DSE趋势和水平DSE平流项。由于热带的弱温度梯度近似，(2)和（4）通常被认为是可忽略的。
{% endraw %}
