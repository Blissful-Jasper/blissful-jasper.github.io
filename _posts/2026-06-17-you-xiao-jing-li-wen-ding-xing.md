---
layout: post
title: "有效静力稳定性"
date: 2026-06-17
categories: [学习笔记]
tags: ["Rossby波", "对流", "全球变暖", "浅水方程"]
excerpt: "本篇笔记内容记录和学习最近了解的一些概念，以及其在热带波动中的相关可能应用。 、有效静力稳定度 、湿波和干波中的垂直模态、等效深度 、一些方面理解的代码 对于有效稳定度和波动中等效深度的概念，分别来自O’Gorman, P. A., （2011）和 Kiladis, G. N. （2009）的经典波…"
---
{% raw %}
## 写在前面

本篇笔记内容记录和学习最近了解的一些概念，以及其在热带波动中的相关可能应用。

- 1、有效静力稳定度
- 2、湿波和干波中的垂直模态、等效深度
- 3、一些方面理解的代码

对于有效稳定度和波动中等效深度的概念，分别来自O’Gorman, P. A., （2011）和 Kiladis, G. N. （2009）的经典波动综述文章。原本我只了解到基本垂直模态分解的方法，但是他们是如何重要以及实现的是什么东西是不清楚的。现在更了解一点：

本质上，还是因为三维浅水方程过于复杂，直接解可能很困难，所以，垂直模态分解可以实现：
- 将波动场在垂直方向上展开为一组正交函数（模态），
这样每个模态都有自己的一组浅水方程（shallow-water equations）
- 也就是说，每个垂直模态相当于一个“等效浅水系统”，它的波动行为只在水平上发生（x–y 平面）。

**原始三维波动 = 各种浅水波的叠加，每个波有不同的垂直结构和等效深度。**

- 第一模态（最大 λ，对应最大 hₑ）→ 对应Kelvin、Rossby、IG waves的主要结构

- 高阶模态（较小 hₑ）→ 垂直尺度更细、频率更高的波

因此，浅水方程的解（Kelvin, Rossby, IG waves）其实是大气中不同垂直模态的水平解。

## Effective static stability

### 湿绝热
大气近似处于对流-绝热平衡 / 准平衡（convective quasi-equilibrium）下，
当一团潮湿的空气上升时，它会在膨胀过程中冷却，并对大气其他部分产生热效应。如果仅此而已，这团空气的温度将以每公里9.8K的速度下降。但是，一旦空气团中的水蒸气达到饱和，部分水蒸气就会凝结并释放潜热，从而抵消一部分冷却（当一个典型的空气团从热带地表上升到对流层上部时，由于潜热释放，温度大约会升高45K）。温度较高的空气团在达到饱和时含有更多的水蒸气，因此在上升过程中凝结的水蒸气也更多，温度随高度下降的速度也更慢。也就是说，湿绝热递减率会$$- \partial T/\partial z$$随着温度升高而降低。

- 要讨论热带大气变暖（而非湿绝热线变暖），我们需要论证热带对流层接近湿绝热线，并且在变暖过程中保持这种接近状态。因此，对流层上部的升温幅度将大于对流层下部。如果对流层上部的升温幅度未能达到这一简单论证的预期，则表明热带地区将出现不稳定——上升的气团与其周围环境的密度差异将增大，从而产生更强烈的垂直加速度——这将影响所有涉及深对流的热带现象。

对流组织的剧烈变化会改变限制热带温度的相关湿绝热线。与对流更为均匀的状态相比，聚集状态的对流层平均温度要高出几度，这是因为对流发生区域的近地表相对湿度更高——而这又归因于风力增强和蒸发作用增强。

### 有效静态稳定性定义

$$
\frac{\partial \theta}{\partial z_{eff}} = \frac{\partial \theta}{\partial z} -  \lambda\frac{\partial \theta}{\partial z}|\theta^*
$$

其中，θ 为干位温，z 为高度，$$θ^*$$为饱和等效位温，λ 为下文讨论的不对称参数。

1. **干静力稳定度** $$\frac{d\theta}{dp}$$: 
   - 描述干空气的稳定程度
   - 值越大，大气越稳定，越难发生对流

2. **湿静力稳定度** $$\frac{d\theta_m}{dp}$$:
   - 沿湿绝热线的位温梯度
   - 考虑了水汽凝结释放潜热的影响
   - 通常比干稳定度小（因为潜热释放减弱了稳定性）

3. **有效静力稳定度** $$\frac{d\theta_{eff}}{dp}$$:
   - $$\frac{d\theta_{eff}}{dp} = \frac{d\theta}{dp} - \lambda \frac{d\theta_m}{dp}$$
   - $$\lambda$$ 是非对称参数（通常0.6），描述上升与下沉运动的非对称性
   - 反映了**实际大气中湿对流对稳定度的有效减弱**

### 为什么需要有效稳定度？

在有湿对流的大气中：
- **上升气流**：饱和，沿湿绝热上升，稳定度较弱
- **下沉气流**：通常不饱和，沿干绝热下沉，稳定度较强
- 上升区域面积小但强度大，下沉区域面积大但强度弱
- **有效稳定度**综合考虑了这种非对称性

### 不对称参数 λ

用于衡量垂直运动中上升和下降方向的不对称性。λ=0.5 对应于上升和下降运动之间的统计对称性（如干准地转理论），而 λ=1 对应于无限快速且狭窄的上升气流。不对称参数由垂直压力速度 ω 的统计数据计算得出。

对于涉及湿大气中涡旋的动力学问题，有效静力稳定性取代了干静力稳定性。它可能远小于干静力稳定性（图1），但只要涡旋中存在非降水区域，它就不会降至零（即使**温度递减率为湿绝热递减率**）。

![图 1 NCEP2 再分析 基于区域和时间平均值 (1992-2001) 的有效静态稳定性与干静态稳定性的比值。](https://files.mdnice.com/user/57394/1bb47dc2-9fd6-4bc9-992e-f293f75ff1a0.png)

有效静力稳定性已被应用于更好地理解温带涡旋的强度和长度尺度、温带层结和海陆增温差异、温带气旋的加深速率、哈德莱环流的范围。图2展示了其在模拟各种气候条件下估算涡旋长度尺度的应用示例。在罗斯贝变形半径中，有效静力稳定性代替了干静力稳定性，从而对适用于湿润大气的涡旋长度尺度进行简单估算。

![图 2显示了使用理想化全球气候模式 (GCM) 模拟的各种气候条件下的涡旋长度（实线和圆圈）。图中还显示了基于有效静力稳定性（虚线）和干静力稳定性（点线）的重新标度的罗斯贝半径。](https://files.mdnice.com/user/57394/659635ef-083a-408e-8fde-04df7d573095.png)

![image](https://files.mdnice.com/user/57394/400313d5-a824-4974-8bff-5ea892b07cc1.png)

## 热带波动

### 干波：垂直模态与波长

当忽略水汽的影响，特别是由于冷凝和蒸发而导致的加热和冷却时，导出其水平结构由 SW 方程控制的大气波的解相对简单。考虑具有对数压力垂直坐标 z 的流体静力学基元方程
，关于静止基本状态的线性化：

$$
\frac{\partial u}{\partial t}-f\nu+\frac{\partial\phi}{\partial x}=0,
\\
$$

$$
\frac{\partial\nu}{\partial t}+fu+\frac{\partial\phi}{\partial y}=0,
\\
$$

$$
\frac{\partial u}{\partial x}+\frac{\partial\nu}{\partial y}+\rho_{0}^{-1}\frac{\partial(\rho_{0}w)}{\partial z}=0,
$$

$$
\frac{\partial}{\partial t}\left(\frac{\partial\phi}{\partial z}\right)+wN^2=0,
$$

其中，$$Z=-Hlog(p/p_s)$$
- p是压强
- 下标s表示固定的表面数值
- $$\omega$$是垂直速度
- $$H=RT_m /g$$ 是一层$$T_m$$平均温度的刻度高（标高？）
- R是气体常数
- $$\rho_0(z) = \rho_s expe(-z/H)$$, 
- $$N^2 = (R/H)(dT_0/dz + g/c_p)$$是静态稳定性的测量
- $$dT_0/dz$$是平均的递减率
- $$c_p$$ 是固定气压上干空气比热

为简单起见，我们假设 $$N^2$$ 是恒定的，并且忽略加热和摩擦效应。消除w，

$$
\frac{\partial}{\partial t}L[\phi]-N^2\left(\frac{\partial u}{\partial x}+\frac{\partial\nu}{\partial y}\right)=0,
$$

其中，$$L=(1/\rho_0)(\partial/\partial z)(\rho_0)(\partial/\partial z)$$是一个线性算子。
现在，假设，$$\phi$$ 有一个垂直结构, $$\phi_v$$，因此，是$$L$$的本征函数。得到：

$$
L[\phi_{\nu}]=-\lambda\phi_{\nu},
$$

其中，$$\lambda$$是一个常数。则，可以得到：

$$
\frac{\partial\phi}{\partial t}+\frac{N^2}{\lambda}\left(\frac{\partial u}{\partial x}+\frac{\partial v}{\partial y}\right)=0.
$$

这里可以理解为：
假设：

$$
\phi(x,y,z,t)=\sum_n\phi_n(x,y,t)\phi_{v,n}(z)
$$

并且每个垂直模态满足特征方程：

$$
L[\phi_{v,n}]=-\lambda_n\phi_{v,n}
$$

把重力加速度 𝑔 替换成了“等效重力”：

$$
g^{\prime}=\frac{N^2}{\lambda_n}
$$

所以称为等效深度 (equivalent depth)：

$$
h_e=N^2/(g\lambda)
$$

因此，我们可以构建浅水方程的解，其**水平结构来自 SW 方程的解，其垂直结构来自 $$L$$ 的本征函数**。我们可能期望这些解能够提供有关观测到的 CCEW 的结构和频散特性的见解。

然而，第一个复杂之处是，即使对于干波，也有两种根本不同类型的垂直结构，它们是 $$L$$  的本征函数：

### 1、辐射上边界条件（Lindzen 型）
- 表示波向上传播、能量向上传递的“开边界”结构

$$
\exp(z/2H)\exp(imz)
$$

### 2、刚性盖（rigid-lid）条件
- 表示上方有固定边界的“驻波”结构。

$$
\exp(z/2H)\sin(mz+b),
$$

它们的实部都是振幅随高度增长的正弦函数

- 在对数压力坐标下，密度随高度指数衰减，波动的能量密度保持近似常量，因此振幅要随高度略微增加。

![](https://files.mdnice.com/user/57394/7efe834b-b52c-492a-a16b-bb39431e8bce.png)

其中 m 是垂直波数，b 是相位（常数）。第一个结构 (15a) 用于辐射上边界条件 [Lindzen, 1974, 2003]，而 (15b) 用于上边界处的刚性盖[see Haertel et al., 2008].
这些选择的实部本质上是相同的：**振幅随高度增加的正弦函数**。然而，然而，**当垂直结构与具有虚部的水平结构相乘时，它们不同的虚部会导致不同的波结构**。

例如，假设波解的形式为：

$$
\begin{pmatrix}u_l\\v_l\\\phi_l\end{pmatrix}=\begin{pmatrix}\hat{u}(y)\\\hat{v}(y)\\\hat{\phi}(y)\end{pmatrix}\exp[i(kx-\omega t)],
$$

其纬向结构和垂直结构的实部如下：

$$
\exp(z/2H)\cos(mz+kx),
$$

- 则意味着波峰随高度东移或西移（倾斜结构）。

$$
\exp(z/2H)\sin(mz+b)\cos(kx).
$$

- 则表示驻波或相位不随高度变化

### kelvin 波不同结构的示例

因此，不同的上边界条件会导致：

- 波的能量是否可以向上传播；

- 水平相位是否随高度倾斜；

- 对应到 CCEW（如 Kelvin 波）时，是传播型还是局地型结构。

![](https://files.mdnice.com/user/57394/a15284e3-7671-48d7-9663-39bde910869b.png)

对于后者（图 4b），温度扰动表现出局部最大值和最小值，但对于前者（图 4a），扰动是倾斜的脊和槽。

### Moist wave

有很多方法可以将水汽的影响纳入赤道波的理论处理中。这里我们简单地解决这个问题：**包含凝结加热和冷却是否可以解释观测到的CCEW等效深度与具有类似对流层垂直结构的干波等效深度之间的差异**？

对下面公式的检查提供了这个问题的答案。

$$
\frac{\partial}{\partial t}\left(\frac{\partial\phi}{\partial z}\right)+wN^2=0,
$$

首先，假设该方程中包含非绝热强迫项 Q（请记住 $$\partial \phi / \partial z$$ 与温度扰动成正比）：

$$
\frac{\partial}{\partial t}\left(\frac{\partial\phi}{\partial z}\right)+wN^2=Q.
$$

假设加热扰动与向上运动扰动成正比，即

$$
Q = \alpha \omega N^2
$$

$$\alpha$$是任意常数,就可以得到：

$$
\begin{aligned}\frac{\partial}{\partial t}\left(\frac{\partial\phi}{\partial z}\right)+w(1-\alpha)N^2=0.\end{aligned}
$$

如上所示：**加热有效地降低了大气的稳定性**。

如果 $$\alpha$$ 接近但略小于 1（即，**扰动凝结加热/冷却消除了由于垂直运动引起的大部分但不是全部温度变化**），那么大气的“**有效静态稳定性**”可能会降低到足以使波的等效深度的理论预测与 CCEW 观测到的一致。

解释 CCEW 等效深度的问题简化为确定$$\alpha$$的理论值，这可以通过使用总湿稳定性概念来针对第一斜压模式（即对流层中具有半垂直波长的模式）来完成[Neelin and Held, 1987; Emanuel et al., 1994; Yu et al., 1998; Haertel and Kiladis, 2004]
- 这本质上是由于**对流加热和冷却而导致大范围大气“感觉到”的稳定性降低**。然而，这种湿波的垂直结构与观测到的CCEW的垂直结构之间仍然存在重要差异。

鉴于描述的 CCEW 的复杂垂直结构，许多用于解释这些配置的理论方法都依赖于垂直模式的概念。正如第 2 节中所讨论的，关于基本静止状态线性化的本原方程的解可以分解为垂直模式的叠加，每个垂直模式在代数上等价于与等效深度相关的线性化浅水方程的解（表 1）

$$
m\equiv\frac{2\pi}{L_z}=\left(\frac{N^2}{gh_e}-\frac{1}{4H^2}\right)^{1/2},
$$

mode的垂直波长与相应SW系统的等效深度he之间的关系是：
- 在具有恒定稳定性参数 N 的大气中，垂直模式在 z 方向上呈正弦曲线，并对密度随高度的变化进行修正。

- $$L_Z$$ 是垂直波长
- $$N$$：静力稳定度
- $$h_e$$：等效深度
- $$H$$：密度随高度变化的尺度高度

当 $$h_e$$ 较大时，$$m$$小，所以垂直波长$$L_z$$大
- 模式变化缓慢、穿透深（相当于“第一模态”）
当 $$h_e$$ 较小时，$$m$$大，所以垂直波长$$L_z$$小，垂直变化快

---

然而，在现实分层中，模式只是准正弦曲线，局部垂直波长在大 N 区域（例如平流层）较小，而在低 N 区域（例如对流层）较大。

- 给定对移动热源的强制稳态响应，**加热上方的垂直波长将由与源的水平移动最匹配的等效深度设置，相同水平结构的较慢移动的源产生具有较小垂直波长的共振响应**。该信息还提供了对典型孤立对流风暴的瞬态潜热向外辐射的垂直模式规模的估计（即投射到所有水平波数和频率上的扰动）。

![恒定 N 大气中干波的垂直结构值](https://files.mdnice.com/user/57394/58bfae73-a9b8-4426-93f4-d9bc5a03fbcd.png)

## 有效稳定性的函数

原始文献作者提供了matlab的函数，这里实现了python的复现，详细链接见参考

###  matlab code

```matlab
function dtheta_dp_eff = eff_stat_stab(p, temp, lambda)

% calculates the effective static stability derived in O'Gorman, JAS, 2011, pages 75-90 according to equation 8 
%
% inputs are 1d vertical profiles of pressure and temperature and the asymmetry parameter lambda (default value 0.6):
% p       pressure (Pa)
% temp    temperature (K)
% lambda  asymmetry parameter defined by equation 5 of O'Gorman, JAS, 2011

 error(nargchk(2, 3, nargin))

 if nargin<3
  lambda = 0.6; % default value of lambda (appropriate for midlatitudes)
 end

 if ~isequal(size(temp), size(p)) | min(size(p))~=1
  error('temp and p must be one-dimensional and of same size')
 end

 % constants
 Rd       = 287.04;      % gas constant for dry air [J/kg/K]
 Rv       = 461.5;       % gas constant for water vapor [J/kg/K]
 cpd      = 1005.7;      % specific heat dry air [J/kg/K]
 cpv      = 1870;        % specific heat water vapor [J/kg/K]
 g        = 9.80665;     % gravitational acceleration [m/s^2]
 p0       = 1e5;         % reference pressure [Pa]
 kappa    = Rd/cpd;
 gc_ratio = Rd/Rv;

 % saturation vapor pressure [Pa]
 Tc = temp-273.15;
 es = 611.20*exp(17.67*Tc./(Tc+243.5)); % Bolton 1980 equation 10

 % latent heat of condensation [J/kg]
 L = (2.501-0.00237*Tc)*1e6; % Bolton 1980 equation 2

 % saturation mixing ratio
 rs = gc_ratio*es./(p-es);

 % saturation specific humidity 
 qs = rs./(1+rs);

 % potential temperature
 exponent = kappa.*(1+rs./gc_ratio)./(1+rs.*cpv./cpd);
 theta    = temp.*(p0./p).^exponent;

 % derivative of potential temperature with respect to pressure
 dtheta_dp = gradient(theta, p);
 
 % density
 temp_virtual = temp.*(1.0+rs/gc_ratio)./(1.0+rs);
 rho          = p/Rd./temp_virtual;

 % moist adiabatic lapse rate
 malr = g/cpd*(1+rs)./(1+cpv/cpd.*rs) ...
        .*(1+L.*rs./Rd./temp)...
        ./(1+L.^2.*rs.*(1+rs/gc_ratio)./(Rv.*temp.^2.*(cpd+rs*cpv)));

 % derivative of potential temperature wrt pressure along a moist adiabat
 % (neglects small contribution from vertical variations of exponent)
 dtemp_dp_ma  = malr/g./rho;
 dtheta_dp_ma = dtemp_dp_ma.*theta./temp-exponent.*theta./p;

 % effective static stability following equation 8 of O'Gorman, JAS, 2011
 dtheta_dp_eff = dtheta_dp-lambda.*dtheta_dp_ma;

```

## 参考
- 复现的python代码在：https://github.com/Blissful-Jasper/jianpu_record
- https://pog.mit.edu/eff_stat_stab.html
- https://www.gfdl.noaa.gov/blog_held/20-the-moist-adiabat-and-tropical-warming/
- https://www.weather.gov/source/zhu/ZHU_Training_Page/convective_parameters/skewt/skewtinfo.html

- Kiladis, G. N., M. C. Wheeler, P. T. Haertel, K. H. Straub, and P. E. Roundy, 2009: Convectively coupled equatorial waves. Reviews of Geophysics, 47, RG2003, https://doi.org/10.1029/2008RG000266.
- O’Gorman, P. A., 2011: The Effective Static Stability Experienced by Eddies in a Moist Atmosphere. Journal of the Atmospheric Sciences, 68, 75–90, https://doi.org/10.1175/2010JAS3537.1.
{% endraw %}
