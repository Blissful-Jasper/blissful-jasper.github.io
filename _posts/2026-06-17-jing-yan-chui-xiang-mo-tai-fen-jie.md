---
layout: post
title: "经验垂向模态分解"
date: 2026-06-17
categories: [学习笔记]
tags: ["统计方法", "垂直结构"]
excerpt: "第一和第二斜压模式的垂直结构是通过经验正交函数（EOF）分析得到的 (e.g., Adames and Wallace 2014; Inoue et al. 2020)，非绝热加热 Q，表示为视热源 Q1，通过干静能收支S计算余项得到的： S是位势高度和熵的总和: Q和T的日异常是通过减去气候季节周…"
---
{% raw %}
第一和第二斜压模式的垂直结构是通过经验正交函数（EOF）分析得到的 (e.g., Adames and Wallace 2014; Inoue et al. 2020)，非绝热加热 `Q`，表示为视热源  `Q1`，通过干静能收支S计算余项得到的：

$$
Q={\frac{\partial S}{\partial t}}+u\;{\frac{\partial S}{\partial x}}+v\;{\frac{\partial S}{\partial y}}+\;\omega\;{\frac{\partial S}{\partial p}}
$$

S是位势高度和熵的总和:

$$
S=C_{p}T+g z
$$

Q和T的日异常是通过减去气候季节周期（年平均值和前三个年谐波值的和）来获得的。我们对Q进行EOF分析，以便将其分解为经验垂直结构函数（EOF）及其相关的主成分（PC;变量顶部戴帽子表示其PC），这些主成分表示空间和时间变率：

$$
Q(x,y,p,t)=\sum_{i=1}^{N}\mathrm{EOF}_{i}^{Q}(p)\times\hat{Q}_{i}(x,y,t),
$$

第一斜压模态与深对流云有关，第二斜压模态与层状云有关:

$$
Q(x,y,p,t)\sim\sum_{i=1}^{2}\mathrm{EOF}_{i}^{Q}(p)\times\hat{Q}_{i}(x,y,t).
$$

从Q获得的EOF用于推导T的PC，表示为 $$\hat{T}$$:

$$
T(x,y,p,t)\sim\sum_{i=1}^{2}\mathrm{EOF}_{i}^{Q}(p)\times\hat{T}_{i}(x,y,t).
$$
{% endraw %}
