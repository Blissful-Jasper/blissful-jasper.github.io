---
layout: post
title: "能量平衡"
date: 2026-06-17
categories: [学习笔记]
tags: []
excerpt: "这里记录一下，我是怎么来算能量平衡的，ICON模式里面输出7个辐射相关变量： 可以通过下图来理解各个变量： 这里考虑对于整个气柱来看，只考虑进入大气和离开大气，得到最终留在大气中的能量，从而判断大气是得到还是失去能量。 这里定义净的辐射通量即为： 也可以，而两项分别计算为： 这里，我将地表感热通量也…"
---
{% raw %}
## 写在前面

这里记录一下，我是怎么来算能量平衡的，ICON模式里面输出7个辐射相关变量：

```python

rad_vars = {
    'rlus': 'Surface Upwelling Longwave',       # 地表上行长波, 进入大气
    'rsdt': 'TOA Incident Solar',               # 大气顶入射太阳辐射, 进入大气
    'rsus': 'Surface Upwelling Shortwave' ,     # 地表上行短波, 进入大气
    
    'rsds': 'Surface Downwelling Shortwave',    # 地表下行短波, 离开大气
    'rsut': 'TOA Outgoing Shortwave',           # 大气顶外逸短波, 离开大气
    'rlut': 'TOA Outgoing Longwave (OLR)',      # 大气顶外逸长波, 离开大气
    'rlds': 'Surface Downwelling Longwave',     # 地表下行长波, 离开大气
    
    'hfls': 'Surface Upward Latent Heat Flux', # 地表向上潜热通量, 进入大气， 需要乘上-1
    'hfss': 'Surface Upward Sensible Heat Flux' # 地表向上感热通量, 进入大气， 需要乘上-1
}
```

可以通过下图来理解各个变量：

![](https://files.mdnice.com/user/57394/7e26800a-1ec3-46cc-bbca-759d5c45bd05.jpg)

这里考虑对于整个气柱来看，只考虑进入大气和离开大气，得到最终留在大气中的能量，从而判断大气是得到还是失去能量。

这里定义净的辐射通量即为：

$$
F_{net} = F_{in} - F_{out}
$$

或者

$$
F_{net} = F_{out} - F_{in}
$$

也可以，而两项分别计算为：

$$
\begin{aligned}
F_{in} &= SW_{toa}^{\downarrow} + LW_{surf}^{\uparrow} + SW_{surf}^{\uparrow} + LH + SH \\
       &= \underbrace{rsdt}_{toa \downarrow} + \underbrace{rlus + rsus}_{surface \uparrow} + \underbrace{[hfls*(-1)] + [hfss*(-1)]}_{surface \uparrow}
\end{aligned}
$$

这里，我将地表感热通量也算进去了，原本数据是负的，给他乘上-1.表示进入大气

$$
\begin{aligned}
F_{out} &= SW_{toa}^{\uparrow} + LW_{toa}^{\uparrow} + SW_{surf}^{\downarrow} + LW_{surf}^{\downarrow} \\
        &= \underbrace{rsut + rlut}_{TOA \uparrow} + \underbrace{rsds + rlds}_{surface \downarrow}
\end{aligned}
$$

ok，如何理解其结果呢？如果考虑不同的增温情景，那么
$$F_{net} = F_{in} - F_{out}$$

$$F_{net} >0$$: 大气净吸收能量 / 大气“加热”

- 例如短波加热、温室气体吸收增强、云吸收增强等

这里尝试理解一下，如果这里提供一个4倍二氧化碳的强迫，CO₂ 增加在短期内增强大气加热（top-down heating）。想象一下，大气受到一个CO₂额外的强迫，相比正常状态下，其所需要的能量相对会减少，这些能量从哪来？一般是从地表提供而来，那么地表通量会减少。蒸发减少，意味着降水可能也减少。所以，预期看到的结果，相比cntl，应该是更少的降水以及更少的蒸发。那么，大气向太空发射的LW应该高度得上升，OLR也相对更少。

## 第二种计算方法

这种方法参考自文献：

Fan, C.-S., and D. Dommenget, 2021: A diagnostic model for the large-scale tropical circulation based on moist static energy balance. Clim Dyn, 57, 3159–3181, https://doi.org/10.1007/s00382-021-05861-2.

但是有点容易晕，我最终还是用上面的那种。

### 净能量通量
进入大气柱的净能量通量 $$F_{net}$$ 为:

$$
F_{net} = F_{top} - F_{sur}
$$

分别表示：

- TOA 处的净能量通量
- 表面净能量通量
进入大气顶部的净热通量为：

$$
F_{top}=S_{top}^\downarrow-S_{top}^\uparrow-R_{top}^\uparrow,
$$

分别表示：
- TOA 入射短波辐射
- TOA 出射短波辐射
- TOA 出射长波辐射

进入表面的净热通量为：

$$
F_{sur}=S_{sur}^\downarrow-S_{sur}^\uparrow+R_{sur}^\downarrow-R_{sur}^\uparrow-E-H.
$$

分别表示：
- 地表向下短波辐射
- 表面向上短波辐射
- 地表向下长波辐射
- 表面向上长波辐射
- 表面向上潜热通量
- 表面向上感热通量
{% endraw %}
