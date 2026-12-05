---
layout: post
title: "GMS与相速度"
date: 2026-06-17
categories: [学习笔记]
tags: ["GMS"]
excerpt: "其中， 是总湿稳定度， 是对流层深度， 对流层中层压力。 波速与总湿稳定度的平方根成正比；也就是说，等效深度 ( ) 与总潮湿稳定性成比例。 该模型中的干开尔文波遵循相同的公式，只是将总湿稳定度替换为总干稳定度。当使用 27 K 的控制情况总干稳定度时，使用 p=750 hPa 和 pm= 600 …"
---
{% raw %}
## 线性波理论

$$
c =  [R_{d} \Delta m \Delta p /(c_{p} p_{m})]^{1/2}
$$

其中，$$\Delta m$$ 是总湿稳定度，$$\Delta p$$是对流层深度， $$p_m$$对流层中层压力。

波速与总湿稳定度的平方根成正比；也就是说，等效深度 ($$h=c^2 /g$$) 与总潮湿稳定性成比例。

该模型中的干开尔文波遵循相同的公式，只是将总湿稳定度替换为总干稳定度。当使用 27 K 的控制情况总干稳定度时，使用 p=750 hPa 和 pm= 600 hPa 参数值可得出 49 m/s的干波速度。

真实大气中或 GCM 内的总湿稳定性与赤道波的相关性尚未得到证实。

由于**总湿稳定性仅指示发生凝结的大气稳定性**，因此我们预计向上运动区域平均的总湿稳定性对于确定波速是最重要的。

## 参考文献

- Frierson, D. M., 2007: Convectively coupled Kelvin waves in an idealized moist general circulation model. Journal of the atmospheric sciences, 64, 2076–2090.
{% endraw %}
