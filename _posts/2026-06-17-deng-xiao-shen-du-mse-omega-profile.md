---
layout: post
title: "等效深度 ｜ MSE ｜ Omega profile"
date: 2026-06-17
categories: [学习笔记]
tags: ["湿静能", "GMS", "对流", "垂直结构"]
excerpt: "湿静力能（MSE）是： 它随高度通常是 向上升高 的（由于位势能增加），但湿度项 因此垂直 MSE 剖面告诉你： 低层是否特别湿暖（高 MSE） 高层是否干冷（低 MSE） 如果低层 MSE 很高、高层 MSE 很低 → 垂直 MSE 梯度大 → 大的“湿稳定度”。 一个对流系统（如 Kelvin …"
---
{% raw %}
## 等效深度

![](https://files.mdnice.com/user/57394/6bb0279a-0014-4532-b136-c6b78d980569.png)

$$
h_i=\frac{N^2(1-\alpha)}{g\left(m^2+\frac{1}{4Hs^2}\right)},i=1\mathrm{~or~}2,
$$

$$
h_{\mathrm{eq}}=\frac{R_d\Delta m\Delta p}{4gc_pp_m},
$$

## 两种典型区域的垂直廓线和MSE垂直结构

![](https://files.mdnice.com/user/57394/ec5d867b-c39f-4172-955e-be42a3ca110d.png)
湿静力能（MSE）是：

$$
\mathrm{MSE}=c_pT+gz+L_vq
$$

- 它随高度通常是 向上升高 的（由于位势能增加），但湿度项 

因此垂直 MSE 剖面告诉你：

- 低层是否特别湿暖（高 MSE）

- 高层是否干冷（低 MSE）

如果低层 MSE 很高、高层 MSE 很低 → 垂直 MSE 梯度大 → 大的“湿稳定度”。

## 散度结构（即 inflow/outflow）是 GMS 的权重

一个对流系统（如 Kelvin wave 对流中心）有特征的风场：

低层：辐合 → inflow

高层：辐散 → outflow

这两个层面对应两个质量主通道：空气从低层进，高层出。

GMS 的物理意义是：

- 进入系统的低层空气带来多少 MSE？
- 离开系统的高层空气带走多少 MSE？

所以公式本质是：

GMS≈(outflow MSE)−(inflow MSE)

这是“能量平衡角度的稳定度”。

把风场极度简化：

- inflow 完全集中在一个低层高度（例如 850 hPa）

- outflow 完全集中在一个高层高度（例如 200 hPa）

那么 GMS 就直接等于：

$$
\mathrm{GMS}=h_{\mathrm{out}}-h_{\mathrm{in}}
$$

其中 h = MSE。

所以 GMS 直接是“上层 MSE − 下层 MSE”，非常直观。

## 为什么对流深度（divergence profile）也影响 GMS
当inflow/outflow 的高度位置变化时，GMS会收到影响

举例：

📘 情况 A：浅对流

- inflow：在 900–800 hPa

- outflow：在 500 hPa

→ outflow MSE 和 inflow MSE 的差 比较小
→ GMS 比较小

📙 情况 B：深对流（更高的上升层顶）

- inflow：同样在低层

- outflow：上升到 200 hPa

→ outflow MSE 明显更高（因为 gz 高很多）
→ MSE 差增大
→ GMS 变大

因此：

**对流越深 → GMS 越大。**

即使 MSE 剖面的形状不变，只要你把 outflow 推向更高层，高层 MSE（特别是 gz 项）会更高，因此 GMS 自然变大。

GMS 衡量的是：**空气进入对流系统时带来的能量，与空气离开系统时带走的能量之间的差值**。

这个差值由两部分决定：

- 垂直 MSE 剖面（温度 + 湿度 + 位势能）

- 对流的深浅（决定 inflow 和 outflow 在垂直上的位置）

这就是为什么 GMS 是“湿稳定度”。
也解释了为什么全球变暖后深对流增多会使 GMS 上升。

## 

where $$h=L_vq + gz + c_pT$$ represents the moist static energy (in energy unit), $$c_p$$ is specific heat at constant pressure, $$T$$ is air temperature, $$z$$ is geopotential height, $$q$$ is specific humidity, and $$L_v$$ is the heat of condensation.  Here, $$\Delta p=p_0 -p_t$$ is the depth of troposphere, $$p_0$$ is surface pressure (1000 hPa), $$p_t$$ as the neutral buoyancy level (LNB). The LNB is a useful proxy for the depth of convection, followed by \cite{liHowCloseAre2022}, defined as the level presumably in the upper troposphere at which the environmental $$h_s$$ first exceeds the 1000 hPa value of h and call it LNB.

$$\partial_ph$$ represents the vertical gradient of MSE and $$\Omega$$ is the typical vertical profile of vertical motion for deep convection. In this study, $$\Omega$$ is obtained by using Eq.(A3) in \citeA{dangProcessorientedGMSPlane2025}, in which the vertical profile of temperature changes are mainly controlled by deep convection in an approximately adiabatic process. This quantity measures the vertical stratification relevant to moist convection under CQE constraints.

$$
\Omega\left(p\right)=\int_{p_{0}}^{p}\left(A^{+}\left(p\right)-\widehat{A^{+}}\right)dp
$$

$$
A^{+}\left(p\right)=\kappa\int_{p_{0}}^{p}A\left(p\right)dlnp
$$

$$
\widehat{A^+}=\Delta p^{-1}\int_{p_0}^{p_t}A^+\left(p\right)dp
$$

Following \citeA{liHowCloseAre2022} and \cite{dangProcessorientedGMSPlane2025}, the $$A(p)$$-profile follows the dry adiabats below cloud base ($$p_b$$,here is 950 hPa), defined at the lifting condensation level (LCL), and the moist adiabats from $$p_b$$ to $$p_t$$. 

which yields:

$$
A\left(p\right)=\left(1+\gamma_{b}\right)^{-1}\left(\frac{p}{p_{b}}\right)^{\kappa},p_{0}\geq p\geq p_b
$$

$$
A\left(p\right)=\left(1+\gamma\right)^{-1}\times\exp\left[-\kappa{\int_{p}^{p_{b}}\left(1+\gamma\right)^{-1}dln\overset{\cdot}{\operatorname*{p}}}\right],p_{b}\geq p\geq p_{t}
$$

where $$A$$, a function of temperature describes the profile of temperature perturbations subject to CQE constrains, $$\gamma=\frac{dq_{sat}}{dT}$$, and $$q_sat$$ is the saturation specific humidity, governed by the Clausius-Clapeyron equation, defined as:

$$
\gamma=\frac{\varepsilon L_v^2}{c_ppR_vT^2}e_s
$$

$$
e_s=e_0\mathrm{exp}\left[\frac{L_v}{R_v}\left(\frac{1}{T_0}-\frac{1}{T}\right)\right]
$$

where $$\varepsilon=0.622$$, $$R_v= 461.5 \mathrm{Jkg}^{-1}\mathrm{K}^{-1}$$ is gas constant of water vapor, $$T_0=273.15 K$$, $$e_s$$ is saturation water vapor pressure, and $$e_0=6.11$$ hPa is the saturation water vapor pressure at temperature $$T_0$$.
{% endraw %}
