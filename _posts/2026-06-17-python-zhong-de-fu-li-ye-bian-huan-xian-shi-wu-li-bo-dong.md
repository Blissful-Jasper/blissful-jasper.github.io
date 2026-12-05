---
layout: post
title: "Python中的傅里叶变换 ｜ 现实物理波动信号的提取"
date: 2026-06-17
categories: [数据处理与工具]
tags: ["Python", "谱分析"]
excerpt: "记录关于傅里叶变化的一些python函数，这里先不介绍主要的原理了。 定义傅里叶变换有几种略有不同的方法。这意味着，当您查找有关傅里叶变换的定理时，您必须问自己源使用的是哪种约定。所有常见约定都可以总结为以下定义。 其中， 是1或者2 , 是±1， 是 2 或1。 为了使符号简单一点，这里使用 ,得…"
---
{% raw %}
## 写在前面

记录关于傅里叶变化的一些python函数，这里先不介绍主要的原理了。

## 不同约定下的傅里叶定理

定义傅里叶变换有几种略有不同的方法。这意味着，当您查找有关傅里叶变换的定理时，您必须问自己源使用的是哪种约定。所有常见约定都可以总结为以下定义。

$$
{\hat{f}}(\omega)={\frac{1}{\sqrt{m}}}\int_{-\infty}^{\infty}\exp(\sigma q i\omega x)f(x)\,d x
$$

其中，$$m$$是1或者2$$\pi$$,$$\sigma$$是±1，$$q$$ 是 2$$\pi$$或1。

为了使符号简单一点，这里使用$$\tau=2\pi$$,得到可能的傅里叶变化形式：

$$
F_{+11},\;F_{+1\tau},\;F_{+\tau1},\;\ldots,\;F_{-\tau\tau}.
$$

其中，维基百科中经典使用的如下所示：

$$
({\mathcal{F}}_{-\tau1}f)(\omega)=\int_{-\infty}^{\infty}\exp(-2\pi i\omega x)f(x)\,d x
$$

上面展示了如何在普通频率傅里叶变换 （$$q = 2\pi$$） 和角频率傅里叶变换 （$$q = 1$$） 之间进行转换。

### python中的fft函数

这里简单示范的是scipy.fft,

对于1-D离散傅里叶变化（DFT）来说，其定义序列的长度的FFT 为

$$
y[k]=\sum_{n=0}^{N-1}e^{-2\pi j\frac{k n}{N}}\,x[n]\,,
$$

具体的数学逻辑超出了我想了解的内容，但是这与上面的介绍很类似不是吗。我只想根据这个式子强调一点，在python函数中它的定义形式是：

$$
e^{-2\pi j\frac{k n}{N}}
$$

我检查了numpy的fft函数是同样的定义形式：

$$
A_{k}=\sum_{m=0}^{n-1}a_{m}\exp\biggl\{-2\pi i\frac{m k}{n}\biggr\}\qquad k=0,\ldots,n-1.
$$

这一点非常重要，为什么呢？（当然，对于不做波动的人可能不会在意

## 线性波动解

这得回到George N. Kiladis (2009)年关于热带赤道波动的综述中，当然最早可能也有其他的文章，但是这篇综述比较经典是了。

他在文章介绍到，对于纬向传播的波动解的形式为：

$$
\left(\begin{array}{l}{{u_{l}}}\\ {{v_{l}}}\\ {{\phi_{l}}}\end{array}\right)=\left(\begin{array}{l}{{\hat{u}(y)}}\\ {{\hat{v}(y)}}\\ {{\hat{\phi}(y)}}\end{array}\right)\exp[i(k x-\omega t)],
$$

其中，k是纬向波数，$$\omega$$是频率，频率就是周期的倒数$$\omega=1/period$$，这很容易理解。对于纬向波数的理解，我浅薄的说一下个人理解：指的是在纬向上围绕地球一圈的完整波动信号的数量，波数为一就是一个正负信号完整的绕地球一圈，也反应了波动信号的纬向长度，因为波数的导数就是波长：$$k=1/L$$.

我之前在研究MRG波时，画过不同波数的空间分布图，如下所示：

![](https://files.mdnice.com/user/57394/21819f17-eea5-4d22-9201-196ae020a96e.jpg)

可以明显的发现，当波数越大(k越大)，一个完整波动信号的纬向尺度越小

---

虽然我不是学大气出身，但是这种波动解的形式在求解波动相关方程时，非常常见，具体可以见动力气象学引论：第五章大气波动-线性扰动理论或者物理海洋学导论-第九章-9.1线性波动理论里面都有相关假设。

---

好了，不管知不知道都不重要了。我们只关注以上波动解假设本身，对于上述波动解，观察后你只需要记得一点。波解的表达形式为：

$$
exp^{i(k*x-w*t)}
$$

而在python中的fft函数中，可以理解为都是：

$$
exp^{(-)i(k*x-w*t)}
$$

---

在波动解中，如果$$\omega>0$$,其中正的k对应波动沿着x正方向传播，或者说向东传播，如果从频谱上来看的话。

![](https://files.mdnice.com/user/57394/0223612a-2363-49cc-9f42-76dd176f4eca.png)

那么，如果你使用了fft变化，在 FFT 结果中，对于正的频率分量，其对应的“物理波数”应为 

$$
\exp\{-i\,k_{\mathrm{fft}}\,x\}=\exp\{i\,(-k_{\mathrm{fft}})\,x\}\,.
$$

也就是说,傅里叶变化后得到的正波数对应实际物理现实中的是：**负波数**

$$
{\texttt{}}\;k_{\mathrm{physical}}=-k_{\mathrm{fft}}\!\cdot\!\!{\texttt{}}
$$

> https://docs.scipy.org/doc/scipy/reference/generated/scipy.fft.fft.html
>
> https://docs.scipy.org/doc/scipy/tutorial/fft.html
>
> https://www.johndcook.com/blog/fourier-theorems/
>
> https://numpy.org/doc/stable/reference/routines.fft.html#higher-dimensions
>

> Kiladis, G. N., Wheeler, M. C., Haertel, P. T., Straub, K. H., & Roundy, P. E. (2009). Convectively coupled equatorial waves. Reviews of Geophysics, 47(2), RG2003. https://doi.org/10.1029/2008RG000266

>Feng, T., Yang, X.-Q., Zhou, W., Huang, R., Wu, L., & Yang, D. (2016). Synoptic-Scale Waves in Sheared Background Flow over the Western North Pacific. Journal of the Atmospheric Sciences, 73(11), 4583–4603. https://doi.org/10.1175/JAS-D-16-0064.1
{% endraw %}
