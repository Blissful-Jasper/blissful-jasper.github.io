---
layout: post
title: "JAS ｜ 东风和西风低层背景流区域的对流耦合开尔文波谱和马登-朱利安振荡"
date: 2026-06-17
categories: [文献阅读]
tags: ["JAS", "Kelvin波", "MJO", "赤道波动", "对流"]
excerpt: "传统做法是 Wheeler–Kiladis wavenumber–frequency spectrum：MJO 一般在低波数、低频区域，Kelvin 波沿着浅水 Kelvin dispersion curves 分布。Wheeler and Kiladis 经典结果中，Kelvin 波对应的等效深度…"
---
{% raw %}
> **原文**：Roundy, P. E., 2012: The Spectrum of Convectively Coupled Kelvin Waves and the Madden–Julian Oscillation in Regions of Low-Level Easterly and Westerly Background Flow. Journal of the Atmospheric Sciences, 69, 2107–2111, https://doi.org/10.1175/JAS-D-12-060.1.

## 1. Wheeler–Kiladis 谱图给出了“边界”，但也埋下了问题
传统做法是 Wheeler–Kiladis wavenumber–frequency spectrum：MJO 一般在低波数、低频区域，Kelvin 波沿着浅水 Kelvin dispersion curves 分布。Wheeler and Kiladis 经典结果中，Kelvin 波对应的等效深度大致在 12–50 m 范围内。
>  Wheeler, M., and G. N. Kiladis, 1999: Convectively Coupled Equatorial Waves: Analysis of Clouds and Temperature in the Wavenumber–Frequency Domain. J. Atmos. Sci., 56, 374–399, https://doi.org/10.1175/1520-0469(1999)056<0374:CCEWAO>2.0.CO;2.

## 2. Roundy：MJO 和 Kelvin 可能是连续体，而不是两个完全独立模态

Roundy(2012)指出，在 Kelvin dispersion curves 附近，OLR 谱峰不仅包括传统 Kelvin 波，也包括低波数、低频的 MJO 成分；特别是在 warm pool 的低层西风区，MJO 和 Kelvin 的谱峰并不明显分离，Kelvin dispersion curves 还会在低波数处与传统 MJO 谱区相交。

更关键的是，他不是只看功率谱，而是沿着不同等效深度的 Kelvin dispersion curves 做回归，检查 OLR、低层风和位势高度之间的相位关系。结果显示，随着等效深度降低、传播变慢，Kelvin-like 结构会连续地转向 MJO-like 结构，而不是在某个频率突然从 Kelvin 模态跳到 MJO 模态。Roundy 因此认为，MJO 和 Kelvin 波更像是一个连续谱的两个端元。

## 3. Sobel and Kim：事件尺度上存在 MJO–Kelvin transition

Sobel and Kim 直接研究了 MJO-Kelvin wave transition。他们发现，MJO 从印度洋向太平洋传播时，通常会加速、与对流耦合减弱，并变得更像一个 dry Kelvin wave。这个分析使用 OLR、ERA-Interim surface pressure 和 850 hPa zonal wind，重点不是谱图，而是 Hovmöller 图和事件追踪。

他们的事件识别方法很有参考价值：先用 20–100 天、东传波数 1–9 的 MJO 滤波，然后追踪 OLR、surface pressure 和 u850 的极值。当 pressure minimum 快速脱离 OLR minimum，并以更快速度向东传播时，就定义为 MJO 向 Kelvin 波的 transition。他们发现这种 transition 并不罕见，而且发生经度可以从东印度洋一直到中太平洋。

这说明你可以不只做谱诊断，还可以问：**P4K 中 MJO–Kelvin transition 是否更频繁、更早发生、持续更久，或者更难区分 transition 前后的两个扰动？**

> Sobel, A. H., and D.Kim (2012), The MJO-Kelvin wave transition, Geophys. Res. Lett., 39, L20808, doi:10.1029/2012GL053380.

## 4. Kikuchi et al.：MJO 内部可以由 slow Kelvin waves 组成

Kikuchi et al. 在 CINDY/DYNAMO 个例中使用 space–time wavelet transform 分析 MJO 内部的 CCEWs。他们发现，MJO 的主要对流体往往由 slow convectively coupled Kelvin waves 组成；这些 Kelvin 波在 MJO 外部传播速度约 10–13 m/s，在 MJO 内部减慢到约 8–9 m/s，有时甚至出现 3–5 m/s的更慢东传信号。
 
## 5. Roundy 2020：建议把 Kelvin 到 MJO 的整个谱区一起看

Roundy 2020 进一步强调，传统方法容易把来自不同区域、不同性质的信号混在同一个谱区，从而造成解释混乱。他提出，低频但结构上仍类似 Kelvin 波的信号不应被忽略，并认为从 Kelvin band 到 MJO 的整个谱区应当一起考虑.

## 6. Tulich and Kiladis：区域背景流会改变 MJO–Kelvin 谱结构

Tulich and Kiladis 的 regionality 研究也很重要。他们发现 Indo-Pacific 情况下可以同时出现 MJO-like peak 和较慢、较分散的 Kelvin；而 eastern Pacific 情况下则更偏向快速、经典 Kelvin 波信号。他们认为这种区域差异很大程度上与背景纬向风结构有关。

所以你的诊断最好不要只做全球热带平均，还要分区：
- Indian Ocean / Maritime Continent / western Pacific
- warm pool low-level westerly region
- eastern Pacific
- 全热带作为对照
{% endraw %}
