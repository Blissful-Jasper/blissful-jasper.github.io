---
layout: post
title: "Kelvin波 ｜ 从公式开始来推导"
date: 2026-06-17
categories: [学习笔记]
tags: ["Kelvin波", "浅水方程"]
excerpt: "远离边界（例如赤道或海岸线），捕获（trapped）波呈指数快速衰减。 Equatorial and coastal kelin waves Equatorial Rossby waves Mixed Rossby-Gravity waves at the equator Equatorial in…"
---
{% raw %}
## 写在前面

### 赤道trapped wave 

- 远离边界（例如赤道或海岸线），捕获（trapped）波呈指数快速衰减。
### 四种equatorial wave
- Equatorial and coastal kelin waves
- Equatorial Rossby waves
- Mixed Rossby-Gravity waves at the equator
- Equatorial inertia-gravity waves

![](https://files.mdnice.com/user/57394/ad52b7e4-cbde-4df4-a4c3-9d8a69b59be1.png)

### 前提假设
- 科氏力参数在赤道上近似为β平面
- 浅水方程，没有地形

β平面近似下的非线性浅水方程：

$$
\begin{array}{c}
	f\approx \beta y\approx \left( \frac{2\Omega}{a} \right) y\\
	\frac{Du}{Dt}-\beta yv+\frac{\partial \Phi}{\partial x}=0\\
	\frac{Dv}{Dt}+\beta yu+\frac{\partial \Phi}{\partial y}=0\\
	\frac{D\Phi}{Dt}+\Phi \left( \frac{\partial u}{\partial x}+\frac{\partial v}{\partial y} \right) =0\quad \,\,\text{with }\Phi =gh\\
\end{array}
$$

---

- $$u$$和$$v$$为纬向风速。

为了分离一些简单的波型，需要对式上面的公式进行线性化处理。

首先，我们考虑初始静止大气的小扰动，即基本态风

$$
\left(u_{o}, v_{o}, w_{o}\right)=0
$$

将小扰动方法带入上面的方程，得到$$\beta$$平面下的线性浅水方程:
### 线性化浅水方程

在这里，分别对平均纬向流、经向流和位势高度进行扰动。
#### u

$$
\begin{aligned}
\frac{\partial u}{\partial t}+u \frac{\partial u}{\partial x}+v \frac{\partial u}{\partial y}-\beta v y+g \frac{\partial h}{\partial x} & =0 \\
\Leftrightarrow \frac{\partial}{\partial t}\left(\bar{u}+u^{\prime}\right)+\left(\bar{u}+u^{\prime}\right) \frac{\partial}{\partial x}\left(\bar{u}+u^{\prime}\right) & \\
+v^{\prime} \frac{\partial}{\partial y}\left(\bar{u}+u^{\prime}\right)-\beta y v^{\prime}+g \frac{\partial}{\partial x}\left(H+h^{\prime}\right) & =0 \\
\Leftrightarrow \frac{\partial u^{\prime}}{\partial t}+\bar{u} \frac{\partial u^{\prime}}{\partial x}-\beta y v^{\prime}+g \frac{\partial h^{\prime}}{\partial x} & =0 \\
\Leftrightarrow \frac{\partial u^{\prime}}{\partial t}-\beta y v^{\prime}+\frac{\partial \Phi^{\prime}}{\partial x}=0 &
\end{aligned}
$$

---
#### v

$$
\begin{array}{c}{\frac{\partial v}{\partial t}}+u{\frac{\partial v}{\partial x}}+v{\frac{\partial v}{\partial y}}+\beta u y+g{\frac{\partial h}{\partial y}}\quad=\quad0\\\Leftrightarrow\frac{\partial v^{\prime}}{\partial t}+(\bar{u}+u^{\prime})\,\frac{\partial v^{\prime}}{\partial x}+v^{\prime}\frac{\partial v^{\prime}}{\partial y}\\\begin{array}{r c l}{{}}&{{}}&{{+\beta y\left(\bar{u}+u^{\prime}\right)+g\frac{\partial}{\partial y}\left(H+h^{\prime}\right)}}&{{=}}&{{0}}\\ {{}}&{{}}&{{}}&{{}}\\ {{}}&{{}}&{{\Leftrightarrow\frac{\partial v^{\prime}}{\partial t}+\bar{u}\frac{\partial v^{\prime}}{\partial x}+\beta y\bar{u}+\beta y u^{\prime}+g\frac{\partial h^{\prime}}{\partial y}}}&{{=}}&{{0}}\end{array}\\\Leftrightarrow\frac{\partial v^{\prime}}{\partial t}+\beta y u^{\prime}+\frac{\partial\Phi^{\prime}}{\partial y}=0\end{array}
$$

---

#### $$\Phi$$

$$
\begin{array}{r}\frac{\partial}{\partial t}\left(H+h^{\prime}\right)+\frac{\partial}{\partial x}\left[\left(\bar{u}+u^{\prime}\right)\left(H+h^{\prime}\right)\right]\\+\frac{\partial}{\partial y}\left[v^{\prime}\left(H+h^{\prime}\right)\right]=0\\\Leftrightarrow\frac{\partial h^{\prime}}{\partial t}+\bar{u}\frac{\partial h^{\prime}}{\partial x}+H\frac{\partial u^{\prime}}{\partial x}+H\frac{\partial v^{\prime}}{\partial y}=0\\\Leftrightarrow\frac{\partial\Phi^{\prime}}{\partial t}+g H\left[\frac{\partial w^{\prime}}{\partial x}+\frac{\partial v^{\prime}}{\partial y}\right]=0\end{array}
$$

---

最终得到下面的方程组，为了简化方程解的形式，这里还需要将方程转换为无量纲单位的形式。

$$
\begin{array}{r c l}{{\frac{\partial u^{\prime}}{\partial t}-\beta y v^{\prime}+\frac{\partial\Phi^{\prime}}{\partial x}}}&{{=}}&{{0}}\\ {{\frac{\partial v^{\prime}}{\partial t}+\beta y u^{\prime}+\frac{\partial\Phi^{\prime}}{\partial y}}}&{{=}}&{{0}}\\ {{\frac{\partial\Phi^{\prime}}{\partial t}+g H\left[\frac{\partial u^{\prime}}{\partial x}+\frac{\partial v^{\prime}}{\partial y}\right]}}&{{=}}&{{0}}\end{array}
$$

这种变换是通过定义无量纲变量中的长度单位[ L ]和时间单位[ T ]的特征来实现的

$$
\begin{aligned}
	x^*&=\frac{x}{\left[ L \right]},y^*=\frac{y}{\left[ L \right]},u^*=\frac{u}{\sqrt{gH}},v^*=\frac{v}{\sqrt{gH}}\\
	t^*&=\frac{t}{\left[ T \right]},\Phi ^*=\frac{\Phi}{gH},\left[ L \right] =\left[ V \right] \left[ T \right] =\left[ T \right] \sqrt{gH}\\
\end{aligned}
$$

以下是一个转换的例子：

其中，$$\beta\frac{\left[L\right]^{2}}{\sqrt{g H}}=1$$

---

一般地，赤道$$\beta$$平面形式的无量纲线性化浅水方程可写成如下形式:

$$
\begin{array}{l c l}{{\frac{\partial u}{\partial t}-y v+\frac{\partial\Phi}{\partial x}}}&{{=}}&{{0}}\\ {{\frac{\partial v}{\partial t}+y u+\frac{\partial\Phi}{\partial y}}}&{{=}}&{{0}}\\ {{\frac{\partial\Phi}{\partial t}+\frac{\partial u}{\partial x}+\frac{\partial v}{\partial y}}}&{{=}}&{{0}}\end{array}
$$

为了求解以下形式的波解，可以令：

$$
\left. \left[ \begin{array}{c}
	u'\\
	v'\\
	\Phi '\\
\end{array} \right. \right] =\left[ \begin{array}{c}
	\hat{u}\left( y \right)\\
	\hat{v}\left( y \right)\\
	\Phi \left( y \right)\\
\end{array} \right] \exp \left[ i\left( kx-\omega t \right) \right]
$$

其中，
- K：纬向波数；
- ω：频率

上述表达来自傅里叶分量，假设波在空间和时间上具有规律性，因此可以用正弦傅里叶形式表示。

将给定的波解带入公式中：

$$
\begin{aligned}
	-i\omega \hat{u}-y\hat{v}+ik\hat{\Phi} &=0  \quad(1)\\ 
	-i\omega \hat{v}+y\hat{u}+\frac{d\hat{\Phi}}{dy}&=0 \quad(2)\\
	-i\omega \hat{\Phi} +ik\hat{u}+\frac{d\hat{v}}{dy}&=0 \quad(3)\\
\end{aligned}
$$

首先，我们希望消除以上$$\hat{u}$$和$$\hat{\Phi}$$，来得到关于$$\hat{v}$$的方程，

得到以下公式：

$$
\begin{aligned}\partial/\partial y(1)+k\times(2)&\to\omega u_y+\beta v+\beta yv_y+\omega kv+\beta yku&=0\quad(A)\\\omega\times(2)+g\times\partial/\partial y(3)&\to\omega^2v+\beta y\omega u+gHku_y+gHv_{yy}&=0\quad(B)\\\omega\times(1)-gk\times(2)&\to\omega^2u+\beta y\omega v-gk^2Hu-gkHv_y&=0\quad(C)\end{aligned}
$$

继续带入：

$$
\begin{aligned}
\begin{aligned}gHk\times(A)-\omega\times(B)\to\end{aligned} \\
gHk(\beta v+\beta yv_{y}+\omega kv)+gHk^{2}\beta yu-\omega^{3}v-\beta y\omega^{2}u-gH\omega v_{yy}=0 \\
-gH\omega v_{yy}+gHk\beta yv_{y}+(gHk\beta+gH\omega k^{2}-\omega^{3})v+(gHk^{2}\beta y-\beta y\omega^{2})u=0&& \left(D\right) 
\end{aligned}
$$

得到：

$$
\begin{aligned}
&(D)+\beta y\times(C)\to \\
&-gH\omega v_{yy}+gHk\beta yv_{y}+(gHk\beta+gH\omega k^{2}-\omega^{3})v+\beta^{2}y^{2}\omega v-\beta ygHkv_{y}=0 \\
&\div-gH\omega\to \\
&\frac{d^{2}\tilde{v}}{dy^{2}}+\left[\frac{\omega^{2}}{g^{\prime}H}-k^{2}-\frac{k\beta}{\omega}-\frac{\beta^{2}}{g^{\prime}H}y^{2}\right]\tilde{v}=0&  \\
&\text{or}\quad\frac{d^2\tilde{v}}{dy^2}+\frac{\beta^2}{c^2}(Y^2-y^2)\tilde{v}=0
\end{aligned}
$$

其中，

$$
Y^{2}=\frac{g'H}{\beta^{2}}\left[\frac{\omega^{2}}{g'H}-k^{2}-\frac{k\beta}{\omega}\right]
$$

Y表示赤道捕获的纬度，当超过这个区域的波动会呈现指数性的衰减随纬度。

$$
\tilde{v}\propto H_n(y') e^{-y'^2/2}\quad(y'=y/R_{eq})
$$

$$
\frac{\omega^2}{c^2}-k^2-\frac{\beta k}{\omega}=\frac{2n+1}{R_{eq}^2}
$$

其中，$$H_n(\xi)为hermite 算子$$

$$
\begin{aligned}
&\begin{array}{l}H_0=1\\H_1=2\xi\end{array}&  \\
&H_{2}=4\xi^{2}-2 \\
&H_{3}=8\xi^{3}-12\xi \\
&H_{4}=16\xi^{4}-48\xi^{2}+12 \\
&H_{5}=32\xi^{5}-160\xi^{3}+120\xi \\
&\begin{aligned}\frac{dH_n}{d\xi}=2nH_{n-1}\end{aligned}
\end{aligned}
$$

当n为偶数时：0、2、4...,

![](https://files.mdnice.com/user/57394/b13d8075-b4a9-44eb-b0da-495c40e54084.png)

n为奇数时:1,3,5...，

![](https://files.mdnice.com/user/57394/bd6acd53-de48-415b-b319-e88869999677.png)

$$
\begin{aligned}
&\begin{aligned}\frac{d^2v}{dy^2}+\frac{1}{R_{eq}^4}(Y^2-y^2)v=0\end{aligned} \\
&R_{eq}=\sqrt{\frac{c}{\beta}},\quad Y^{2}=\left(\frac{\omega^{2}}{c^{2}}-k^{2}-\frac{\beta k}{\omega}\right)R_{eq}^{4}\quad\left\{=(2n+1)R_{eq}^{2}\right\} \\
&y'=y/R_{eq},\quad Y'=Y/R_{eq}\rightarrow\quad\frac{1}{R_{eq}^{2}}\frac{d^{2}v}{dy'^{2}}+\frac{1}{R_{eq}^{4}}(Y'^{2}-y'^{2})vR_{eq}^{2}=0
\end{aligned}
$$

![](https://files.mdnice.com/user/57394/160c1ed0-22c9-4ed2-b23c-b94788cedbff.png)

dropping primes 

$$\frac{d^2v}{dy^2}+(Y^2-y^2)v=0$$

solution 

$$v= H_{n}e^{- y^{2}/ 2}$$

should lead to non-dimensional dispersion relation 

$$Y^2=2n+1$$

using 

$$\frac {dH_n}{dy}= 2nH_{n- 1}$$ 

and 

$$yH_n= nH_{n- 1}+ \frac {H_{n+ 1}}2$$

---

$$
\begin{aligned}
&\frac{dv}{dy} =\frac{dH_{n}}{dy}e^{-y^{2}/2}-yH_{n}e^{-y^{2}/2}=\left[\frac{dH_{n}}{dy}-yH_{n}\right]e^{-y^{2}/2} \\
&\frac{dv}{dy} =\left[2nH_{n-1}-\left(nH_{n-1}+\frac{H_{n+1}}{2}\right)\right]e^{-y^2/2}=\left[nH_{n-1}-\frac{H_{n+1}}{2}\right]e^{-y^2/2}=\left[yH_n-H_{n+1}\right]e^{-y^2/2} 
\end{aligned}
$$

---

$$
\begin{aligned}
\frac{d^2v}{dy^2}& =\left[H_{n}+y\frac{dH_{n}}{dy}-\frac{dH_{n+1}}{dy}-y\left(yH_{n}-H_{n+1}\right)\right]e^{-y^{2}/2} \\
&=\begin{bmatrix}H_n+2ynH_{n-1}-2(n+1)H_n-y^2H_n+yH_{n+1}\end{bmatrix}e^{-y^2/2} \\
&=\left[H_n+y\left(2nH_{n-1}-yH_n+H_{n+1}\right)-2(n+1)H_n\right]e^{-y^2/2} \\
&=\begin{bmatrix}-H_n-2nH_n+y^2H_n\end{bmatrix}e^{-y^2/2}
\end{aligned}
$$

---

$$
\begin{aligned}\text{so}\quad&\left[y^2-(2n+1)\right]H_ne^{-y^2/2}+(Y^2-y^2)H_ne^{-y^2/2}=0\\\\\\\text{thus}\quad&Y^2=2n+1\end{aligned}
$$

![](https://files.mdnice.com/user/57394/3ab9c255-ec37-4106-91f0-5c381d2984a5.jpg)

## 参考

> https://www.youtube.com/@NickMJHall
{% endraw %}
