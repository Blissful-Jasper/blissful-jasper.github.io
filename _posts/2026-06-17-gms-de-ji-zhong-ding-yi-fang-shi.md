---
layout: post
title: "GMS的几种定义方式"
date: 2026-06-17
categories: [学习笔记]
tags: ["GMS", "湿静能"]
excerpt: "Sobel and Bretherton （2003） Inoue and Back (2015) Raymond and Fuchs (2009) Kuang (2011) 计算湿静能的几种方法 Chou, C., Wu, TC. & Tan, PH. Changes in gross moist…"
---
{% raw %}
## 1、降水异常的最大值

-  Sobel and Bretherton （2003）

$$
\Gamma_{\mathrm{max}}^{\prime}\equiv\Gamma^{\prime}|_{P_{\mathrm{max}}}\,;
$$

## 2、基于湿静能与干静能异常之比
- Inoue and Back (2015)

$$
\tilde{\Gamma}^{\prime}\equiv\frac{\nabla\cdot\left(h v\right)^{\prime}\times\nabla\cdot\left(s v\right)^{\prime}}{\nabla\cdot\left(s v\right)^{\prime2}}\,
$$

## 3、基于湿静能与干静能之比
- Raymond and Fuchs (2009)

$$
\tilde{\Gamma}\equiv\frac{\nabla\cdot\left(h v\right)\times\nabla\cdot\left(s v\right)}{\nabla\cdot\left(s v\right)^{2}}\,
$$

## 4、GMS气候态

- Kuang (2011)

$$
\Gamma_{0}\equiv\frac{\overline{{{\nabla\cdot\langle h v\rangle}}}}{\overline{{{\nabla\cdot\langle s v\rangle}}}}\;;,
$$

---

计算湿静能的几种方法

1、

- Chou, C., Wu, TC. & Tan, PH. Changes in gross moist stability in the tropics under global warming. Clim Dyn 41, 2481–2496 (2013). https://doi.org/10.1007/s00382-013-1703-2

![](https://files.mdnice.com/user/57394/6f6281fb-dc8a-4e20-9844-e44431deca57.png)

2、 

- Benedict, J. J., E. D. Maloney, A. H. Sobel, and D. M. W. Frierson, 2014: Gross moist stability and MJO simulation skill in three full-physics GCMs. Journal of the Atmospheric Sciences, 71, 3327–3349, https://doi.org/10.1175/JAS-D-13-0240.1.

- s为比湿熵

![](https://files.mdnice.com/user/57394/a8c9f5c8-14d9-4952-84d2-4962668df8e4.png)

3、 

- Feng, T., J.-Y. Yu, X.-Q. Yang, and R. Huang, 2020: Convective Coupling in Tropical-Depression-Type Waves. Part II: Moisture and Moist Static Energy Budgets. Journal of the Atmospheric Sciences, 77, 3423–3440, https://doi.org/10.1175/JAS-D-19-0173.1.

![](https://files.mdnice.com/user/57394/0ba921c3-5fe2-43aa-8e34-06a9dc4482b4.png)
{% endraw %}
