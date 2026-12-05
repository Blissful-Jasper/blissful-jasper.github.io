---
layout: post
title: "GMD ｜ 模拟地球系统的组成部分及其在公里和亚公里尺度上的相互作用"
date: 2026-06-17
categories: [文献阅读]
tags: ["GMD", "公里尺度模式", "降水", "对流"]
excerpt: "Hohenegger, C., Korn, P., Linardakis, L., Redler, R., Schnur, R., Adamidis, P., Bao, J., Bastin, S., Behravesh, M., Bergemann, M., Biercamp, J., Bocke…"
---
{% raw %}
Hohenegger, C., Korn, P., Linardakis, L., Redler, R., Schnur, R., Adamidis, P., Bao, J., Bastin, S., Behravesh, M., Bergemann, M., Biercamp, J., Bockelmann, H., Brokopf, R., Brüggemann, N., Casaroli, L., Chegini, F., Datseris, G., Esch, M., George, G., Giorgetta, M., Gutjahr, O., Haak, H., Hanke, M., Ilyina, T., Jahns, T., Jungclaus, J., Kern, M., Klocke, D., Kluft, L., Kölling, T., Kornblueh, L., Kosukhin, S., Kroll, C., Lee, J., Mauritsen, T., Mehlmann, C., Mieslinger, T., Naumann, A.K., Paccini, L., Peinado, A., Praturi, D.S., Putrasahan, D., Rast, S., Riddick, T., Roeber, N., Schmidt, H., Schulzweida, U., Schütte, F., Segura, H., Shevchenko, R., Singh, V., Specht, M., Stephan, C.C., Von Storch, J.-S., Vogel, R., Wengel, C., Winkler, M., Ziemen, F., Marotzke, J., Stevens, B., 2023. ICON-sapphire: Simulating the components of the earth system and their interactions at kilometer and subkilometer scales. Geosci. Model Dev. 16, 779–811. https://doi.org/10.5194/gmd-16-779-2023

## 摘要

最先进的地球系统模型通常采用 O（100 公里）的网格间距，这太粗糙，无法明确解析地球系统中能量和物质流动的主要驱动因素。
在本文中，我们提出了新的 ICON-Sapphire 模型配置，其目标是以 **10 公里或更细的网格间距**表示地球系统的组成部分及其相互作用。

我们证明了 ICON-Sapphire 可以 
- (i) 在网格间距为 **5 公里的季节尺度**、网格间距为 **2.5 公里月尺度**以及网格间距为 **1.25 公里的日尺度**上全球耦合运行。
- (ii) 在仅大气模拟中，在有限面积域上使用百米网格间距来解析大气中的大的涡旋； 
- (iii) 通过使用 1.25 km 的全球统一网格或最细网格间距为 530 m 的伸缩网格来解决亚中尺度海洋涡旋，后者与均匀大气相结合； 
- (iv) 在仅海洋模拟中模拟生物地球化学，在 10 公里处积分 4 年。

从这些结果推断，包括交互式碳在内的数十年全球模拟现在已经成为可能，并且解决大气中大涡流和海洋中亚中尺度涡流的短期全球模拟也已触手可及。

## 介绍

地球系统模型（ESM）多年来已经发展成为复杂的工具，旨在模拟地球系统主要组成部分（海洋、陆地、大气、冰冻圈）的能量和物质流动，具有模拟交互式碳循环的独特能力。但是其运行网格间距为100km。

在大气中，100km太粗糙，无法明确表示大气对流导致的能量和水的垂直传输。
- 对流是辐射能垂直重新分配的主要机制，也是热带地区降雨的主要产生机制 (Stevens and Bony, 2013)。

在海洋中，O(100 km) 的网格间距也太粗，无法明确表示中尺度涡旋。
- 中尺度涡旋控制深海对热量和碳的吸收，并将模拟的海洋性质从平滑的层流转变为混沌的湍流，从而构建大尺度环流(Hewitt et al., 2017)。

在这项研究中，我们提出了非静水力学 (ICON) 模型的新配置，称为 ICON-Sapphire，由马克斯·普朗克气象研究所开发，用于模拟地球系统的组成部分及其在公里和亚公里尺度上的相互作用。

### 有限分辨率对于模拟的偏差

鉴于计算机资源的有限性，复杂程度的增加是以分辨率提高为代价的。有限分辨率所施加的近似被认为是众所周知的偏差的原因。
- 在热带地区，降雨仍然过早几个小时，雨带的位置偏移，陆地上的降雨太少，这对生物圈的表征产生了影响，而生物圈的表征很大程度上取决于降水分布。
- 海面温度（SST）仍然存在显着的偏差，例如大陆西海岸上升流区域的暖偏差、热带大西洋和太平洋的冷舌偏差以及北大西洋的副极地冷偏差

### 仅大气模型的相关研究

存在公里和亚中尺度里尺度的大气模型，最近的非静水力域模拟大气环流动力学 (DYAMOND) 比对项目表明，现在可以使用一系列大气模型（网格间距细至 2.5）在短时间内（40 天）进行全球公里级模拟(Stevens et al., 2019)。
- 百米分辨率模拟的可行性：可以明确的表示深对流、浅对流(Stevens et al., 2020a)
  -  分辨率的提高有力地显示了对流风暴的昼夜周期、组织和传播的表现方面的改进
  -  获得了对于极端事件、地形降水和阻塞的更真实再现；由表明不均匀性引发的中尺度环流和对流之间的相互作用变得更可见
  
### 仅海洋模型的相关研究
  
  在短时间尺度内使用 1/48° 的网格间距进行了仅海洋模式的全球模拟。
  - 网格间距为 1/10° 或更高分辨率的海洋模型可以更好地表示上升流区域，并更现实地定位边界流；这些特征可以减少相关的海温偏差。
  
  
以上相关高分辨率海洋或者大气模式的开发，使得耦合的高分辨率模式的必要。旨在解决小尺度、目标网格间距小于10km的相关问题。
以下文章的主要内容：
- 1、描述此次开发的ICON-Sapphire
- 2、表明超高分辨率模拟在技术上是可行的
- 3、调查地球系统的基本特征可以在多大程度上使用明确表示大多数相关气候过程的配置来再现，从而也突出这种配置的潜在缺点。

~以上模式是在GPU上运行的~

## 模式描述

ICON 模式最初由马克斯·普朗克气象研究所 (MPI-M) 开发，用于粗分辨率（网格间距为 O(100 km)）气候模拟，并由德国气象局 (DWD) 开发，用于天气预报。DWD配置，也叫ICON-NWP，仅模拟大气以及陆地表面过程的简单表示，而 MPI-M 配置包括 ESM 中传统使用的所有组件，特别是陆地和海洋的生物地球化学。在大气中，两种模式配置共享相同的动力核心和示踪剂传输方案，但依赖于不同的物理参数化。ICON的粗分辨率配置，称为ICON-ESM。

![](https://files.mdnice.com/user/57394/611476df-2b2f-45dc-883d-529ac9d3f54e.png)

ICON-Sapphire 中的地球系统分为三个主要组成部分：
- 大气
- 陆地
- 海洋（包括海冰）

海洋生物地球化学由汉堡海洋碳循环（HAMOCC）模型模拟，而所有陆地表面过程，包括生物地球化学，由汉堡生物圈-大气耦合Jena Scheme）模拟。大气和海洋之间的相互作用由一个耦合器 (YAC) 处理，而由于选择隐式耦合，陆地通过湍流程序直接耦合到大气。海洋中的生物地球化学示踪剂通过与温度和盐度相同的数值程序进行传输，并且碳与大气进行交换。 

ICON-Sapphire 的大气部分可以在既可以全球模拟也可以区域模拟，两者都仅支持统一网格：

ICON-Sapphire 的海洋部分只能在全球范围内运行，但可以利用非均匀网格，从而可以在一次模拟中平滑地细化网格间距，从而放大感兴趣的区域以实现更高分辨率。

![](https://files.mdnice.com/user/57394/607c3887-3cc1-472a-926d-1e067b0ccb79.jpg)

### 大气部分

通过求解 3D 非静水力版本的纳维-斯托克斯方程以及球体上的质量和热能守恒定律来模拟大气的演化。

![](https://files.mdnice.com/user/57394/af386776-aa4d-457b-aeb4-86f33860a405.png)

![](https://files.mdnice.com/user/57394/7ece86d4-1e87-4bf1-ac7c-77d11d904f93.png)

这些方程通过two-time-level预测校正器方案进行时间积分。

![](https://files.mdnice.com/user/57394/be5b19d6-75e5-4c49-b6b0-fd9994da30a8.png)

空间离散化是在二十面体-三角形 C 网格上进行的。

边界条件可以使用多种方式：

- 大尺度模拟或再分析
- 设置位周期边界

垂直方向上，地形遵循sigma-z坐标系，顶层阻尼系数使用1 $$s^{-1}$$

### 物理参数化

ICON-Sapphire 配置仅保留了物理过程的参数化，而这些物理过程显然无法用千米尺度的底层方程来表示。包括
- 辐射 （Radiative Transfer for Energetics RRTM for General circulation model applications-Parallel (**RTE-RRTMGP**) scheme (Pincus et al., 2019)）
- 微物理 （one-moment (Baldauf et al., 2011)）
- 湍流 （Smagorinsky scheme (Smagorinsky, 1963) with modifications by Lilly (1962).）

为了避免进一步或更复杂的参数化，没有设置关于浅对流、次网格云覆盖、地形阻力。使用简化的参数化方案可以帮我们了解哪些气候特性取决于在千米尺度上仍未得到充分解决的细节。

### 陆地 （JSBACH land surface model version 4）

### 海洋 （ocean model ICON-O）

- 包含海冰model， Finite-Element Sea Ice Model (FESIM) (Danilov et al., 2015).

- 海洋生物地球化学成分为HAMOCC6 (Ilyina et al., 2013)

### 耦合器

大气和海洋的耦合使用YAC (Hanke et al., 2016) version 2.4.2.，且是重写的全新版本。

考虑到不同的阻力系数，
- 大气向海洋提供海洋和海冰上方风应力的纬向和经向分量、整个网格单元的雨雪形式的表面淡水通量、网格单元海洋部分的蒸发、短波和长波辐射、海洋潜热和感热通量、海冰表面和底部融化潜力、10 米风速和海平面气压。
- 海洋提供海面温度、海面速度的纬向和经向分量、冰雪厚度以及冰浓度。

### 输入/输出

原始数据的分辨率是0.5°x0.5°，地形数据源自全球土地一公里的基本高程项目，分辨率为30'',大约1km

- 1、在预处理步骤中将外部数据和初始条件插值到水平网格上，垂向插值在模型模拟期间在线进行。对于陆地表面，所需的外部物理参数基于相同的数据集。

在本实验中，大气温室气体的全球平均浓度被设置为模拟年份的值，臭氧在月的时间尺度上变化，数据集取自模型对比项目（Input4MIPS）的输入数据集，分辨率为1.875°乘2.5°（LATXLON），然后选择2014年为默认情况。气溶胶是根据 Kinne (2019) 指定的，提供 1° 网格上的每月数据。

初始条件：
- ECMWF
  - 变量还包括：soil moisture, soil and surface temperatures, and snow cover
  
海洋初始状态取自在气候强迫下运行的海洋模型。

### 计算资源

对于5km的数值模拟，使用32-bit和netcdf-4输出了大约**40 TB**，当分辨率达到2.5km时，输出存储达到**135TB**

/恐怖如斯/

测试发现，耦合模式最高可以达到1.25km的分辨率，基本上达到极限了。

### 关键模拟case

本文中的几个模拟例子的参数设置

![](https://files.mdnice.com/user/57394/a0b27cbf-d2b5-44e2-a987-dec7b07889c5.png)

---
### 主要模拟结果

后续是一些模拟结果，主要包括：

- 5km模拟结果

![](https://files.mdnice.com/user/57394/bb35dc74-50ea-4702-ba64-ab7833ee9c41.png)

- 2.5km模拟结果

![](https://files.mdnice.com/user/57394/38c59e74-ace7-4550-9584-d838c6e9b419.jpg)

- 大气中的大涡

- 海洋中的亚中尺度涡旋

![](https://files.mdnice.com/user/57394/dee81b6c-cc6a-4d70-a193-1f92c46129aa.jpg)

- 海洋中1.25km的动能分布
![](https://files.mdnice.com/user/57394/2899ba64-0279-4cbc-ab51-537171e5121d.jpg)
{% endraw %}
