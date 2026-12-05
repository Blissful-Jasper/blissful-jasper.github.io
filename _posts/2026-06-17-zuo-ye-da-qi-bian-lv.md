---
layout: post
title: "作业-大气变率"
date: 2026-06-17
categories: [研究记录]
tags: ["统计方法"]
excerpt: "利用样本数据建立因变量(预报量)与一个或者多个自变量(预报因子)之间的统计关系经验方程式(回归方程)，用以描述预报量随自变量的平均变化情况，并据此对于预报量未来状态进行估计。 其中，根据预报因子的数量可以划分为一元回归和多元回归；进一步又可以划分为线性回归与非线性回归 一元线性回归的关键： 确定回归…"
---
{% raw %}
## 回归方程

- 利用样本数据建立因变量(预报量)与一个或者多个自变量(预报因子)之间的统计关系经验方程式(回归方程)，用以描述预报量随自变量的平均变化情况，并据此对于预报量未来状态进行估计。

![图1. 回归分析示意图](https://files.mdnice.com/user/57394/6623fdb1-8c6d-431c-80e7-7899bf1f2aa5.png)

其中，根据预报因子的数量可以划分为一元回归和多元回归；进一步又可以划分为线性回归与非线性回归

## 线性回归

**一元线性回归的关键**：

- 确定回归方程 / 确定回归系数 

一元线性回归方程通常表现形式

 - **预报量的估计量 = 回归系数a + 回归系数b*预报因子**

![图2. 线性回归模型](https://files.mdnice.com/user/57394/b26974c6-d6d6-431b-90bc-ac0e5da2acca.png)

### 如何确定回归系数

主要取决于以下两点：

- 回归系数应该对于y的估计值与y观测值的总的偏差尽可能小

- 使用偏差平方来反映绝对偏差的情况，消除偏差符号的影响

即

$$
\sum_{i=1}^n{\left( y_i-\hat{y}_i \right)}^2\ \text{达到最小值}
$$

$$\hat{y}$$是什么呢，请看下面这张图：

![图3. 回归方程 $$\hat{y} = b_0+bx$$](https://files.mdnice.com/user/57394/d4c48087-24e5-4de2-824c-8ca2b446d560.png)

所以实际上就是计算观测值$$y$$与估计值$$\hat{y}$$之间偏差平方和的最小值,即残差平方和，表现为：

$$
Q\equiv \sum_{i=1}^n{\left( y_i-\hat{y}_i \right)}^2=\sum_{i=1}^n{\left( y_i-b_0-bx_i \right)}^2\rightarrow min
$$

要使得Q最小，根据高数极值原理，其必要条件为：

$$
\left\{ \begin{array}{l}
	\frac{\partial Q}{\partial b_0}=0\\
	\frac{\partial Q}{\partial b}=0\\
\end{array} \right. \longrightarrow \left\{ \begin{array}{l}
	-2\sum_{i=1}^n{\left( y_i-b_0-bx_i \right)}=0\\
	-2\sum_{i=1}^n{\left( y_i-b_0-bx_i \right)}x_i=0\\
\end{array} \right.
$$

也就是说对于他的回归系数分别求偏导，具体的求解过程我会写在黑板上。下面直接给出结果：

$$
b=\frac{s_{xy}}{s_{x}^{2}}
$$

$$
b_0=\bar{y}-b\bar{x}
$$

其中，

$$
\bar{x}=\frac{1}{n}\sum_{i=1}^n{x}_i\quad ;\quad \bar{y}=\frac{1}{n}\sum_{i=1}^n{y}_i
$$

$$
s_{x}^{2}=\frac{1}{n}\sum_{i=1}^n{\left( x_i-\bar{x} \right)}^2;s_{xy}=\frac{1}{n}\sum_{i=1}^n{\left( x_i-\bar{x} \right)}\left( y_i-\bar{y} \right)
$$

这样就得到了回归系数的表达结果，那么，以上以预报因子`x`预报得到的$$\hat {y}$$,仅仅是一个估计值，如何评估其与真值之间的差别呢？

可以根据方差来评估，即：

**预报量的方差 = 回归估计值的方差 + 误差方差**

对于回归方差来说，$$S^2_{\hat{y}}$$ 越大，残差$$S^2_{e}$$越小，回归效果越好；为了便于不同变量回归效果的比较，可以定义无量纲回归效果指数，即解释方差，又称为判决系数

$$
R^2=\frac{s_{\hat{y}}^2}{s_y^2}
$$

$$R^2$$越大，回归效果越好，表示两者之间的关系越密切。

$$
R^2=\frac{s_{\hat{y}}^2}{s_y^2}=\frac{b^2s_x^2}{s_y^2}=\frac{s_{xy}}{s_x^2}\frac{s_{xy}}{s_x^2}\frac{s_x^2}{s_y^2}=r^2
$$

此外，**解释方差相当于相关系数的平方，回归效果取决于相关系数平方的大小。**

## 多元线性回归

多元线性回归是指，对于一个预报量$$y$$，研究多个预报因子(假如有$$p$$个因子)，$$𝑥_1,𝑥_2…,𝑥_𝑝$$与它的线性统计关系，第𝑖次观测的因子值（𝑛个随机变量）为$$𝑥_{𝑖1},𝑥_{𝑖2},⋯,𝑥_{𝑖𝑝}$$,参考一元线性回归的表示式，可以得到以下形式:

$$
\begin{aligned}
	y_1&=\beta _0+\beta _1x_{11}+\beta _2x_{12}+\cdots +\beta _px_{1p}+e_1\\
	y_2&=\beta _0+\beta _1x_{21}+\beta _2x_{22}+\cdots +\beta _px_{2p}+e_2\\
	...\\
	y_p&=\beta _0+\beta _1x_{n1}+\beta _2x_{n2}+\cdots +\beta _px_{np}+e_n\\
\end{aligned}
$$

其中，$$\beta$$为估计参数，$$e$$为残差，残差互相独立，可以将其写为矩阵形式

$$
y=X\beta +e
$$

$$
y=\left[ \begin{array}{c}
	y_1\\
	y_2\\
	\vdots\\
	y_n\\
\end{array} \right] ,\quad \boldsymbol{\beta }=\left[ \begin{array}{c}
	\beta _0\\
	\beta _1\\
	\vdots\\
	\beta _p\\
\end{array} \right] ,\quad \boldsymbol{e}=\left[ \begin{array}{c}
	e_1\\
	e_2\\
	\vdots\\
	e_n\\
\end{array} \right]
$$

$$X$$ 为因子矩阵，阵中多引入一个常数变量$$𝑥_0$$，其数值为1，即

$$
\boldsymbol{X}=\left[ \begin{matrix}
	1&		x_{11}&		x_{12}&		\cdots&		x_p\\
	1&		x_{21}&		x_{22}&		\cdots&		x_{2p}\\
	\vdots&		\vdots&		\vdots&		&		\vdots\\
	1&		x_{n1}&		x_{n2}&		\cdots&		x_{np}\\
\end{matrix} \right]
$$

进行估计，得到估计的多元线性回归方程，$$𝑏_0,𝑏_1,𝑏_2…,𝑏_𝑝$$  是 $$𝛽_0,𝛽_1,𝛽_2…,𝛽_𝑝$$的估计，

$$
\hat{y}=b_0+b_1x_1+b_2x_2+\cdots +b_px_p
$$

也可以表现为矩阵的形式：

$$
\hat{y}=Xb
$$

其中，

$$
\hat{y}=\left[ \begin{array}{c}
	\hat{y}_1\\
	\hat{y}_2\\
	\vdots\\
	\hat{y}_n\\
\end{array} \right] 
，
\boldsymbol{X}=\left[ \begin{matrix}
	1&		x_{11}&		x_{12}&		\cdots&		x_p\\
	1&		x_{21}&		x_{22}&		\cdots&		x_{2p}\\
	\vdots&		\vdots&		\vdots&		&		\vdots\\
	1&		x_{n1}&		x_{n2}&		\cdots&		x_{np}\\
\end{matrix} \right] 

，

b=\left[ \begin{array}{c}
	b_0\\
	b_1\\
	\vdots\\
	b_p\\
\end{array} \right]
$$

- 多元线性回归方程的矩阵形式，𝑋 为因子矩阵，𝑏为回归系数向量

如何确定估计参数呢？
- 和之前一元线性回归类似，使得全部的预报量观测值和回归估计值的差值平方和达到最小

$$
Q=\sum_{i=1}^n{\left( y_i-\hat{y}_i \right)}^2\longrightarrow \text{最小}
$$

$$
y=X\beta +e
,

\hat{y}=Xb

,

\text{残差}e\ =\ y-\hat{y}=y-Xb
$$

最小二乘法的目标是最小化残差平方和，即$$\lVert e^2 \rVert$$,最小化，表示为残差的范数的平方和

所以，优化问题为$$\underset{b}{\min}\lVert y-Xb \rVert ^2$$

可以通过求解正规方程来找到参数$$b$$的最佳估计值,

$$
X^TXb=X^Ty
$$

当然，这么直接得到上面的正规方程有点跨越太大，这里做出展开推导：

- 预报量观测向量与回归估计向量之差的内积即它们的分量的差值平方和

所以，

$$
Q=(y-\hat{y})^{\prime}(y-\hat{y})=(y-Xb)^{\prime}(y-Xb)=y^{\prime}y-b^{\prime}X^{\prime}y-y^{\prime}Xb+b^{\prime}X^{\prime}Xb
$$

Q为非负二次式，最小值存在，由微分极值原理，有：

$$
\frac{\partial Q}{\partial b}=\frac{\partial(y^{\prime}y)}{\partial b}-\frac{\partial(b^{\prime}X^{\prime}y)}{\partial b}-\frac{\partial(y^{\prime}Xb)}{\partial b}+\frac{\partial(b^{\prime}X^{\prime}Xb)}{\partial b}=0
$$

其中，等号右边第一项不是b的函数，偏微分为0
第二、第三项有：

$$
\frac{\partial(\boldsymbol{b}^{\prime}\boldsymbol{X}^{\prime}\boldsymbol{y})}{\partial\boldsymbol{b}}=\boldsymbol{X}^{\prime}\boldsymbol{y}
$$

第四项为：

$$
\frac{\partial\left(b^{\prime}X^{\prime}Xb\right)}{\partial b}=2X^{\prime}Xb,\text{所以}\frac{\partial Q}{\partial b}=2X^{\prime}Xb-2X^{\prime}y=0,\text{即得}
$$

整理可得：

$$
X^TXb=X^Ty
$$

其中$$X'X$$称为标准方程组系数矩阵，展开为：

$$
\left\{ \begin{array}{l}
	nb_0+b_1\sum_{i=1}^n{x_{i1}}+\cdots +b_p\sum_{i=1}^n{x_{ip}}=\sum_{i=1}^n{y_i}\\
	b_0\sum_{i=1}^n{x_{i1}}+b_1\sum_{i=1}^n{x_{ip}^{2}}+\cdots +b_p\sum_{i=1}^n{x_{i1}}x_{ip}=\sum_{i=1}^n{x_{i1}}y_i\\
	............\\
	b_0\sum_{i=1}^n{x_{ip}}+b_1\sum_{i=1}^n{x_{ip}}x_{i1}+\cdots +b_p\sum_{i=1}^n{x_{ip}^{2}}=\sum_{i=1}^n{x_{ip}}y_i\\
\end{array} \right.
$$

向量b(回归系数解)，即为参数β的最小二乘估计:

$$
b= X'X^{-1}X'y
$$

- 解释方差为：

$$
R^2=\frac U{S_{yy}}=1-\frac Q{S_{yy}}
$$

$$R^2$$表示全体预报因子所能解释的预报量方程百分比，取值范围为[0,1]，$$R^2$$越大越好

## 非线性回归

### 定义

- 非线性回归生成一个用于描述连续响应变量与一个或多个预测变量之间的非线性关系的方程，并预测新观测值。

如果两个变量之间的关系不是线性的，则上升速率或下降速率可能会随着一个变量变化而变化，这会导致数据中出现“曲线模式”。

![图4. 非线性关系示意图](https://files.mdnice.com/user/57394/e3ccfd47-ce77-4be3-8c16-a822679dfbe3.png)

### 非线性回归模型一般形式

其中，

$$\boldsymbol{x}_{\boldsymbol{i}}$$ 为含p个因子变量的第i个样品向量，$$\boldsymbol{\gamma \ }$$为非线性回归系数向量，$$e_i$$为误差

$$
y_i
$$

为第i个样品的预报量，$$f(\boldsymbol{x}_{\boldsymbol{i}},\boldsymbol{\gamma })$$ 为$$\boldsymbol{x}_{\boldsymbol{i}}$$的任意非线性函数

使用高斯-牛顿方法来确定非线性回归系数向量，对$$\boldsymbol{x}_{\boldsymbol{i}}$$及$$\boldsymbol{\gamma \ }$$的非线性函数

$$f( \boldsymbol{x}_{\boldsymbol{i}},\boldsymbol{\gamma})$$

在回归系数$$p+1$$维空间中任一点$$\boldsymbol{\gamma }^{( 0 )}$$ 附近邻域做泰勒展开

$$
f\left( x_i,\gamma \right) \cong f\left( x_i,\gamma \right) +\sum_{k=0}^p{\left[ \frac{\partial f\left( x_i,\gamma \right)}{\partial \gamma _k} \right]}_{\gamma -\gamma ^{\left( 0 \right)}}\cdot \left( \gamma -\gamma ^{\left( 0 \right)} \right)
$$

式中，

$$
\gamma ^{\left( 0 \right)}=\left[ \begin{array}{c}
	\gamma _{0}^{\left( 0 \right)}\\
	\gamma _{1}^{\left( 0 \right)}\\
	\vdots\\
	\gamma _{p}^{\left( 0 \right)}\\
\end{array} \right]
$$

为了方便说明，这里令

$$
\left\{ \begin{array}{l}
	f_{i}^{\left( 0 \right)}=f\left( \boldsymbol{x}_i,\boldsymbol{\gamma }^{\left( 0 \right)} \right)\\
	\beta _{k}^{\left( 0 \right)}=\boldsymbol{\gamma }_k-\boldsymbol{\gamma }_{k}^{\left( 0 \right)}\\
	D_{ik}^{\left( 0 \right)}=\left[ \frac{\partial f\left( \boldsymbol{x}_i,\boldsymbol{\gamma } \right)}{\partial \boldsymbol{\gamma }_k} \right] _{\gamma -\boldsymbol{\gamma }^{\left( 0 \right)}}\\
\end{array} \right.
$$

则非线性函数的泰勒展开表示为：

$$
f\left( x_i,\gamma \right) \cong f_{i}^{\left( 0 \right)}+\sum_{k=0}^p{D}_{ik}^{\left( 0 \right)}\beta _{k}^{\left( 0 \right)}
$$

将其带入

$$
y_i=f\left( x_i,y \right) +e_i
$$

得到：

$$
y_i=f_{i}^{\left( 0 \right)}+\sum_{k=0}^p{D}_{ik}^{\left( 0 \right)}\beta _{k}^{\left( 0 \right)}+e_i
$$

若令

$$
y_{i}^{\left( 0 \right)}=y_i-f_{i}^{\left( 0 \right)}
$$

上式变为：

$$
y_{i}^{\left( 0 \right)}=\sum_{k=1}^p{D}_{ik}^{\left( 0 \right)}\beta _{k}^{\left( 0 \right)}+e_i
$$

即一般的非线性回归模型，这是可以把

$$
D_{k}^{\left( 0 \right)}\left( k=0,1,\cdots ,p \right)
$$

看作是P+1 个变量，于是回归系数向量$$\beta _{\left( 0 \right)}$$的估计值容易用计算多元线性回归的方法求解

---

### 简单理解

当然，上面的推导过程看起来有点抽象，我下面换个容易看懂的方式。

如下面的非线性回归模型，表示为

$$
y = f(X,\beta)+\epsilon
$$

其中，$$\beta$$为回归系数，$$\epsilon$$为误差，为了求解上述模型，可以通过求解最小二乘估计量(极大似然估计量)的方法，即将期望函数线性化，然后利用Gauss-Newton迭代法进行求解。

Gauss-Newton法的步骤为：

- 1、选定初始值
  - 1.1 根据经验给出
  - 1.2 用分段法给出初始值
  - 1.3 对于可线性化的非线性模型，通过线性化，然后使用最小平方法求解初始值
- 2、 使用泰勒展开式

那么，针对上面的回归模型，如何进行泰勒展开呢？ 

- 在数学上，对于一个在实数或复数$$𝑎$$邻域上，以实数作为变量或以复数作为变量的函数，并且是无穷可微的函数$$𝑓(𝑥)$$，它的泰勒级数是以下这种形式的幂级数：

$$
\sum_{n=0}^\infty\frac{f^{(n)}(a)}{n!}(x-a)^n
$$

对于$$y = f(x,\beta)+\epsilon$$，在$$\beta = b_0$$处进行泰勒展开，忽略二次想:

$$
y=f\left(X,\beta\right)+\epsilon=f\left(X,b_{0}\right)+\frac{\partial f\left(X,\beta\right)}{\partial\beta^{\mathrm{T}}}(\beta-b_{0})+\epsilon
$$

进行如下假设：

$$
y_0=y-f\left(X,b_0\right)=y-f_0\text{,}\theta_0=\beta-b_0\text{,}D_0=\left[\frac{\partial f(X,\beta)}{\partial\beta^\mathrm{T}}\right]_{\beta=b_0}
$$

那么，得到：

$$
y_0=D_0\theta_0+\epsilon
$$

如果将其看作是矩阵的话，就和上面的推导结果一致了。

##### 求解回归系数

所以$$\theta_0$$的最小二乘估计量为，

$$
\begin{aligned}
\hat{\theta}_{0}& =\left(D_0^\mathrm{T}D_0\right)^{-1}D_0^\mathrm{T}y_0 \\
&=\left(D_0^\mathrm{T}D_0\right)^{-1}D_0^\mathrm{T}\left(y-f_0\right)
\end{aligned}
$$

- 这和之前多元线性回归方程中通过求解正规方程来找到参数$$b$$的最佳估计值的方法类似,

因为$$\theta_0 = \beta - b_0$$,那么用$$b_1 = b_0 +\hat{\theta}_{0}$$ 作为未知参数$$\beta$$的一个修正估计，按照此逻辑不断迭代修正$$\beta$$

即：

$$
\begin{aligned}
b_{k+1}& =b_k+\hat{\theta}_k \\
&=b_k+\left(D_k^\mathrm{T}D_k\right)^{-1}D_k^\mathrm{T}\left(y-f_k\right)
\end{aligned}
$$

当这种修正满足收敛条件时，或者是前后两个估计的改变很小时，即

$$
\frac{\|b_{k+1}-b_k\|}{\|b_k\|}<\delta
$$

迭代结束，其中，$$\delta$$是一个迭代终止的条件，一个很小的数。这也是梯度下降的原理，在深度学习中得到广泛应用，稍后在深度学习中的讲解中会更好的理解。

### 非线性回归系数计算

一般求非线性回归系数可以用迭代法求出，步骤如下：

- 给定回归系数向量，$$\hat{\gamma}^{\left( 0 \right)}$$一个初值
- 根据非线性函数求出:$$f_{i}^{\left( 0 \right)}\left( i=1,2,\cdots ,n \right)$$
- 根据$$D_ik^{\left( 0 \right)}=\left[ \frac{\partial f\left( x_i,\gamma \right)}{\partial \gamma _k} \right] _{\gamma -\gamma ^{\left( 0 \right)}}:D_ik^{\left( 0 \right)}\left( k=0,1,2,\cdots ,p \right)$$
- 根据$$y_{i}^{\left( 0 \right)}=y_i-f_{i}^{\left( 0 \right)}$$ 求出：$$y_{i}^{\left( 0 \right)}$$

- 根据回归方程$$y_{i}^{\left( 0 \right)}=\sum_{k=1}^p{D_{\text{ik}}^{\left( 0 \right)}}\beta _{k}^{\left( 0 \right)}+e_i$$ 计算得到线性回归系数估计。$$\hat{\beta}_{k}^{\left( 0 \right)},\left( k=0,1,2,\cdots ,p \right)$$

- 通过$$\beta _{k}^{\left( 0 \right)}$$ 求出下一次回归系数的估计：$$\hat{\gamma}_{k}^{\left( 1 \right)}=\hat{\gamma}_{k}^{\left( 0 \right)}=\hat{\beta}_{k}^{\left( 0 \right)},\left( k=0,1,\cdots ,p \right)$$

- 计算残差平方和

对于非线性回归残差平方和仍表示为：

$$
Q=\sum_{i=1}^n{\left( y_i-f\left( x_i,\hat{\gamma} \right) \right)}^2
$$

一开始的残差平方和可表示为：

$$Q^{\left( 0 \right)}=\sum_{k=1}^p{\left( y_i-f_{i}^{\left( 0 \right)} \right)}^2$$

类似的，下一步的残差平方和表示为：

$$
Q^{\left( 1 \right)}=\sum_{i=1}^n{\left( y_i-f_i\left( x_i,\boldsymbol{\hat{\gamma}}^{\left( 1 \right)} \right) \right)}^2=\sum_{i=1}^n{\left( y_i-f_{i}^{\left( 1 \right)} \right)}^2
$$

此时，对于$$Q^{\left( 1 \right)}$$进行判断，
如果$$Q^{\left( 1 \right)}-Q^{\left( 0 \right)}$$不够小，回到2继续过程,求出.$$Q^{\left( 2 \right)},...,Q^{\left( 3 \right)}$$进行判断
直到绝对值达到拟合精度，迭代结果后的$$\hat{\gamma}_{k}^{\left( 3 \right)}$$为最后的非线性回归系数，复相关系数表示为：

$$
R^2=\frac{S_{yy}-Q^{\left( s \right)}}{S_{yy}}
$$

- 一些非线性函数，可以变化转化为线性函数，因此，曲线回归问题可以用线性回归进行处理

![图5. 可以转换为线性函数的非线性函数](https://files.mdnice.com/user/57394/527ae34f-f606-4223-a98c-6764d80b9985.png)

## 总结

- 掌握一元线性回归的推导
- 熟悉多元线性回归求解的方法
- 理解非线性回归的意义与一般表现形式
- 通过非线性回归方程的推导建立于深度学习方法的联系

## 神经网分析

- 机器学习处理的是数据，通过学习输入的数据，从而建立模型，以便预测新的数据的输出

按照类型可以进行如下分类

- 监督分类

- 非监督分类

- 强化学习

## 神经元

生物学中，人的大脑是由多个神经元互相连接形成网络而构成的。也就是说，一个神经元从其他神经元接收信号，也向其他神经元发出信号。大脑就是根据这个网络上的信号的流动来处理各种各样的信息的。

如果用数学公式来表示信号的传递，可以通过变量$$x$$来表示输入信号,当有信号输入时，$$x=1$$； 当无输入信号时，$$x=0$$；

如果有多个输入信号，$$x_1$$、$$x_2$$、$$x_3$$，每个信号具有各自的权重$$\omega_1$$、$$\omega_2$$、$$\omega_3$$

那么输入信号之和可以如下表示：

$$
\omega_1X_1+\omega_2X_2+\omega_3X_3
$$

![图6. 神经单元示意图](https://files.mdnice.com/user/57394/0c653cd8-8087-463d-af19-95ab07e0e8f1.png)

可以使用如上所示的简化图，这样很容易就能画出大量的神经元，用箭头方向区分输入和输出。为了与生物学的神经元区分开来，我们把经过这样简化、抽象化的神经元称为**神经单元（unit）**，以下具体介绍神经网络中的主要几个部分：

- 前向传播
- 后向传播 / 梯度下降
- 损失函数
- 激活函数
- 卷积
- 池化

## 前向传播

 什么是神经网络model呢？
 
 
 - 它实际上是一组参数 $$\theta$$ 指定的函数 $$f$$
 
 - 下面是一个关于$$x$$的线性预测函数，包含权重$$\omega$$和偏差$$b$$
 
 
- 存在偏差的原因之前在回归分析中也介绍过，原因在于当使用一个线性函数来将预测因子$$x$$进行线性组合时，观测值与估测值之间是存在一个随机误差的，因此添加一个$$b$$

 以下函数表示多个输入值 $$x$$ 与其权重 $$\omega$$ 和偏置 $$b$$ 之间的线性组合关系，其实可以理解为一个一元线性回归方程

 
![图7. 线性预测函数示意图](https://files.mdnice.com/user/57394/53da5bad-1902-4a28-9eca-02f9d10d7419.png)

 
 现在来回答什么是神经网络？
 
 - 神经网络由带有神经元（即计算单元）的隐藏层组成,单个神经元将**一组输入映射为一个输出数**，或者𝑓:𝑅^𝐾→𝑅

 
![图8. 映射关系](https://files.mdnice.com/user/57394/2ffc4993-05b1-48e0-8317-1fe1968c16a5.png)

 
 - 为了表示其非线性能力，在线性组合$$Z$$上增加了一个非线性激活函数$$\sigma$$,然后最终输入为$$a$$.
 
 ### 一个简单的例子
 
 
 假设现在有两个输入值
 

 $$
输入值为：
x_1=1,
\quad\quad
x_2=-1
 $$

 对应的权重为：
  

  $$
w_{11}=1,
 \quad\quad
 w_{12}=-1,
 \quad\quad
 w_{21}=-1,
 \quad\quad
 w_{22}=1
  $$

 
偏置为：
 

 $$
b_1=1,
\quad\quad
b_2=0
 $$

 
 
 那么$$x_1$$的线性组合为
 

 $$
z_1 = w_{11}*x_1 + w_{21}*x_2 +b_1 = (1*1) + (-1)*(-2) + 1  = 4
 $$

   

   $$
z_2 = w_{12}*x_1 + w_{22}*x_2 +b_2 = 1*(-1) + (-1)*1 + 0  = -2
   $$

 
 再假设对于线性组合$$z$$添加一个非线性函数$$\sigma$$，非线性函数为sigmodif 函数：$$\sigma(z) = 1/(1+ e^{-z})$$
 
 所以最终输出结果为
 

 $$
\sigma(z_1) = 1/(1+ e^{-z_1}) = 0.98,
\quad\quad

\sigma(z_2)  = 1/(1+ e^{-z_2}) = 0.12
 $$

 
 
`sigmoid` 可以通过简单的`python`函数来验证

 ```python
 def sigmoid(x)
     sigma = 1/(1+np.exp(-1*x))
     return sigma
 ```

 
 
 
![图9. 单层神经网络示意图](https://files.mdnice.com/user/57394/115c96d1-c72a-4699-be30-87e45f2642be.png)

 
 
 如果包含多个隐藏层呢？可以通过矩阵的形式来表示以上输入输出。
 
 

 $$
\text{输入向量}[1\quad-1]^T,\text{输出为}[0.62\quad0.83]^T
 $$

 
 
![图10. 多层神经网络矩形表达形式](https://files.mdnice.com/user/57394/fab2c1f0-c7c9-4128-8fbe-4e87189c97a9.png)

 
 
 - 处理多维输入和输出时，矩阵运算非常有用。如以下所示，关于输入值$$x$$和权重$$\omega$$以及偏置$$b$$的线性组合再加上非线性函数$$\sigma$$的表现形式，以及输出结果。
 - 通过矩阵计算更加的高效，这也是计算机在实际运行时的形式
 
 
 
![图11. 完整表现情况](https://files.mdnice.com/user/57394/c92c0a6a-e5e3-43e7-bf65-197308816450.png)

 当然了，上面的表现形式是一层神经网络的矩阵表达形式，如果我们将第一层输出的结果表示为$$a_1$$,然后将第一层的输出结果作为下一层的输入向量。如下所示：
 
 
 **多层NN神经网络，计算第一层的输出**
 
- 输入向量$$x$$，权重矩阵$$W_1$$，偏置向量$$b_1$$，输出向量$$a_1$$ 
- 将$$a_1$$作为下一层的输入向量$$X_1$$

 
![图12. 一层的输出结果示意图](https://files.mdnice.com/user/57394/30143dd2-6c13-46a5-a881-d254d22ad6d5.png)

 
 
 
 按照上面的逻辑，依次迭代，计算所有层的输出
 
 
 
 
![图13. 多层NN神经网络输出结果计算示意图](https://files.mdnice.com/user/57394/cccfb284-25bf-4c71-b158-e4cb31e30345.png)

 
 - 然后将所有层表现为函数的形式，将函数 $$f$$ 将输入 $$x$$ 映射到输出 $$y$$，即 $$𝑦=𝑓(𝑥)$$

 
![图14. 函数表现形式：$$𝑦=𝑓(𝑥)$$](https://files.mdnice.com/user/57394/7eded23c-8231-4731-8e17-984a0c65e6b2.png)

综上所述，机器学习或者说深度学习的一个最主要的目的就是：

- **训练模型以学习一组最佳参数𝜃（根据标准）**
- 神经网络的参数 $$𝜃$$ 包括来自所有层的权重矩阵 $$w$$ 和偏差向量 $$b$$

## 激活函数

- 激活函数可以理解为将输入向量和权重、偏置进行线性组合的基础上，为了表现模型的非线性能力，添加一个非线性函数，将这个非线性函数称为激活函数，一般是在输出层之前。

下面以一个简单的激活函数示例，激活函数为`sigmoid function`，该函数为非线性函数，可以将输入的数组映射到$$[0,1]$$范围内

下面是将线性组合后的三个结果$$z_1$$,$$z_2$$,$$z_3$$添加激活函数之后得到的结果：

![图15. 激活函数](https://files.mdnice.com/user/57394/eae48a0e-efa7-4204-a5b7-8d75f75efc40.png)

其中，sigmoid激活函数的分布形式为：

![图16. sigmoid function分布示意图](https://files.mdnice.com/user/57394/7e2ddfa7-0938-462a-81c4-364811a50ea4.png)

当然， sigmoid在分类任务中一般适用于二分类任务；那么，对于多分类分类任务，我们一般会使用softmax激活函数，其计算方式也非常简单。

- 假设有三个输入$$z_1$$,$$z_2$$,$$z_3$$，添加激活函数后得到三个结果，然后将每个激活单元除以三个激活单元之和，得到每个激活单元的占比，这样就可以得到多分类的一个占比，然后可以自己进行相应的分类。

![图17. softmax layber示意图](https://files.mdnice.com/user/57394/705ee021-cdb6-42a3-bc54-c9ae7804e600.png)

**为什么要存在激活函数？**

- 需要非线性激活来学习复杂（非线性）数据表示

  - 否则，神经网络将只是一个线性函数（例如$$W_1 W_2 𝑥=𝑊𝑥$$）
  - 具有大量层（和神经元）的神经网络可以近似更复杂的函数
  - 更多的神经元改善了表征（但是，可能会过度拟合）

当然，还有其他的激活函数，如下所示：

![图18. 其他激活函数表达式](https://files.mdnice.com/user/57394/133dbb7b-f299-4869-b263-134bb4d036f5.png)

其中，一般使用比较多的是`ReLU`，该函数有以下优点(来自gpt)：

- `ReLU`是一个非线性的激活函数，能够在神经网络中引入非线性映射，从而使网络能够学习和表示更加复杂的函数关系。

- 相对于其他常用的激活函数（如`sigmoid`和`tanh`），`ReLU`具有稀疏激活性，即当输入为负数时输出为零，这意味着在训练过程中，部分神经元会变得不活跃，从而降低了参数的相关性，有助于减少过拟合

- `ReLU`的计算非常简单，只需要判断输入是否大于零并输出相应的值，因此在前向传播和反向传播过程中的计算开销较小，尤其在深度神经网络中，这种计算效率的提高非常重要。

- 在深度神经网络中，使用`sigmoid`或`tanh`等激活函数容易导致梯度消失或梯度爆炸问题，而`ReLU`的导数在正区间恒为1，可以一定程度上缓解梯度消失问题，有助于更有效地进行梯度传播

- `ReLU`在正区间的梯度恒为1，这使得在反向传播过程中梯度可以稳定地传播，不会出现梯度爆炸或梯度消失的情况，从而有助于更好地训练深度神经网络

  
## 后向传播

- 计算损失的梯度（Loss Gradient）
  - 对损失函数的输出相对于模型参数（权重和偏置）求导，得到梯度
  
- 反向传播梯度（Backward Propagation of Gradients）
  - 使用链式法则，将梯度从输出层向输入层反向传播，逐层计算每个参数的梯度。

- 更新参数（Update Parameters）
  -  使用优化算法按照学习率（如梯度下降）更新参数

- 后向传播可以帮助我们更好的理解每一个权重是如何影响损失函数的结果$$Loss$$

![图19. 后向传播示意图](https://files.mdnice.com/user/57394/6468ea7d-9b58-455a-b57d-03581155ab89.png)

那么，如何看影响参数对于$$Loss$$的影响呢？

 - 其实很简单，和之前回归分析中求解回归系数一个道理，`Loss`实际是关于输入`x`，权重$$\omega$$,偏置`b`的线性组合，加上激活函数和损失函数得到`Loss`结果，那么只需要将`Loss`对于参数和偏置分布进行求偏导即可。

![计算偏导](https://files.mdnice.com/user/57394/41c2e7e2-88ed-4c1b-a4d7-c5cc948bf499.png)

上面是一层的计算方式，理解清楚的话其实多层神经网络的计算方式同理

![多层计算偏导](https://files.mdnice.com/user/57394/a54a0e05-c2f0-49b4-b366-ff30a4279a91.png)

下面我将在黑板上举例来演示一个具体的计算过程。

 当然，在计算机实际计算时，不需要计算每一个偏导的结果，只需要向后传播梯度即可，这样可以加快计算效率
 
 
![直接传播梯度](https://files.mdnice.com/user/57394/0b22ddfc-e60c-480a-b543-043335aa723f.png)

## 梯度下降

在计算$$Loss$$过程后,我们需要

根据输入数据`x`,通过前向传播求解神经网络模型的计算结果$$\hat {y}$$，将模型的结果$$\hat {y}$$与真实结果 $$Y$$ 进行对比$$\vert \hat {y} - Y\vert $$,计算差距即损失$$Loss$$。为了调整参数使得两者的损失$$Loss$$变小，直至满足我们设置的最小误差精度。

那么，如何来调整参数，使得`Loss`变小呢?

- 即通过梯度下降法，进行迭代计算

### 梯度下降算法的步骤：

- 1. 随机初始模型参数,$$𝜃^0$$
- 2. 计算初始参数的损失函数的梯度$$\boldsymbol{\theta}^0{:}\nabla\mathcal{L}(\theta^0)$$
- 3. 更新参数: $$\theta^{new}=\theta^0-\alpha\nabla\mathcal{L}(\theta^0)$$
    - $$α$$ 为学习率
- 4. 转到步骤 2 并重复（直到达到终止标准）

梯度下降的过程就像是站在山坡上的一个人，想要找到山底最低点的位置。这个人通过观察当前位置的斜率（即梯度），然后朝着斜率下降最陡的方向移动一步。重复这个过程，直到找到山底，也就是损失函数的最小值

![示意图1](https://files.mdnice.com/user/57394/fcc00828-30f5-4177-b534-626de891da40.png)

- 根据随机的初始模型参数，最终找到使损失达到最小的模型参数

![示意图2](https://files.mdnice.com/user/57394/c9c671d9-4df6-46f3-8c78-2895459d1228.png)

当然，这个方法也存在一些缺点

- 当达到损失表面的局部最小值时，梯度下降算法停止

  - GD 不保证达到全局最低值

![](https://files.mdnice.com/user/57394/e460c996-bb1e-46ca-b781-25f6c6ac860b.png)

除了局部极小值问题之外，GD 算法在平台期可能会非常慢，并且可能会卡在鞍点处

## 学习率

- 梯度告诉我们损失增长最快的方向，但它并没有告诉我们应该沿着相反的方向走多远

- 选择学习率（也称为步长）是神经网络训练最重要的超参数设置之一

选择合适的学习率对于我们的模型训练效果是显著的，当然，不当的学习率对于模型的计算也会有较大影响，下面是学习率过小或者过大的情况：

![学习率过小或者过大](https://files.mdnice.com/user/57394/e37459b1-7806-4674-bece-d4eb85c95731.png)

对于同一个训练任务，通过改变学习率，对于训练损失会产生较大的影响，下面也是一个自己编写的简单结果。

![](https://files.mdnice.com/user/57394/076bd40b-6f24-4d99-8130-8ed1ee1899d5.png)

当然，这里建议一般使用小批量梯度下降，即分batch进行梯度下降

- 避免数据量过大，分批次传入
- 更快的收敛速度、内存效率、更好的泛化能力

![min-batch GD](https://files.mdnice.com/user/57394/6c22792c-415d-4772-beb9-46113a4a1e6c.png)

 
 下面是不同的batch对于模型收敛速度的影响
 
 - 理论上来看，在内存不爆掉的情况下，尽可能地多batch的传入
 
![Minibatch size and convergence speed](https://files.mdnice.com/user/57394/73d4876a-c532-498d-b2ac-2eb95fc8597f.png)

通过控制其他超参数不变，只改变batch的大小

- 下面是不同`batch`对于损失曲线的影响

可以发现，当`batch=1024`时，`loss`曲线更收敛

![Effect of minibatch size B](https://files.mdnice.com/user/57394/9b49a81e-8ffa-40f1-a8bd-154bf4db1e3a.png)

一般可以通过`loss曲线`来判断模型的模拟性能

如下面这张图：

- 训练数据的曲线最终收敛，但是在验证数据上到后面飞起来了
- 这说明模型的泛化能力较弱，出现过拟合情况可能

![Typical learning curve](https://files.mdnice.com/user/57394/4f53fd9b-44ee-410b-bd8d-9b3cf1eaa24c.png)

下面这个图片展示了不同学习率对于训练损失曲线的影响，也可以根据损失曲线反过来评估设置的学习率是否合理

- 高学习率：损失增加或稳定得太快

- 学习率低：损失下降太慢（需要很多轮才能达到解决方案）

![loss](https://files.mdnice.com/user/57394/7c85a45d-713f-4f40-8321-6d926e55dea6.png)

## 卷积

- 通过卷积层来实现特征提取以及尺寸裁剪

假如输入数据是一个5x5的二维矩阵，为其添加一个3x3的卷积核，以一个步长进行卷积

- 卷积的实现就是卷积核以一定的步长在原始输入矩阵上的点对应相乘再求和

最终得到一个3x3的特征图矩阵，这就实现了卷积的过程，可以发现在步长为1时，特征图的尺寸大小和卷积核的大小是相同的

### 反卷积

- 前面说卷积可以用来减小图片的尺寸，那么如何将图片尺寸放大呢?

这里将在黑板上给大家演示

假如现在有一个2x2的原始矩阵，给他一个3x3的卷积核，将原始矩阵上的每一个点和卷积核上点相乘，这样就能得到4个3x3的特征矩阵，如果按照步长为3这个四个特征矩阵进行拼接，这样就得到了6x6的矩阵。这样就实现了反卷积的过程，类似于 UNet 模型就使用这种方法。

## 池化

池化层可以缩小卷积特征的空间尺度，降低计算资源，去除噪声。包括

- 最大池化
- 平均池化

如下显示的是最大池化，假设原始矩阵为4x4，给定一个2x2的池化层，以步长为2进行滑动。将每一个池化层覆盖的原始矩阵中的最大值提取出来作为原始4x4矩阵里面的最显著特征，于是就得到了一个2x2的蕴含局部区域显著信号的输出矩阵。

- 描述起来可能有点绕开，看下面的示意图就可以更清楚的了解

![最大池化](https://files.mdnice.com/user/57394/7e6b4dbd-26f3-40d4-9be3-d82fede6d508.png)

- 平均池化就是每一个2x2小区域的求和再求平均，也很好理解

以卷积层和池化层可以搭建一个简单的卷积神经网络，存在以下优点

- 局部连接、权值共享、层级结构

![CNN](https://files.mdnice.com/user/57394/f8b7fa72-0056-4b91-9f75-65acec85c638.png)

## 深度学习的流程

一般分为**回归**任务和**分类**任务

分类任务常用的损失函数为：`Cross-entropy` ; 输出层的激活函数为：`softmax`

![Cross-entropy](https://files.mdnice.com/user/57394/f7b6ced0-4650-4433-99b2-18297fcc92af.png)

回归任务常用的损失函数为：`MSE`或`MAE` ; 输出层的激活函数为：`Linear (Identity) or Sigmoid Activation`

![MSE | MAE](https://files.mdnice.com/user/57394/9f16d577-3cfd-4ddd-843a-637e1cad67f4.png)

简单画了一个完整的深度学习任务流程：

![训练流程](https://files.mdnice.com/user/57394/99b1fe8d-6175-4355-931d-284a5ff15753.png)

随便让gpt写了一个训练流程，还是挺完整的：

- 数据准备：加载MNIST手写数字数据集并进行预处理，包括归一化和添加通道维度。

- 模型构建：构建一个包含卷积层、池化层和全连接层的CNN模型。

- 训练模型：使用Adam优化器和交叉熵损失函数对模型进行训练。

- 模型预测：使用训练好的模型对测试数据进行预测，并使用Softmax函数将输出转换为概率分布。

![CNN model](https://files.mdnice.com/user/57394/5353a3b3-0d6e-41df-9fb3-8d9a95a449a3.png)

### 数据预处理

- Mean subtraction， 获得以0为中心的正太分布

- Normalization， 标准化

  - 将每个特征除以其标准差
  - 放缩数据到[0,1] 或 [-1,1]
  
标准化的目的是，对于输入的数据以及标签之前的量级可能不一致，不一致影响模型的收敛速度；为了使其量级一致，提高计算效率。

## 过拟合 | 欠拟合

**Underfitting**

- 该模型过于“简单”，无法表示所有相关的类别特征
- 例如，参数太少的模型
- 在训练集上产生高误差，在验证集上产生高误差

**Overfitting**

- 模型过于“复杂”并且拟合了数据中不相关的特征（噪声）
- 例如，参数过多的模型
- 在训练误差上产生低误差，在验证集上产生高误差

![overfitting](https://files.mdnice.com/user/57394/11d0b4af-dd2d-4fe5-9132-a90a5e203eb8.png)

![](https://files.mdnice.com/user/57394/fcf24798-33ac-4e0d-afef-3d72cfbb303f.png)

- 该模型可能非常适合训练数据，但无法推广到新的示例（测试或验证数据）

## 解决过拟合方法

- 早停

![early stopping](https://files.mdnice.com/user/57394/e6e8dba5-c9e0-4fa9-9513-69c835808960.png)

- Dropout - 在训练过程随机丢弃一些单元

![Dropout](https://files.mdnice.com/user/57394/9aba71dc-0411-42db-960d-b881f885cc02.png)

- 减少参数量 - 参数共享(convnets, recurrent neural nets)

- 正则化 - 惩罚模型的权重参数，以限制它们的大小，从而降低模型的复杂度$$\sum_{j=1}^dW_j^2$$

- batch normalization

## 深度学习的框架

- Pytorch

- tensorflow

- caffe2

...

![Deep learning frameworks](https://files.mdnice.com/user/57394/9e9ef57c-7297-4ed5-8db4-a7f5ba2279c0.png)

## 示例

下面举一个运行`CNN`进行`ENSO`预报的经典文章

- 基于深度学习CNN结构的预报技巧显示：采用深度学习方法产生的 ENSO 预报技巧的提前时间长达一年半。

![Deep learning for multi-year ENSO forecasts](https://files.mdnice.com/user/57394/5e6bc210-144d-4258-9a5c-eb24434ceb92.png)

![预测技巧](https://files.mdnice.com/user/57394/e90d0092-c9ad-48eb-8c13-43b802cb1362.png)

## 总结

通过本次介绍，需要了解一些知识点

- 深度|机器学习任务目标：什么是输入?什么是标签 | 输出?

- 深度学习模型是什么? -  输入数据映射到一些数字

- 什么是损失函数? - 衡量一个模型的效果

- 如何训练一个模型? - 基于经验损失总和的小批量 SGD

- 验证 - 训练的模型是否过拟合

---

## 参考资料
> 深度学习的数学 作者：[日]涌井良幸、涌井贞美  译者：杨瑞龙 https://www.ituring.com.cn/book/2593
>
> Ham, YG., Kim, JH. & Luo, JJ. Deep learning for multi-year ENSO forecasts. Nature 573, 568–572 (2019). https://doi.org/10.1038/s41586-019-1559-7
> 
> Feng, T., J. Yu, X. Yang, and R. Huang, 2020: Convective Coupling in Tropical-Depression-Type Waves. Part II: Moisture and Moist Static Energy Budgets. J. Atmos. Sci., 77, 3423–3440, https://doi.org/10.1175/JAS-D-19-0173.1.
{% endraw %}
