---
layout: post
title: "GRL ｜ Learning by Doing: Seasonal and Diurnal Features of Tropic"
date: 2026-06-17
categories: [文献阅读]
tags: ["GRL", "降水"]
excerpt: "使用ICON-S研究了热带条带的季节和日变化特征，以及在热带降水方面的局限性。通过解析中β尺度过程，重现了雨带结构及其季节性（纬向和经向迁移和扩大），陆地上的表现比海洋上的表现更好，并且与观测结果的一致程度非常高。 ICON-S在捕捉东半球海洋热带雨林的季节性特征方面尤其困难，这一问题与赤道寒冷的海…"
---
{% raw %}
> **原文**：Segura, H., Hohenegger, C., Wengel, C., & Stevens, B. (2022). Learning by Doing: Seasonal and Diurnal Features of Tropical Precipitation in a Global‐Coupled Storm‐Resolving Model. Geophysical Research Letters, 49(24), e2022GL101796. https://doi.org/10.1029/2022GL101796

## 摘要

使用ICON-S研究了热带条带的季节和日变化特征，以及在热带降水方面的局限性。通过解析中β尺度过程，重现了雨带结构及其季节性（纬向和经向迁移和扩大），陆地上的表现比海洋上的表现更好，并且与观测结果的一致程度非常高。

- ICON-S在捕捉东半球海洋热带雨林的季节性特征方面尤其困难，这一问题与赤道寒冷的海表温度偏差有关。

ICON-S还表明，完美地代表陆地上空降水的日循环并不是捕捉陆地上空雨带季节性特征的必要条件，而在海洋上空，5公里足以充分代表降水的日循环特征。

## 模式配置

ICON配置如下：

- 5km分辨率
- 90 大气垂直层levels
- 128 海洋levels
- 5 soil layes

最终被插值为0.1°x0.1°

使用GPM数据来进行模式的验证和对比

## 结果
### 年平均结构

在**中太平洋和西非之间的地区**，ICON-S与IMERG气候态之间高度相似，差异在海洋大陆附近最大。

有三个突出的偏差：

- 印度-太平洋地区的双（double）降水带
- 纬向更细长的南太平洋辐合带
- 东太平洋双ITCZ的标志

解释原因是：**由于该地区的海温年平均结构没有得到正确的体现，赤道存在较强的冷偏差**，即模式的偏差。

此外，平均热带降水也存在高估，这个原因可能是卫星观测的降水低估了降水量。

值得注意的是，陆地上的偏差比海洋上的偏差大，这是使用模式对流参数化无非捕捉的。

![fig.1:a)： 填色是ICON-S，黑色和灰色等值线分别为ICON-S和IMERG的年平均的80%分位数
b): 填色为ICON-S的2021年1-2月减去2020年8-9月的差值，蓝色等值线为-3mm/day的IMERG，紫色等值线为3mm/day的IMERG。
c-d): 2020年2月热带海洋和热带陆地降水日周期的时钟图。角度代表当地时间，半径代表强度。](https://files.mdnice.com/user/57394/6c80f243-ce62-4e47-8420-42797537a3e5.png)

### 海洋/陆地上的条带区域

通过相关系数来评估不太区域中模式的模拟情况，包括经向、纬向摆动和区域相似性。同样的方法也评估了陆地上的条带，在陆地上的模拟情况更好，其原因可能与SST偏差有关

![fig.2](https://files.mdnice.com/user/57394/76b0769c-ccaa-486a-955a-0f01bc084bc5.png)

![fig.3](https://files.mdnice.com/user/57394/17e57932-57a7-4722-a693-c0a0f95aa41a.png)

### Changing SST pattern

在模型开发周期中，进行了与ICON-S类似的模拟，其中从大气到海洋的动量传递被关闭，以测试**风生环流对模拟的影响**。这导致了海表温度模态的重大变化，使我们能够深入了解SST-pattern对热带降水结构的影响。这里测试了一个更暖的SST，命名为ICON-S_WarmEq。

并发现，**海温偏差是ICON-S对东半球热带降水条带模拟误差的原因**。

![fig.4](https://files.mdnice.com/user/57394/0c3c0664-28ff-4b11-a20a-b3a9483905fb.png)

## 讨论

即使海温结构没有正确模拟，但是ICON-S中陆地上雨带的正确模拟，以及IMERG中陆地上夏季-冬季降水幅度的微小内部变化表明陆地上存在一种机制，使得降雨更容易重现。一种假设是**土壤湿度和降水之间存在负反馈**(see Hohenegger & Stevens, 2018)，这使降水分布均匀化并抑制降水扰动。使用对流参数化的模型中这种机制的错误描述可能掩盖了它在调节陆地降水方面的作用。

这很有意思，研究土壤和降水之间的反馈，因为陆地和海洋的区别就是陆地会变干。那么，陆地到底是阻碍还是支持对流的组织化发展呢？有兴趣的可以看看下面这篇PNAS的文章。

Hohenegger, C., & Stevens, B. (2018). The role of the permanent wilting point in controlling the spatial distribution of precipitation. Proceedings of the National Academy of Sciences of the United States of America, 115(22), 5692–5697. https://doi.org/10.1073/pnas.1718842115
{% endraw %}
