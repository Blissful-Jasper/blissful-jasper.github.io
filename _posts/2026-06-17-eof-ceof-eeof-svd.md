---
layout: post
title: "EOF、CEOF、EEOF、SVD"
date: 2026-06-17
categories: [学习笔记]
tags: ["统计方法"]
excerpt: "最近刚好在上关于大气变率气象统计分析与预报方法的课程，对于一些统计方法背后的数学公式推动有了更深的理解。 目前在应用一些统计方法时，往往是直接调用一些现场的toolbox，一行代码就可以输出结果，但是背后的计算过程是比较模糊的。 以EOF为例，为了知其所以然，把EOF的部分一些讲解记录下来，方便以后…"
---
{% raw %}
最近刚好在上关于大气变率气象统计分析与预报方法的课程，对于一些统计方法背后的数学公式推动有了更深的理解。

目前在应用一些统计方法时，往往是直接调用一些现场的toolbox，一行代码就可以输出结果，但是背后的计算过程是比较模糊的。

以EOF为例，为了知其所以然，把EOF的部分一些讲解记录下来，方便以后忘记了随时查阅。

![Pacific-EOF](https://files.mdnice.com/user/57394/da68c2ca-2f2c-488a-9341-0d25c596ff53.png)

## 经验正交函数原理

经验正交函数分解是针对气象要素场进行的，原理是把包含$$p$$个空间点的场随时间变化进行分解。

## 举例
考虑$$X$$ 是一个$$pxn$$的资料阵，资料阵中的数据为距平值。对于任一距平观测值$$X_{ij}$$可以看作是由$$p$$个空间函数和时间函数的线性组合：

$$
x_{ij}=\sum_{k=1}^pv_{ik}y_{kj}=v_{i1}y_{1j}+v_{i2}y_{2j}+\cdots+v_{ip}y_{pj}
$$

表示为矩阵形式如下：

$$
X = VY
$$

$$
\begin{pmatrix}
x_{11} & x_{12} & \cdots & x_{1n} \\
x_{21} & x_{22} & \cdots & x_{2n} \\
\vdots & \vdots & & \vdots \\
x_{p1} & x_{p2} & \cdots & x_{pn}
\end{pmatrix}
=
\begin{pmatrix}
v_{11} & v_{12} & \cdots & v_{1p} \\
v_{21} & v_{22} & \cdots & v_{2p} \\
\vdots & \vdots & & \vdots \\
v_{p1} & v_{p2} & \cdots & v_{pp}
\end{pmatrix}
\begin{pmatrix}
y_{11} & y_{12} & \cdots & y_{1n} \\
y_{21} & y_{22} & \cdots & y_{2n} \\
\vdots & \vdots & & \vdots \\
y_{p1} & y_{p2} & \cdots & y_{pn}
\end{pmatrix}
$$

其中，X为距平要素场资料阵，元素$$X_{it}$$表示第i个空间点上第t次观测值,V 为空间函数矩阵，Y为时间函数矩阵，V矩阵中第1列表示第一个空间函数：$$V_{i1},i=1,2,...p$$,Y矩阵中第1行代表第一个时间函数：$$Y_{1t},t=1,2,...n$$

- 经验正交分解函数是根据要素场的资料阵$$X$$进行分解，分解出的函数没有固定的函数形式，因此称为经验的，但是我们希望这种分解和其他正交函数具有类似的正交性特点，即要求V矩阵任意两列正交，Y矩阵任意两列正交。

---
复习一下正交矩阵，时间长不用还真快忘光了。。。

### 正交矩阵定义

- 在矩阵论中，正交矩阵（英语：orthogonal matrix）是一个方块矩阵$${\displaystyle Q}$$，其元素为实数，而且行向量与列向量皆为正交的单位向量，使得该矩阵的转置矩阵为其逆矩阵

![orthogonal matrix](https://files.mdnice.com/user/57394/0b19aad2-05de-43d2-9066-1e10a6a65750.png)

![单位矩阵](https://files.mdnice.com/user/57394/c27e2b2d-234e-4430-b284-29bf163dad73.png)
- 任一矩阵乘以单位矩阵还等于它本身。

![单位矩阵性质](https://files.mdnice.com/user/57394/963d4c4e-a0a8-4cee-8923-16ece04a45fa.png)

### 正交矩阵特征

- 如果$$AA^T=E$$（E为单位矩阵，A T表示“矩阵A的转置矩阵”）或$$A^TA=E$$，则n阶实矩阵A称为正交矩阵。 正交矩阵是实数特殊化的酉矩阵，因此总是属于正规矩阵。同时，$$A^T$$也是正交矩阵
- A的逆等于A的转置，即$$A^{-1}=A^T$$
- A的行列式值为±1，即 $$\vert A\vert =±1$$
- A的行（列）向量组为n维单位正交向量组
- 特征向量正交：如果$$\lambda_1$$和$$\lambda_2$$是正交矩阵的两个不同特征值对应的特征向量$$v_1$$和$$v_2$$，那么它们是正交的，即$$v_1^Tv_2$$=0。
- 特征值模长等于1

意思将资料阵分解为一个空间函数矩阵$$V$$和一个时间函数矩阵$$Y$$，并保证其是正交的。
### 正交矩阵应用意义

一些重要的矩阵分解（Golub & Van Loan, 1996）涉及到了正交矩阵，包括：

![](https://files.mdnice.com/user/57394/93ac9df0-63fc-40b7-82ee-ebbdbc79e8c1.png)
### 协方差矩阵的定义（具体的细节可以看看参考的链接里

- 在统计学中，方差是用来度量单个随机变量的离散程度，而协方差则一般用来刻画两个随机变量的相似程度，

其中，方差的计算公式为

$$
\sigma_x^2=\frac1{n-1}\sum_{i=1}^n\left(x_i-\bar{x}\right)^2
$$

通过查看上述等式，我们可以知道，当所有数据值都接近均值时，方差会较小；如果数据点离中心较远，方差会较大。

其中，n 表示样本量，符号 $$\bar{x}$$ 表示观测样本的均值。我们了解了方差，也就了解了标准差，它是方差的平方根。

$$
\sigma_std=\sqrt{\sigma^2}
$$

### 协方差（Covariance）和协方差矩阵（Covariance Matrix）
假设我们有一个具有两个特征的数据集，我们想要描述数据中的不同关系。协方差的概念可以为我们提供工具，从而测量两个变量之间的方差。

我们可以稍微修改之前的等式，从而计算协方差，基本上得出两个变量之间的方差。

$$
\sigma\left(x,y\right)=\frac1{n-1}\sum_{i=1}^n\left(x_i-\bar{x}\right)\left(y_i-\bar{y}\right)
$$

如果我们对之前对数据进行均值中心化处理，则可以将等式简化为:

$$
C_{x,y}=\frac{x^Ty}{n-1}
$$

简化后，我们可以看到，协方差的计算其实很简单，即两个包含数据的向量的点积。

假设有一个数据集，包含三个特征，分别为 x、y 和 z。计算协方差矩阵将产生一个 3 x 3 的矩阵。该矩阵包含每个特征与所有其他特征及其本身的协方差。我们可以将协方差矩阵想象成:

$$
C(x,y,z)=\begin{bmatrix}var_x&covar_{x,y}&covar_{x,z}\\covar_{y,x}&var_y&covar_{y,z}\\covar_{z,x}&covar_{z,y}&var_z\end{bmatrix}
$$

我们已经知道如何计算协方差矩阵，现在，我们只需要将上述等式中的向量与以均值为中心的数据矩阵交换。

$$
C_{x,y}=\frac{X^TX}{n-1}
$$

得出结果后，我们就可以用之前学习相关系数时所描述的方法来解释协方差矩阵。

以下给出一个python计算程序

```python
def standardize_data(X):
    numerator = X - np.mean(X, axis=0)
    denominator = np.std(X, axis=0)
    return numerator / denominator

X_scl = standardize_data(X)

print('Mean:', np.mean(X_scl))
print('Std:', np.std(X_scl))
```

注意：我们会通过减去平均值，并将其除以标准差，从而对数据进行标准化处理。

```python
def get_covariance_matrix(X, ddof=0):
    n_samples = X.shape[0]
    C = np.dot(X.T, X) / (n_samples - ddof)
    return C

C = get_covariance_matrix(X_scl, ddof=0)

print(C.shape)
```

总的来说，协方差矩阵（covariance matrix）是一个方阵

$$
\Sigma=\begin{bmatrix}\sigma(x_1,x_1)&\cdots&\sigma\left(x_1,x_d\right)\\\vdots&\ddots&\vdots\\\sigma\left(x_d,x_1\right)&\cdots&\sigma(x_d,x_d)\end{bmatrix}\in\mathbb{R}^{d\times d}
$$

对角线上的元素为各个随机变量的方差，非对角线上的元素为两两随机变量之间的协方差

## 空间函数和时间函数的求解

好了，言归正传，那么如何求解以上的空间函数和时间函数呢？

对于上式，右乘资料阵的转置$$X'$$，并利用矩阵乘法转置的分配性质$$X'=(VY)'=Y'V'$$，得到

$$
XX' = VYY'V'
$$

由于$$XX'$$是$$pxp$$的对称矩阵，阵中元素为距平变量的交叉积，根据协方差阵的定义以及实对称分解定理则有：

$$
XX' = n \frac{XX'}{n} = nS = n E\Lambda E \equiv E\Lambda_xE' , \Lambda_x = n\Lambda
$$

其中，$$\Lambda$$ 为要素场协方差阵$$S$$的特征值组成的对角阵，$$E$$为对应于$$S$$特征值的单位特征向量为列向量组成的矩阵，且有$$E'E=EE'=I$$

对照$$XX' = VYY'V'$$，和$$XX' = n \frac{XX'}{n} = nS = n E\Lambda E \equiv E\Lambda_xE'$$得到

$$
V=E, YY'=\Lambda_x
$$

对$$X=VY=EY$$

左乘$$E'$$,得到时间函数矩阵$$Y$$:

$$Y = E'X=Z$$

显然，$$E$$和$$Z$$是满足前述正交性约束条件的。

这样，我们要求的**空间函数阵就是主成分分析中的组合系数矩阵，即要素场协方差阵`S`的单位特征向量阵`E`，时间函数矩阵就是`主成分矩阵`。**

协方差矩阵表示为：

$$
S=\frac{1}{n}XX'
$$

当分析对象是距平场时，经验正交函数与主成分分析在数学上没有本质区别。

$$
\begin{pmatrix}x_{11}&x_{12}&\cdots&x_{1n}\\x_{21}&x_{22}&\cdots&x_{2n}\\\vdots&\vdots&&\vdots\\x_{p1}&x_{p2}&\cdots&x_{pn}\end{pmatrix}=\begin{pmatrix}E_{11}&E_{12}&\cdots&E_{1p}\\E_{21}&E_{22}&\cdots&E_{2p}\\\vdots&\vdots&&\vdots\\E_{p1}&E_{p2}&\cdots&E_{pp}\end{pmatrix}\begin{pmatrix}z_{11}&z_{12}&\cdots&z_{1n}\\z_{21}&z_{22}&\cdots&z_{2m}\\\vdots&\vdots&&\vdots\\z_{p1}&z_{p2}&\cdots&z_{pm}\end{pmatrix}
$$

以上E的每一列表示一个`EOF`模态，Z的每一行表示一个对应的`pc`序列（时间系数）

根据EOF(特征向量)和PC的性质，将要素场随时间的变化分成了互相独立、互不相关的模态，其中模态的空间型由EOF反应，模态的时间变化特征由PC反应。

所以基于EOF的整个空间场的预报相比于单点的预报更高效。

---

## 举一个栗子

EOF分析的一般计算步骤：

- 1、对于原始资料距平化处理，得到距平资料阵X，然后计算其协方差阵$$S=XX'/n$$
- 2、用求实对称阵的特征值和特征向量的方法(最常用的是Jacobi方法)求出S的特征值$$\lambda_1,\lambda_2,...,\lambda_p$$,和对应的特征向量$$E$$,E即为EOF

- 3、利用 $$Z = E’X$$求出主成分$$Z$$
- 4、计算单个EOF模态所占的方差贡献，按照方差贡献判断重要性程度

以下为一个简单的计算过程，假设$$X$$为一个距平资料阵

$$
\begin{aligned}&\mathbf{X}=\begin{pmatrix}4&0&-2&-2\\[0.3em]4&-2&0&-2\end{pmatrix}\\[0.3em]&m=2\quad n=4\end{aligned}
$$

## 计算协方差阵

$$
\frac{1}{4}\times XX^{T}=\frac{1}{4}(\begin{matrix}4&0&-2&-2\\4&-2&0&-2\end{matrix})(\begin{matrix}4&4\\0&-2\\-2&0\\-2&-2\end{matrix})=\frac{1}{4}(\begin{matrix}24&20\\20&24\end{matrix})=(\begin{matrix}6&5\\5&6\end{matrix})
$$

## 计算特征值和特征向量

$$AV = \lambda V$$

$$
\left| \begin{matrix}
	6-\lambda&		5\\
	5&		6-\lambda\\
\end{matrix} \right|\ =0
$$

求得 $$\lambda_1 =11$$ 时，$$\lambda_2 =1$$

当$$\lambda_1 =11$$ 时，

$$
\left\{ \begin{array}{l}
	-5x_1+x_2\ =\ 0\\
	5x_1\  - \ 5x_2\ =0\\
\end{array} \right.
$$

求得特征向量 

$$
\overrightarrow{V_1}\ =\left( \begin{array}{c}
	\frac{1}{\sqrt{2}}\\
	\frac{1}{\sqrt{2}}\\
\end{array} \right)
$$

同理，当$$\lambda_2 =1$$ 时，求得特征向量：

$$
\overrightarrow{V_2}\ =\left( \begin{array}{c}
	\frac{1}{\sqrt{2}}\\
	-\frac{1}{\sqrt{2}}\\
\end{array} \right)
$$

则有`EOF`为：

$$
\overrightarrow{V}\,\,=\left( \begin{array}{c}
	\frac{1}{\sqrt{2}}\ \ \ \ \frac{1}{\sqrt{2}}\\
	\frac{1}{\sqrt{2}}\ \ \ -\frac{1}{\sqrt{2}}\\
\end{array} \right)
$$

## 计算 Z

$$
Z\ =\ \overrightarrow{V}^TX\,\,=\left( \begin{array}{c}
	\frac{1}{\sqrt{2}}\ \ \ \ \frac{1}{\sqrt{2}}\\
	\frac{1}{\sqrt{2}}\ \ \ -\frac{1}{\sqrt{2}}\\
\end{array} \right) \left( \begin{matrix}
	4&		0\ \ -2\ \ \ \ -2\\
	4&		\ -2\ \ \ \ 0\ \ \ \ -2\ \ \\\
\end{matrix} \right) \ =\ \left(  \right. \begin{matrix}
	4\sqrt{2}&		-\sqrt{2}\\
	0&		\sqrt{2}\\
\end{matrix}\ \ \begin{matrix}
	-\sqrt{2}&		-2\sqrt{2}\\
	-\sqrt{2}&		0\\
\end{matrix}\left.  \right)
$$

所以最终表现为：

$$
\left.\begin{aligned}&X=VZ\\&=\begin{pmatrix}\frac{1}{\sqrt{2}}&\frac{1}{\sqrt{2}}\\\frac{1}{\sqrt{2}}&-\frac{1}{\sqrt{2}}\end{pmatrix}\begin{pmatrix}4\sqrt{2}&-\sqrt{2}&-\sqrt{2}&-2\sqrt{2}\\0&\sqrt{2}&-\sqrt{2}&0\end{pmatrix}\end{aligned}\right.
$$

方差贡献为

$$
\lambda_{1}/\sum_{i=1}^{2}\lambda_{i}=\frac{11}{11+1}=\frac{11}{12}
$$

---

> https://zh.wikipedia.org/wiki/%E6%AD%A3%E4%BA%A4%E7%9F%A9%E9%98%B5
>
> 协方差矩阵1：https://zhuanlan.zhihu.com/p/349802953
> 
> 协方差矩阵2：https://www.zhihu.com/tardis/zm/art/37609917?source_id=1003
> 
> https://www.dataapplab.com/https-towardsdatascience-com-understanding-the-covariance-matrix-92076554ea44/
>
> https://zh.wikipedia.org/wiki/%E5%8D%8F%E6%96%B9%E5%B7%AE%E7%9F%A9%E9%98%B5
>
> 气象统计分析与预报方法 - 第四版
>
> 感谢同学提供的ppt和相关讲解
{% endraw %}
