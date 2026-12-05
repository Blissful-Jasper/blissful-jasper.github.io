---
layout: post
title: "BAMS ｜ 面向过程的气候和天气预报模型评估"
date: 2026-06-17
categories: [文献阅读]
tags: ["BAMS", "MJO", "湿静能", "降水"]
excerpt: "/挺好的项目，不晓得后续有没有维护了/ 目前全球模式的主要偏差: 冷舌与热带辐合带 ENSO相关的海表面温度与降水异常的结构 MJO的模拟 热带季风降水和印度洋过程 AMOC的强度 热带外气旋轨迹 热带-热带外遥相关 大尺度环流相关的云相互作用 气候和天气预报界长期以来对进行过程研究和应用面向过程的…"
---
{% raw %}
> **原文**：Maloney, E.D., Gettelman, A., Ming, Y., Neelin, J.D., Barrie, D., Mariotti, A., Chen, C.-C., Coleman, D.R.B., Kuo, Y.-H., Singh, B., Annamalai, H., Berg, A., Booth, J.F., Camargo, S.J., Dai, A., Gonzalez, A., Hafner, J., Jiang, X., Jing, X., Kim, D., Kumar, A., Moon, Y., Naud, C.M., Sobel, A.H., Suzuki, K., Wang, F., Wang, J., Wing, A.A., Xu, X., Zhao, M., 2019. Process-oriented evaluation of climate and weather forecasting models. Bulletin of the American Meteorological Society 100, 1665–1686. https://doi.org/10.1175/BAMS-D-18-0042.1

/挺好的项目，不晓得后续有没有维护了/

## 介绍

目前全球模式的主要偏差:

- 冷舌与热带辐合带
- ENSO相关的海表面温度与降水异常的结构
- MJO的模拟
- 热带季风降水和印度洋过程
- AMOC的强度
- 热带外气旋轨迹
- 热带-热带外遥相关
- 大尺度环流相关的云相互作用

气候和天气预报界长期以来对进行过程研究和应用**面向过程的诊断 (POD)** 有着浓厚的兴趣，这些研究和诊断旨在为参数化改进提供信息，以解决这些长期存在的模型偏差。
- POD 描述了特定的物理过程或突发行为，假设与模拟观察到的现象的能力有关。
  - 一个例子是热带对流的季节内变化，这可以通过热带地区降水变化的指数或功率谱来测量。
  - 代表大气对流对自由对流层水汽敏感性的 POD，表明对流和水汽在日尺度上存在很强的耦合，这也能够辨别具有强和弱季节内变化的模型
  
  
## MJO 遥相关偏差

Henderson et al. (2017)记录了 CMIP5 模型中 MJO 中纬度遥相关误差的原因。
- 由于MJO遥相关对中纬度地区的大气河流、阻塞和其他极端事件有重大影响，模型中的遥相关误差对中纬度极端天气的次季节预测具有重要影响(e.g., Henderson et al. 2016; Mundhenk et al. 2018; Baggett et al. 2017). Henderson et al. (2017)开发了将遥相关偏差与北太平洋急流的位置和范围偏差联系起来的诊断方法。

![](https://files.mdnice.com/user/57394/674bc382-72c6-436d-a695-864efd4d22d4.png)

## MJO传播和强度诊断

MJO 传播的诊断是发现**对流层低层水汽的水平平流在冬季 MJO 向东传播中起着关键作用。**

- (e.g., Maloney 2009; Kiranmayi and Maloney 2011; Sobel et al. 2014; Chikira 2014; Kim et al. 2014b; Adames and Wallace 2015; Jiang 2017; Kim et al. 2017, Jiang et al. 2018).

在此过程下，赤道印太地区冬季平均对流层低层水汽的空间分布（图3a）对于MJO异常风场通过平流对MJO对流东部（西部）增湿（干燥）至关重要。
  - 特别是，在约 25 个 GCM 模拟中，代表海洋大陆地区 900-650 hPa 平均水汽pattern的模拟技巧（图 3a 中的红色矩形）与 MJO 东向传播技能表现出高度相关性（约 0.8）

**MJO强度评估指标**：
- 对流水汽调整时间尺度 $$\tau$$，由**可降水量和surface降水的季节内扰动之比**定义
  - 参数描述了降水必须以多快的速度发生才能去除多余的柱状水蒸气，或者每单位柱状水蒸气异常的表面降水生成效率，并且与上述对流爆发诊断高度相关。

![](https://files.mdnice.com/user/57394/46503ca1-0340-4f62-99ba-1d3378da84d5.png)

## AMOC 结构诊断

AMOC 北向流的上肢与南向流的下肢之间存在较大的温度 (T) 和盐度 (S) 差异，负责大量海洋热量和淡水输送，因此在确定气候系统的平均状态和变率方面起着根本性的作用。
在气候模型中，诊断 AMOC 主要取决于**环流的规模或体积输送**（e.g., Cheng et al. 2013; Collins et al. 2013），而水属性的作用则较少被量化。

## 赤道太平洋的ENSO-降水诊断

赤道太平洋降水和相关的非绝热加热异常是该框架的基础，并且在水平温度梯度较弱的地区（例如热带海洋），湿静能 (MSE) 变化主要是由于水汽变化造成的，并且与降水密切相关(Neelin and Held 1987; Bretherton et al. 2006），我们开发了基于垂直积分的 MSE 收支的 POD。

- 图 5 分别显示了赤道中部太平洋（图 5a）和东部太平洋（图 5b）厄尔尼诺冬季合成图模拟的异常降水和 $$F_rad$$ 柱净辐射通量辐散之间的散点图。这些图中的强模型间相关性表明，降水的系统性偏差与 $$F_rad$$的偏差类似。
- 无论是在厄尔尼诺还是拉尼娜冬季，$$F_rad$$，尤其是净长波辐射通量偏差在MSE收支中的系统性偏差占主导地位。
- 在这里，$$F_rad$$ 值越高，表示云辐射反馈越强(Stephens et al. 2008)，$$F_rad$$ 中的系统性偏差与模拟的自由对流层水分异常密切相关，而后者又与降水偏差密切相关。

![](https://files.mdnice.com/user/57394/4fa7a93b-9c32-4028-bc4d-bd679e48f8dc.png)

## 暖雨过程

**将雷达反射率剖面合成为在每个云内光学深度处归一化的概率密度函数形式**，该光学深度是通过根据绝热剖面假设垂直切割云光学厚度来确定的。
这样构建的统计数据称为光学深度轮廓频率图 (CFODD)，以揭示暖顶云的垂直微物理结构如何从非降水状态（图 6a）过渡到降水状态（图 6c）。这些统计数据提供了对聚结过程的直接洞察。

![](https://files.mdnice.com/user/57394/690324a1-c80c-4095-9f0d-f44653fb3fa3.png)

## 热带气旋

当提供风暴信息（例如中心位置和强度）时，此模块会计算风暴中心周围动态和热力学场的方位角平均值，这有助于识别导致模拟 TC 的模型间差异的物理过程。

- 图 7 显示了此 POD 的示例输出。上面两行显示切向和径向速度以及相对湿度和压力速度的半径-压力图，而下面一行显示降雨率。
- 来自四个不同 GCM 模拟的 TC 合成结构显示了气旋切向风和典型的二次环流，它们由朝向中心的低层径向流入、围绕中心的上升运动和远离中心的高层径向流出组成。

![(https://files.mdnice.com/user/57394/52bb0592-c57c-467c-bb66-1ed5fb4ad963.png)

## 土壤湿度对蒸散量的控制。
土壤湿度与大气相互作用是陆地上表面气候调控的重要因子。

- 评估对象主要是：**蒸散（ET）对土壤湿度的依赖性**

## 中尺度气旋、锋面、风暴轴

温带气旋在中纬度地区产生降水、风和云。 
GCM 需要捕获单个气旋事件及其累积行为的动力学和热力学特性。
**使用拉格朗日跟踪算法和合成对气旋和/或其锋面的特征**进行有针对性的分析。
- 对稳定性和云量之间关系的解释
- 精确定位 GCM 云发生偏差的天气位置和条件

![](https://files.mdnice.com/user/57394/6a5e7686-9bd5-4aba-acf4-c7a36ccefbe8.jpg)

## 日循环

近地表温度、压力、风、能量通量、降水和其他变量的日变化很大，特别是在温暖季节的陆地上。这些变化与许多地表和大气过程有关；因此，它们可以用作诊断和评估天气和气候模型的手段(Dai and Trenberth 2004)。

---

## NOAA开发的一套诊断框架
- https://www.gfdl.noaa.gov/mdtf-diagnostics/

GitHub教程
- https://github.com/NOAA-GFDL/MDTF-diagnostics#quickstart-installation-instructions

![](https://files.mdnice.com/user/57394/9f33cb0f-f711-44cb-b9c9-5d71e0232f04.png)

![](https://files.mdnice.com/user/57394/28f1d0fb-833a-433a-bc99-bf69022ceab2.png)
{% endraw %}
