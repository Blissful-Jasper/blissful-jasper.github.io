---
layout: post
title: "浅水方程相关假设"
date: 2026-06-17
categories: [学习笔记]
tags: ["浅水方程", "Kelvin波", "Rossby波"]
excerpt: "在地球物理流体动力学中，将科里奥利参数f设置为在空间中线性变化的近似称为β平面近似 在地球这样的旋转球体上，f随纬度的正弦值变化；在所谓的f平面近似中，这种变化被忽略，并在整个计算域中使用适用于特定纬度的f值。这种近似可以形象地理解为在该纬度处与球体表面相切的切平面。 更精确的模型是用线性泰勒级数近…"
---
{% raw %}
## 赤道波动浅水方程

### beta平面近似
在地球物理流体动力学中，将科里奥利参数`f`设置为在空间中线性变化的近似称为`β平面近似`

- 在地球这样的旋转球体上，`f`随纬度的正弦值变化；在所谓的`f`平面近似中，这种变化被忽略，并在整个计算域中使用适用于特定纬度的`f`值。这种近似可以形象地理解为在该纬度处与球体表面相切的切平面。

更精确的模型是用**线性泰勒级数近似（泰勒展开）**表示给定纬度$$\phi_0$$附近的这种变化：

$$
\begin{aligned}f\left(\phi+\partial \phi_{o}\right) & =f\left(\partial \phi_{o}\right)+\left(\frac{d f}{d \phi}\right)_{\phi=\phi_{o}} \partial \phi \\& +\left(\frac{d f^{2}}{d \phi}\right)_{\phi=\phi_{o}} \partial \phi^{2}+\ldots .\end{aligned}
$$

忽略高阶项，保留前两项，得到：

$$
f = f_0+\beta y
$$

在赤道浅水方程中，$$f_0$$可以被忽略

$$\beta$$ 近似的优点：
- 它不对动力学方程贡献非线性项。
- 这种赤道 β 平面近似仅对尺度 L≪R 有效，其中 R 是行星半径。

形式：

$$
f = \beta y
$$

其中，当$$\phi_0$$时，

$$
\beta = （df/dy） = 2\Omega cos\phi R^{-1}
$$

### 线性化方程

目的：
- 1、去掉非线性项，简化方程
- 2、线性系统允许我们假设解形如：exp[i(kx−ωt)]，从而得到频散关系

### 假设流体不可压缩

忽略密度引起的变化
- 在浅水情形下，由于我们只关心水平运动（x,y方向），而垂直方向的变化通过自由面高度 h 表示

以上，可以得到beta平面下，非线性化的浅水方程组：

$$
\begin{aligned}
\frac{Du}{Dt}-\beta yv+g\frac{\partial h}{\partial x} & & = & & 0 \\
\frac{Dv}{Dt}+\beta yu+g\frac{\partial h}{\partial y} & & = & & 0 \\
\frac{\partial h}{\partial t}+\frac{\partial}{\partial x}\left(hu\right)+\frac{\partial}{\partial y}\left(hv\right) & & = & & 0
\end{aligned}
$$

## 线性化浅水方程

通过小扰动的方法，并不关心强非线性过程（如飓风、对流爆发），而只关心小振幅扰动在背景场上传播的行为，认为背景是平稳的常数，这里设置背景场为0.

$$
\begin{aligned}
\begin{array}
{rcl}\frac{\partial u^{\prime}}{\partial t}-\beta yv^{\prime}+\frac{\partial\Phi^{\prime}}{\partial x} & = & 0 \\

\frac{\partial v^{\prime}}{\partial t}+\beta yu^{\prime}+\frac{\partial\Phi^{\prime}}{\partial y} & = & 0
\end{array} \\

\frac{\partial\Phi^{\prime}}{\partial t}+gH\left[\frac{\partial u^{\prime}}{\partial x}+\frac{\partial v^{\prime}}{\partial y}\right] & = & 0

\\
\Phi = gh^{\prime}
\end{aligned}
$$

### 无量纲化

为了方便确定波解，会将方程简化为无量纲的形式，这种变换是通过在无量纲变量中定义特征长度单位[L]和时间单位[T]。

$$
\begin{aligned}
\frac{\partial u}{\partial t}-yv+\frac{\partial\Phi}{\partial x} & & = & & 0 \\
\frac{\partial v}{\partial t}+yu+\frac{\partial\Phi}{\partial y} & & = & & 0 \\
\frac{\partial\Phi}{\partial t}+\frac{\partial u}{\partial x}+\frac{\partial v}{\partial y} & & = & & 0
\end{aligned}
$$

### 特征速度

其中，对于特征速度尺度，对应浅水理论中纯重力波的相速度

$$
c = \sqrt{gh}
$$

- “重力恢复力与流体深度的乘积，决定波动传播的快慢。”

- 是线性系统的自然波速尺度，代表重力波在等效深度层中的传播速度

### 赤道罗斯贝变形半径

在浅水方程中，水平动量平衡涉及：

- 重力恢复项（g $$\frac{\partial h}{\partial y}$$)，趋向把高度扰动“压平”

- 纬向变化的科氏力项（$$\beta yu$$)，表示随纬度变化的科氏力效应

$$
R_e = \sqrt{c/\beta}
$$

如果取

- g=9.81m/s， h=100m , $$\beta=2.3\times10^{-11} m^{-1}s^{-1}$$
 
- c大约等于 $$\sqrt{gh}$$: 31.3m/s

则 $$R_e$$ 约等于$$1167 km$$ 约等于10 个纬度
也就是说：

- 当波动的纬向尺度L比 $$R_e$$ 大时，β 效应起主导作用（Rossby波型）。

- 当波动的尺度L比 $$R_e$$  小时，重力效应主导（重力波型）。

对于赤道Kelvin波、Rossby波、Mixed Rossby–Gravity波等，它们的纬向结构(尺度)都由这个尺度控制。

在赤道波动解析解中，每种波都有纬向分布函数：

$$
\psi_{n}(y) \propto H_{n}\left(\frac{y}{R_{e}}\right) e^{-\frac{y^{2}}{2 R_{e}^{2}}}
$$

其中，$$H_n$$是 Hermite 多项式，因此表明：

- 波的纬向衰减尺度就是$$R_e$$, 即赤道波被限制在赤道Reyinei

### 频散波与非频散波

非频散：
- 对于任何波长，波速一致

![](https://files.mdnice.com/user/57394/866f7a65-54c9-4305-9a3f-6c0c5c9148ee.png)

### 赤道kelvin波和沿岸kelvin波-衰减与传播方向

对于沿岸bi的情况：

$$
\eta(x,y,t)=\eta_0\exp(-\alpha y)\cos(kx-\omega t),
$$

$$
\alpha = f/c_0
$$

要求：**当y趋近于正无穷时，如果要有物理解，则$$\alpha >0$$,从而$$\eta>0$$**

而在北半球，一般f>0,所以如果要求$$\alpha >0$$，则必须$$c_0>0$$。则$$c_0$$就是相速度的符号：

$$
c_0 = +\sqrt{gH}
$$

又根据频散关系：

$$
c_0 = \omega/k
$$

通常我们把频率 ω 取正（代表向前的时间演化频率）,则必须k>0,所以意味着向$$+x$$方向移动。

通常会定义向$$+x$$方向为东传，所以为什么说kelvin波是东传的。
- Kelvin 波是“沿岸壁被束缚”的模式：在靠近边界（如海岸或赤道的某侧）有振幅，而远离那侧振幅迅速减小。
- 这个衰减条件连带确定了相速度的符号，从而确定波是向 $$+x$$ 还是$$-x$$传播

![](https://files.mdnice.com/user/57394/77a3ecde-6e3a-4454-af30-859151d37b93.png)

## 参考

- https://en.wikipedia.org/wiki/Beta_plane
{% endraw %}
