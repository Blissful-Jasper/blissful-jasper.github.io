---
layout: post
title: "误差增长"
date: 2026-06-17
categories: [学习笔记]
tags: ["统计方法"]
excerpt: "大气、海洋预报的预报分解为 数值模式(复杂的偏微分方程组) + 初始条件(资料同化：卡尔曼滤波或3D/4D变分) = 预报结果 初始误差和模式误差导致的预报结果不确定性的研究 No forecast was complete without an estimate of the prediction…"
---
{% raw %}
## 最优误差增长

## 可预报性概念

### 研究背景 | 意义

大气、海洋预报的预报分解为

**数值模式**(复杂的偏微分方程组) + **初始条件**(资料同化：卡尔曼滤波或3D/4D变分) => 预报结果

### 可预报性研究 （Thompson, 1957; Lorenz, 1975; Palmer, 1995; Kalnay, 2002）

- 初始误差和模式误差导致的预报结果不确定性的研究

**No forecast was complete without an estimate of the prediction error** !!! 
（Thompson,1957; Tennekes,1991）

## 预报误差来源

- 模式误差 | 模式发展
- 初始条件误差 | 资料同化
- 系统的非线性和随机过程 | 可预报性

其中，模式的误差可以通过模式的完善和发展

![The evolution of climate modelling from 1970s
to present.](https://files.mdnice.com/user/57394/19b5586e-d25a-449f-a6d2-b6dac00a3409.png)

![The resolution of global climate models used for
IPCC through time between 1990-2007](https://files.mdnice.com/user/57394/a53dbdb5-446f-437f-be61-9c2a34dfa844.png)

初始条件的误差可以通过资料同化来改善

![](https://files.mdnice.com/user/57394/02affe16-ba3d-4015-bdcd-71cbdf98cea6.png)

![数值天气预报中的资料同化](https://files.mdnice.com/user/57394/59f36572-c1da-40be-b514-9b9cfb9021f6.png)

系统非线性和随机过程可以从`Lorenz Model` 来了解

![Lorenz model](https://files.mdnice.com/user/57394/d64c3346-4028-481a-a4f5-ec34afd644d0.png)

## 可预报性的研究内容

可预报性：**The limits of Weather and Climate prediction**

**简单定义**：

- 指预报对象能被预报的程度

可预报性的研究分为两个部分：

## 1、 假设完美模式，初始误差的增长 ==> 潜在可预报性

- 代表一种不考虑模式误差影响的最大可预报水平（可预报上限）
- 认识预报对象的潜在可预报性是对其进行预报的基础和前

## 表征方法

### 信噪比方法

令$$y$$代表表模式任意变量异常状态，假设$$y$$可分解两个分量之和，即缓慢变化的潜在可预报信号分量$$\mu$$和快速变化的潜在不可预报噪声分量$$\varepsilon$$之和

$$
y=\mu+\varepsilon
$$

其中，$$\mu$$和$$\varepsilon$$不相关，但$$\varepsilon$$的方差可以依赖于$$\mu$$。最终，信噪比，即可预报信号方差$$\sigma_{\mu}^{2}$$与不可预报噪声方差$$\sigma_{\varepsilon}^{2}$$之比，可以来表征模式系统的潜在可预报性

### 集合预报框架下的信噪比

在此背景下，假设

- 每次预报任一集合成员的异常状态由潜在可预报信号分量与不可预报噪声分量组成；
- 每个集合成员共有同一个潜在可预报分量；
- 各成员不可预报分量相互独立、但满足同一分布；
- 可预报分量与不可预报分量不相关，但不可预报分量的方差可以依赖于可预报分量

令$$y_{ij}$$代表第$$i$$次预报、第$$j$$个集合成员的异常状态，假设

$$
y_{ij}=\mu_i+\varepsilon_{ij}
$$

其中,$$\mu_i$$代表第$$i$$次预报每个集合成员共有的潜在可预报信号分量, $$\varepsilon_{ij}$$代表第$$i$$次预报、第$$j$$个集合成员中的潜在不可预报噪声分量；对于某个$$i$$、不同的$$j$$，各$$\varepsilon_{ij}$$相互独立，满足均值为零, 方差为$$\sigma_{\varepsilon_i}^2$$的同一分布；$$\mu_i$$与$$\varepsilon_{ij}$$不相关

得到信噪比理论表达式：

$$
SNR=\frac{\sigma_\mu^2}{\sigma_\varepsilon^2}=\frac{\langle\mu_i^2\rangle}{\langle\sigma_{\varepsilon_i}^2\rangle}
$$

![信噪比相关量](https://files.mdnice.com/user/57394/5339208f-2fcb-4731-a0c5-62016ef0f5f5.png)

常用信噪比相关量

![](https://files.mdnice.com/user/57394/97b37df5-fb22-4010-9520-b5208f2446ed.png)

### 潜在预报技巧方法

**基本思想**

- 计算模式潜在预报技巧，用以表征潜在可预报性

模式潜在预报技巧： 把模式预报集合的任意一个成员（模式预报概率分布的任意一个实现）当作预报对象，模式对它的确定性及概率性预报技巧。

优点： **可以与实际预报技巧数值进行直接比较**

**具体估计方法**

- 假设预报集合有$$m$$个成员，每个成员记为$$f_i ,i= 1,⋯,𝑚$$；把某个成员$$f_i$$当作预报对象，剩余的$$m−1$$个成员作为对其的预
报（对于确定性预报，用它们的平均；对于概率预报，用它们估计事件的预报概率），可以计算得到一个潜在技巧估计$$ps_i$$；把每个成员都依次作为预报，总共可以计算得到$$m$$个潜在技巧估计值。
- 进一步假设所有成员是模式预报概率分布的随机样本、上述$$m$$个潜在技巧估计值之间的差别仅反映有限样本效应，使用这$$𝑚$$个估计值的平均值作为最终的、更为稳健的潜在预报技巧（潜在可预报性）估计.

![](https://files.mdnice.com/user/57394/233473ec-f979-4eff-b6cb-50661884c309.png)

### 信息论方法

![](https://files.mdnice.com/user/57394/bb09ebb3-4113-4f80-a91e-827f59e22520.png)

- 信息论是一门运用概率论与数理统计研究通信系统、数据传输、密码学、数据压缩等问题的应用数学学科。在根本层面上，信息论是关于信息和不确定性的数学理论。

信息论的创始人：

![Claude Elwood Shannon](https://files.mdnice.com/user/57394/c3792c07-4d9a-44b1-9231-ff81511293e3.jpg)

克劳德·艾尔伍德·香农 |
（Claude Elwood Shannon） |
1916年4月30日－2001年2月24日 |
美国数学家、电子工程师和密码学家

以下几个基本量比较抽象，简单了解一下吧

### 熵（entropy)

- 随机变量（绝对）不确定性的度量，也是平均意义上描述随机变量所需的信息量的度量

$$
H(x)=-\int p(x)\mathrm{ln}p(x)dx
$$

### 相对熵 (relative entropy)

- 又称为Kullback-Leibler 距离；两个概率分布之间距离的度量；相对熵$$D(p\|q)$$度量当真实概率分布为$$p$$而假定分布为$$q$$时的信息无效程度

$$
D(p\|q)=\int p(x)\mathrm{ln}\left[\frac{p(x)}{q(x)}\right]dx
$$

单次预报的可预报性度量 - 相对熵

$$
RE=\int p(v|i)\ln\left[\frac{p(v|i)}{p(v)}\right]dv
$$

- 相对熵严格度量了预报概率分布与气候概率分布的差异（距离）
- 相对熵度量了使用气候概率分布而不用预报概率分布的信息无效

正态预报和气候概率分布条件下信息论可预报性度量的表达式

$$
\begin{aligned}&RE=\frac{1}{2}\left[\ln\left(\frac{\sigma_{\nu}^{2}}{\sigma_{\nu|i}^{2}}\right)+\frac{\sigma_{\nu|i}^{2}}{\sigma_{\nu}^{2}}+\frac{(\mu_{\nu|i}-\mu_{\nu})^{2}}{\sigma_{\nu}^{2}}-1\right]\\&PI=\frac{1}{2}\ln\left(\frac{\sigma_{\nu}^{2}}{\sigma_{\nu|i}^{2}}\right)\\&MI=\langle RE\rangle=\langle PI\rangle=\frac{1}{2}\left(\ln\sigma_{\nu}^{2}-\langle\ln\sigma_{\nu|i}^{2}\rangle\right)\end{aligned}
$$

其中，$$\mu_{\nu\vert i}$$为预报分布的平均(集合平均),$$\mu_\mathrm{\nu}$$为气候分布的平均(气候平均) $$\sigma_{\nu\vert i}^2$$为预报分布的方差(集合离散度),$$\sigma_\nu^2$$为气候分布的方差(气候方差)

**相对熵的两个分量**

![](https://files.mdnice.com/user/57394/89172e2d-4cb0-4bc8-aa91-f4498c6d5a7e.png)

### 互信息 (mutual information)

-  一个随机变量包含另一个随机变量信息量的度量；给定一随机变量的信息，另一随机变量不确定性的减少程度

$$
MI(x,y)=\iint p(x,y)\ln\left[\frac{p(x,y)}{p(x)p(y)}\right]dxdy
$$

## 2、 既考虑模式误差，又考虑初始误差 ==> 实际预报技巧

- 反映了模式再现观测的实际能力，受到模式初始误差和模式的双重影响

可预报性的研究注意关注以下几个方面：

- 预报误差的增长
- 可预报性的度量
- 最可预报成分 (最优可预报性分析、PrCA、MEOF)

其中，关于海洋、气象预报在业务运行中最关心的两个问题

- 预报误差
- 预报时效

![示意图](https://files.mdnice.com/user/57394/d820b7b6-ea05-48f9-bd1d-d5c0f801fcda.png)

很有意义的一点，回归方程也是可以用来进行预报的

- 对于平时做的动力机制分析研究，可以偶尔问问自己，基于这些课题，你所研究的对象能不能进行预报？

根据预报的时效，可以分为
- 短临预报 | 0~6 hours
- 短期预报 | up to 3 days
- 中期预报 | up to 10 days
- 季节预报 | up to 3 months

随着预报时效的增加，其确定性逐渐减小

虽然，感觉上我们现在对大气状况了解得越准确，我们的预测就越好，但是实际预报并不一定是这样

- 大气的可预测障碍约为 14 天。

## 可预报性研究方法

### 1、误差诊断

可以从线性误差增长理论来度量预报误差和预报时效，具体分为线性奇异向量方法和Lyapunov指数

![](https://files.mdnice.com/user/57394/7a09311f-e008-4bff-a615-9eefd378cb97.png)

#### 奇异值向量 Singular Vector

$$
\begin{gathered}
X_\tau = \Psi(X_0) \\
\lambda=\frac{\|\Psi(X_{0}+\Delta X)-\Psi(X_{0})\|}{\|\Delta x\|} \\
\delta\Psi(\tau)=\Psi(X_0+\Delta X)-\Psi(X_0) \\
\end{gathered}
$$

令

$$
\begin{aligned}&\Delta x=\delta\Psi(X_0)\quad A=\frac{\partial\Psi}{\partial X}\\&\lambda=\frac{\|\delta\Psi(\tau)\|}{\|\delta\Psi(X_0)\|}\end{aligned}
$$

为了求解$$\lambda$$,即使得$$\Delta x = \delta\Psi(X_0)\to\lambda max$$

得到的解： $$AA^*$$的特征向量可以得到最大的$$\lambda$$，而$$AA^*$$的特征向量就是A的奇异向量

![](https://files.mdnice.com/user/57394/4997c584-bbcb-44b5-90b8-1922844fd1c2.png)

参考：https://link.springer.com/article/10.1007/s00382-009-0595-7

### 研究示例

![The average BV rate as a function of the ENSO phase, indicating the error growth rate during La Niña, neutral, and El Niño events.](https://files.mdnice.com/user/57394/0a1dfbcb-549f-48a2-8b86-5586161ac032.png)

研究结果表明：ENSO 峰值阶段(厄尔尼诺和拉尼娜)误差增长率较小，中性阶段误差增长率较大。

### Breeding vector

还有一个方法为breeding vector | 繁殖向量。这里不作介绍了

$$
\begin{aligned}
&X_{t+1}=\psi\left(X_{t}\right) \\
&\lambda=\frac{\parallel\psi\left(X_{t}+\Delta X\right)-\psi\left(X_{t}\right)\parallel}{\parallel\Delta X\parallel}
\end{aligned}
$$

![](https://files.mdnice.com/user/57394/39243ef0-d330-40d1-ae18-2608108884a4.png)

![Scatterplots of l of twoadjacent breedingcycles for all of the perturbations during theentire period from1881 to 2000.](https://files.mdnice.com/user/57394/c442ef64-2562-4697-ac14-5f56b89cc5dc.png)

- 初始扰动在第一次重新调整时增长得非常快（图2a）这是由于非线性不稳定增长率造成的； 但经过四个重新调整后增长率变化很小，表明非线性不稳定性增长的持续时间逐渐饱和。

感兴趣的可以阅读以下文献：
- https://journals.ametsoc.org/view/journals/clim/24/1/2010jcli3491.1.xml

### 最优非线性增长(CNOP - Conditional Nonlinear Optimal Growth)

$$
\boxed{\begin{aligned}&X_{t+1}=\psi\left(X_t\right)\\&\lambda=\frac{\left\|\psi\left(X_t+\Delta X\right)-\psi\left(X_t\right)\right\|}{\left\|\Delta X\right\|}\end{aligned}}
$$

$$
\boxed{\lambda=\frac{\left\|\psi\left(X_t+\Delta X\right)-\psi\left(X_t\right)\right\|}{\left\|\Delta X\right\|}=>\max}
$$

参考文献： Mu, M., Duan, W. S., and Wang, B.: Conditional nonlinear optimal perturbation and its applications, Nonlin. Processes Geophys., 10, 493–501, https://doi.org/10.5194/npg-10-493-2003, 2003. 

**局部Lyapunov指数在观测资料中的具体应用**

利用观测资料，找到两个相似的天气过程(条件)，看作模式两个积分的初始时刻；从这两个时刻的演变看作是两个初始条件稍有不同的模式积分，他们的差看作是扰动的增长；**随着时间的演化而成指数率的增加**。增长达到饱和的时段可以被用来衡量可预报性的时效。

参考文献：Ding, R., and J. Li, 2007. Phys. Lett. A, 364, 396–400. http://lijianping.cn/thesis/files/2007-PLA-Ding%20et%20al-1-Nonlinear%20finite-time%20Lyapunov%20exponent%20and%20predictability.pdf

## 目标观测

- 又称为适应性观测，是指为了最大限度地提高未来某一时刻（验证时刻）某一地区（验证区域）的预报技巧，通过某些方法在此之前的某一时刻（目标观测时刻）某一区域（敏感区）增加观测。

![](https://files.mdnice.com/user/57394/1ad1d612-09db-45d0-a417-7107cc4fa541.png)

**目标观测的关键是敏感区域的确定**

![](https://files.mdnice.com/user/57394/feaf4713-a5ae-4511-a30a-a2b858aaa8db.png)

### 目标观测 - 条件非线性最优扰动

- 完美模式

$$
\begin{cases}\frac{\partial\boldsymbol{U}}{\partial t}=F(\boldsymbol{U}(\boldsymbol{x},t)),\\\boldsymbol{U}\mid_{t=0}=\boldsymbol{U}_0,\end{cases}
$$

- 预报模式

$$
\begin{cases}\frac{\partial(\boldsymbol{U}+\boldsymbol{u})}{\partial t}=F(\boldsymbol{U}+\boldsymbol{u})\\\boldsymbol{U}+\boldsymbol{u}\mid_{t=0}=\boldsymbol{U}_0+\boldsymbol{u}_0.\end{cases}
$$

非线性优化问题：在预报时刻能导致最大非线性发展的一类扰动

$$
J(u_{0\delta})=\max_{\|u_0\|\leq\delta}\parallel M_T(U_0+u_0)-M_T(U_0)\parallel
$$

## 目标观测方法

第一类：通过考察动力系统在不同位置的不稳定性判断误差的最快增长，从而选择最优观测位置

- 奇异向量
- 繁殖向量
- 条件非线性最优扰动
- 非线性强迫奇异向量

结果更具有普适性、但是计算资源要求高，给出最优观测区域而非具体观测区域位置

第二类： 利用同化方法(最小方差估计、贝叶斯理论)，考察同化不同的潜在观测对于减小当前状态不确定性的贡献来选择最优观测位置

- EnKF
- ETKF
- 逐步顺序同化
给出最优观测点位置、定量化计算每个最优观测对于预报的影响；但结果依赖于模式和同化系统

但是，但是，以上两类方法都需要模式来验证，也就是说取决于你模式本身能否较好的模拟对象的性能

> https://ccin.ca/ccw/modelling/timeline
>
> https://indico.cern.ch/event/289770/contributions/664473/attachments/541326/746202/DA_CERN_Perianez.pdf
>
> https://en.wikipedia.org/wiki/Lorenz_system
{% endraw %}
