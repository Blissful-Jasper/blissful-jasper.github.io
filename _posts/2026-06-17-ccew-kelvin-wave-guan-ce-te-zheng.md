---
layout: post
title: "CCEW ｜ Kelvin wave ｜ 观测特征"
date: 2026-06-17
categories: [学习笔记]
tags: ["Kelvin波", "赤道波动", "MJO", "对流"]
excerpt: "kelvin 波是热带赤道中一个特殊的个例，经向速度为0，其频散关系为： 有量纲的关系表示为： 在频散曲线上位于波数大于零的东侧，表示该波动是向东传播的，纬向相速度不随k变化而变化，为非频散波，沿着赤道对称分布。 其波动解的无量纲形式表示为： 有量纲形式表示为： 非频散波的相速度表示为： ,波动的水…"
---
{% raw %}
## Kelvin waves

kelvin 波是热带赤道中一个特殊的个例，经向速度为0，其频散关系为：

![w-k nondimensional](https://files.mdnice.com/user/57394/70f74013-4d93-4e1e-b011-d65342900083.png)

有量纲的关系表示为：

![w-k dimensional](https://files.mdnice.com/user/57394/a32b2234-2bc1-4a0a-bedb-6f66aa550b2f.png)

在频散曲线上位于波数大于零的东侧，表示该波动是向东传播的，纬向相速度不随k变化而变化，为非频散波，沿着赤道对称分布。

![Dispersion curves for equatorial waves as a function of the nondimensional frequency, w*, and nondimensional zonal wave number k*](https://files.mdnice.com/user/57394/62c8aec0-cca7-4673-95d7-594b9bf79ecf.png)

其波动解的无量纲形式表示为：

![The solution of zonal wind and geopotential field perturbations associated with Kelvin waves in nondim forms](https://files.mdnice.com/user/57394/63ea0924-2a91-445a-a7e1-077360b14c83.png)

有量纲形式表示为：

![dimensional forms](https://files.mdnice.com/user/57394/0c69e752-e69b-4bfe-b444-685780b9f1c2.png)

非频散波的相速度表示为：$$c=\sqrt{gh_e}$$,波动的水平能量频散由群速度决定，群速度表示为：$$c_g = \partial{\omega}/\partial{k}$$,根据频散曲线来判断，当$$\omega/k$$ 为正时，表示该波动信号是向东传播的，相反则向西传播；而当群速度为正时，表示该波动能量频散的方向是向东的，相反为负时向西。相速度在经度-时间分布图上，表示为一个周期内的移动距离/时间，而群速度表示为同一个pattern极值移动距离/时间，这里只是简单提一句。

此外，惯性重力波和Kelvin波的特征表现的更趋向于辐散，而MRG波和ER波更趋向于旋转。

对于浅水深度$$h_e$$来说，它决定了波动的速度和尺度，也被称为等效深度。在实际大气背景下，等效深度绝不应被认为是物理深度，而应被视为浅水理论的一个重要参数。

![Horizontal structures of kelvin wave solutions to the shallow water equations](https://files.mdnice.com/user/57394/fce1d8e3-66b5-4f26-bbda-549e1a18d89b.png)

![Distribution of annual mean variance for kelvin wave](https://files.mdnice.com/user/57394/e0af1971-b652-48e8-8481-d9e49962700c.png)

##  observed structure

在早期CCEWs的卫星资料研究中[Wallace and Chang, 1972; Zangvil, 1975]，相对较快的东传波和较慢的较大尺度的MJO有明显的区别，MJO的大部分功率集中在东传的纬向波数1和2,如下图所示。

![Fig-a](https://files.mdnice.com/user/57394/8cefd06a-823b-4b3f-a03b-45ff671710a2.png)

随着高分辨资料的获取，这种较快的东传波动的观测细节以及其与MJO的相互作用被更详细的描述，Nakazawa [1986, 1988] 确定了MJO内部的层次结构，其中`短周期天气尺度活跃对流单体`，现在被确定为开尔文波，构成了MJO内部云量的很大一部分。

### 观测特征
这些观测到的Kelvin波的特征表现为

- 3300-6600km 的水平尺度
- 时间周期小于10天
- 在西太平洋的东传相速度为15-20 m/s

后续的研究发现，kelvin波在印度洋上空的传播速度相比其他区域更慢，大约在12-15 m/s  [Yang et al., 2007b]，并且在通过MJO的活跃对流相位时传播的更慢、更高频、振幅更大 [Dunkerton and Crum, 1995; Roundy, 2008]。

### 观测中与ITCZ的关系

此外，Kelvin 信号在ITCZ的维度一般达到峰值，局限于赤道-10°N之间的中太平洋、东太平洋和大西洋盆地，在非洲、印度洋和南美洲[ Roundy和Frank , 2004a]上随季节变化更显著。

### 观测到的kelvin - 水平结构

![](https://files.mdnice.com/user/57394/aef4c14c-57d8-492e-954a-966db86db159.png)

在很大程度上，观测到的Kelvin波的水平动力学结构与其对应的SW模式非常相似。图7显示了850和200 hPa中太平洋开尔文波的合成Tb (阴影)，位势高度(等值线)和风(矢量)，通过使用第3部分概述的方法将这些场回归到开尔文滤波的Tb上得到。

 - 低层特征
 
注意到赤道附近**以纬向风为主，赤道附近高度场和风场的纬向对称性，以及高度场和风场的同位相关系**，都是理论预测的)。850 h Pa上低层Tb以东为偏东风，以西为偏西风，该层纬向辐合最大值位于Tb最小值a以东几百公里处。

当环流场关于赤道保持近乎对称时，Tb信号基本是非对称的，因为赤道海表面温度通常太冷，不足以支持东太平洋的深对流(fig-7b)。

- 高层特征

在对流层高层，与Kelvin波相关的高度场和风场与对流层低层相反(图7c )，有一些微小但重要的差异。

高度在最低Tb的东边高，西边低，关于赤道对称。赤道纬向流仍与气压场同位相，但现在也有经向质量流出，远离和向赤道方向流出，产生显著的非地转环流。这些差异凸显了一个事实，即在实际大气中，与SW理论[ Chao , 2007]所预期的环流存在一些实质性的偏差。

### 观测到的kelvin - 垂直结构

![](https://files.mdnice.com/user/57394/a50c4231-19ba-42f4-a6f0-f5b8956e3cbe.png)

图8显示了Majuro ( 7.1 ° N , 171.4 ° E)岛上太平洋中部Kelvin波的回归Tb、纬向风、温度和湿度异常。这些截面中的时间轴从右向左运行，因此这些图形也可以被视为**向东传播的经度高度截面**。

- kelvin波 纬向风的垂直结构

图8a所示的纬向风-高度剖面证实了图7所示的再分析风异常，对流层**低层东风扰动在Tb最低值前12 h转变为西风扰动**，**最大纬向辐合位于最深厚对流的东侧**，而对流层高层最大纬向散度与低Tb本身一致。然而，这种位相在垂直方向上有很大的变化，这是**因为对流层低层随高度向西倾斜，对流层高层和平流层低层向东倾斜**。

- kelvin波 热力学的垂直结构

温度(图8b )和比湿(图8c )截面揭示了开尔文波热力学的重要线索。

在Tb最低值出现前2天开始，**对流层低层湿度大幅度增加，在第0天垂直范围先缓慢加深，然后迅速增加**。同时，**对流层低层增暖，- 2日从地面到500 h Pa附近出现正的温度异常**。在Tb最低值前12 h开始，**对流层低层迅速变干变冷，而对流层高层则保持暖湿**。850 - 500 h Pa层宽广的冷信号可能意味着垂直平流的绝热冷却，而近地面冷干池的分离则与对流一致。深对流非绝热加热与温度正相关，与有效位能( APE )的产生和波动增长一致。

---

温度和湿度的演变也可以与云的形态联系起来，Straub和Kiladis [ 2002 ]指出，云的形态开始于浅对流，在第0天发展为深对流，在主要对流信号过后，结束于对流层上层覆盖的相对无云层(即层状云和降水[ Houze , 2004 ])。因此，浅对流最初湿润了对流层低层；随后，深对流使整个对流层都变得湿润；最后，层状云与对流层上层的湿润和对流层下层的干燥相联系。后者也因低层干空气中层状降水的蒸发而降温。

---

虽然对流耦合Kelvin波的对流层结构在很大程度上由于非绝热加热和垂直平流的相互作用而变得复杂，但动力场中倾斜(或' '肘, ' '在250 h Pa)的对流层上层变化信号更容易解释为**对流层移动热源产生的波能量向上传播的响应**。在开尔文波中，甚至在这里考察的所有其他CCEW中，最深对流区100 h Pa附近的对流层顶层都显示出很强的冷信号。这被解释为对下方诱导的上升运动的静力响应，而不是归因于对流顶部或辐射冷却[Sherwood and Wahrlich, 1999; Holloway and Neelin, 2007]。

## Kelvin 波的动力机制

- 赤道对流触发

- 热带外强迫触发

除了前期赤道对流触发新的开尔文波事件外，还有有力的证据表明开尔文波也可以通过温带外强迫触发。Straub和Kiladis [ 2003a ]发现起源于西太平洋的Kelvin波对流优先于南印度洋风暴轴外的温带Rossby波列活动。Liebmann et al.[ 2009 ]给出的证据表明，从南美洲温带外沿安第斯山脉东坡向北传播到热带深处的海平面"压力激增"往往先于亚马逊上空的开尔文波活动。他们把从太平洋传播到南美洲的频繁的开尔文波(如图6所示)与其他起源的波区分开来。

## kelvin 波的影响

- Kelvin - MJO 相互作用

kelvin 波进入印度洋可以触发MJO，其相互作用通过与MJO相关的太平洋贸易风的突然增加以及ENSO生效有关。

- kelvin & 降水 & 热带气旋

Kelvin波与南海夏季风的爆发密切相关[Straub et al. 2006]，同时还会影响热带气旋的生成[Roundy, 2008].

> Kiladis, G. N., M. C. Wheeler, P. T. Haertel, K. H. Straub, and
P. E. Roundy (2009), Convectively coupled equatorial waves, Rev.
Geophys., 47, RG2003, doi:10.1029/2008RG000266
{% endraw %}
