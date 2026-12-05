---
layout: post
title: "GRL ｜ Autocorrelation—A Simple Diagnostic for Trop"
date: 2026-06-17
categories: [文献阅读]
tags: ["GRL", "MJO", "赤道波动", "降水"]
excerpt: "提出了一个日降水滞后为1的自相关作为气候模式中热带降水变率的一个简单诊断，该度量在热带具有相对均匀的正态分布。 在热带大部分地区，降水是比较连续的，但是在一些陆地上有例外：例如撒哈拉地区，高频降水事件占据主导，对应于高频对流赤道波动，导致了产生异常低的自相关数值 CMIP6模式高估了自相关性；当使用…"
---
{% raw %}
## 自相关-全球千米尺度气候模式对热带降水变率的简单诊断

提出了一个日降水滞后为1的自相关作为气候模式中热带降水变率的一个简单诊断，该度量在热带具有相对均匀的正态分布。

- 在热带大部分地区，降水是比较连续的，但是在一些陆地上有例外：例如撒哈拉地区，高频降水事件占据主导，对应于高频对流赤道波动，导致了产生异常低的自相关数值
- CMIP6模式高估了自相关性；当使用深对流参数化方案时，陆地和海洋上的自相关增加，表明陆面-大气相互作用对自相关的变化没有影响

## 介绍

与许多热带降水相联系的对流系统并不是纯粹随机的，而是由更大尺度的动力学过程组织起来的，从中尺度对流系统( MCSs )到天气尺度对流耦合赤道波( CCEWs )和行星尺度Madden - Julian振荡( MJO )。因此，热带降水的日变化或持续性因地点而异。

前人提出一种度量降水持续性的方法：通过lag-1自相关性来衡量降水的持续性 (Roehrig et al., 2013),。

---
### 个人理解

**lag-1**自相关性是指：**当前一天的降水与前一天的降水之间的相关性**。如果降水持续几天保持在类似的水平（即降水是连续的），那么自相关值就会很高，表示降水的“持续性”很强。如果降水变化剧烈，波动较大（variance大），或者出现间断（即降水不连续），那么自相关值就会较低，表示降水的“持续性”较弱。

这里表现得数学公式，假如存在一条时间序列：

$$
X:x_1,x_2,x_3,\ldots,x_n\text{ ,}
$$

设$$X_{s,t}$$为$$s$$时刻开始，$$t$$时刻结束的序列:$$x_s,x_{s+1}\ldots,x_{t-1},x_t$$ ; $$\mu_{s,t}\text{为序列}X_{s,t}\text{的均值,}\sigma_{s,t}\text{ 为序列}X_{s,t}\text{的标准差。}$$

那么一阶自相关系数为：

$$
R(1)=\frac{E(X_{2,n}-\mu_{2,n})(X_{1,n-1}-\mu_{1,n-1})}{\sigma_{2,n}\sigma_{1,n-1}}
$$

同理$$k$$阶自相关系数为：

$$
R(k)=\frac{E(X_{k+1,n}-\mu_{k+1,n})(X_{1,n-k}-\mu_{1,n-k})}{\sigma_{k+1,n}\sigma_{1,n-k}}
$$

在python里面实现为：

```python
def autocorrelation(x,lags):# 计算lags阶以内的自相关系数，返回lags个值，分别计算序列均值，标准差
      n = len(x)
      x = numpy.array(x)
      result = [numpy.correlate(x[i:]-x[i:].mean(),x[:n-i]-x[:n-i].mean())[0]\
          /(x[i:].std()*x[:n-i].std()*(n-i)) \
          for i in range(1,lags+1)]
      return result

```

----

Roehrig et al. (2013)将这种方法在CMIP5模式中进行应用，并于GPCP进行对比，发现部分CMIP5模式均高估了撒哈拉地区的自相关lag-1；其引起模式高估的原因是什么呢？

后续研究从土壤水汽反馈(Gudmundsson, et al., 2019)，低分辨率GCM对于深对流及其组织的模拟偏差，更大尺度系统的耦合来解释这种高估的来源(Fiedler et al., 2020; Palmer & Stevens, 2019)。

低分辨率的GCMs存在很多小问题，所以对于降水的许多特征-日循环、局地和空间的传播，都难以准确再现。而像MCSs和相关的过程又很重要，MCSs提供了超过50%的热带降水(Feng et al., 2021)，在更好的理解动力学方面也更有优势(Judt and Rios‐Berrios, 2021)。

所以，本文想要使用千米尺度分辨率的模式来评估热带降水变率的持续性，思路如下

- 1、 先评估lag-1的方法在观测数据和站点数据的适用性、稳定性
- 2、 接着评估高分辨率模式能否产生与观测值相当的lag-1自相关数值，也就是说你的模式模拟的降水好不好
- 3、 最后，从对流耦合赤道波动的角度解释，引起lag-1自相关模态的可能原因。

为了与模式数据进行对比，统一了分辨率为1°x1°

## 主要方法

### 自相关诊断方法

- 计算了每个网格单元的日累积降水时间序列$$X(t)$$的lag‐τ自相关$$r_s$$。
- 使用Spearman coefficient，将两个变量的之间的关系可以通过单调函数进行描述，而不是线性函数

![](https://files.mdnice.com/user/57394/a7795859-e6d8-4136-9d07-ca1485267990.png)

### 滤波

使用来自于Wheeler and Kiladis (1999)的滤波方法来分析5种对流耦合赤道波动，MJO和TD-type waves，按照频率高低依次为：

- MJO
- ER
- MRG
- kelvin
- TD
- EIG  (n = 0
- WIG  (n = 1

## 结论

![](https://files.mdnice.com/user/57394/49b5a14c-3ff8-4c3d-afcc-7edf3576486a.jpg)

- 在绝大多数热带地区，特别是在海洋上，自相关为正。在JAS期间，有两个独特的异常区域，撒哈拉和赤道非洲以及与中美洲接壤的南美洲最北端，具有相当低(略微为负)的自相关值。在DJF期间，自相关性同样较低的区域位于赤道以南的非洲和南美洲。

![](https://files.mdnice.com/user/57394/80eaa0f5-3ede-4920-a839-28e9d869cf75.png)

通过一些敏感性实验(不同分辨率、不同参数化)来证明：
- 陆面-大气相互作用不是自相关变化的驱动因素

对于我的研究来说，我还是更关注波动在里面的贡献

![对流耦合赤道波( CCEWs )引起的降水方差分数计算为7 - 9月( JAS )降水异常和滤波后降水异常之间的皮尔逊相关的平方。在第一行计算为Sahel域( 10 ° E 35 ° W , 5 ° N 15 ° N)，在第二行计算为热带海洋CCEW域( 5 ° N 15 ° N )。左边的列是观测，中间的列是没有深对流参数化的模拟，右边的列是有活跃深对流参数化的模拟。这些数字给出了高频CCEWs的总方差分数与低频CCEWs的总方差分数之比。黑色误差棒表示年总方差的年际变率](https://files.mdnice.com/user/57394/8da6b08a-0dce-41ac-a73c-714a3d0da956.png)

- 这里我理解计算了： 各个波动信号的降水方差分数/背景场的降水方差分数

The observation variance fractions in Figure 4 show alarge contribution ofHF‐CCEWs, especially TD waves, to the total variance over the Sahel, whereas over the ocean LF‐CCEWs dominate. HF‐CCEWs affect the power spectrum byadding power tothe high frequency end, corresponding tolow autocorrelation values; LF‐CCEWs have the opposite effect.

上图发现：**在观测数据中，高频对流耦合波的特别是TD波，对于撒哈拉地区总方差的贡献很大，而在海洋上低频Kelvin波贡献占主导地位。**

---

在撒哈拉地区的很好明白TD的bar最长贡献最大，但是在海洋上感觉TD也很大不是吗？

而且我觉得这里他选择的热带海洋CCEW区域有点奇怪，因为5°-15°N本身与ITCZ的位置接近，同时在在这个区域的CCEWs的变率本身就是TD和Kelvin
占比大一点，所以对于这个贡献的结果不是很意外。

前面介绍：降水波动越大，自相关数值越低，持续性越低，所以说我理解为如果是高频波动引起的信号，其应该计算得到的自相关系数也应该越低；低频波动引起的降水变率则相反。

## 总结

anyway，GRL毕竟还是GRL，他这么讲应该有他自己的道理；简单总结一下，本文通过使用千米尺度的模式，基于lag-1的方法评估了热带降水变率，并从CCEWs的角度进行了分析低lag-1自相关数值的可能原因，回答了主要几个问题：

- 热带地区日降水量的lag‐1自相关pattern在不同的观测数据集上是稳健的
- lag‐1 的自相关反映了高频和低频对流耦合赤道波动的相对方差
- km尺度的模式捕捉到了观测到的自相关，但参数化的深对流模式高估了观测到的自相关

> https://stackoverflow.com/questions/643699/how-can-i-use-numpy-correlate-to-do-autocorrelation
>
> https://nanshu.wang/post/2015-03-15/
>
> Spät, D., Biasutti, M., Schuhbauer, D., Voigt, A., 2024. Autocorrelation—A Simple Diagnostic for Tropical Precipitation Variability in Global Kilometer‐Scale Climate Models. Geophysical Research Letters 51, e2024GL108856. https://doi.org/10.1029/2024GL108856
{% endraw %}
