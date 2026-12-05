---
layout: post
title: "SVD ｜ 奇异值分解"
date: 2026-06-17
categories: [学习笔记]
tags: ["统计方法", "垂直结构"]
excerpt: "SVD分解或者说极大协方差分析方法，主要针对于一般实矩阵的SVD运算。其中，一般实矩阵指行数和列数可以不等的实元素矩阵。 如下所示，假设 为 阶矩阵，则存在一个 阶的列正交矩阵 和 阶的列正交矩阵 ，使得： 成立。其中， 是 阶对角矩阵或者可以写成 , ,且 。 以上称为实一般矩阵 的奇异值分解， …"
---
{% raw %}
## SVD原理

SVD分解或者说极大协方差分析方法，主要针对于**一般实矩阵**的SVD运算。其中，一般实矩阵指行数和列数可以不等的实元素矩阵。

如下所示，假设$$C$$ 为$$m \times n$$阶矩阵，则存在一个$$m \times m$$阶的列正交矩阵 $$U$$ 和 $$n \times n$$阶的列正交矩阵 $$V$$，使得：

$$
\mathbf{C}=\mathbf{U}
\begin{pmatrix}
\mathbf{\Sigma} & \mathbf{0} \\
\mathbf{0} & \mathbf{0}
\end{pmatrix}\mathbf{V}^\mathbf{T}
$$

成立。其中，$$\Sigma$$
是 $$r$$ 阶对角矩阵或者可以写成$$\Sigma=diag(\sigma_1,\sigma_2,\sigma_3,...,\sigma_r)$$, $$(r\leqslant\min\{m,n\})$$,且$$\sigma_1\geqslant\sigma_2\geqslant\cdots\geqslant\sigma_r>0$$。

以上称为实一般矩阵$$C$$的奇异值分解，$$\sigma_i(i=1,2,3,...,r)$$称为$$C$$的奇异值， $$U$$的列向量称为左奇异向量，$$V$$的列向量称为右奇异向量。

对于正交矩阵，总是使空间旋转或反射，而对角矩阵总是使空间缩放。

![](https://files.mdnice.com/user/57394/6626b21d-c443-4c50-88ff-764ff61eefd2.png)

本质上，对于一个矩阵$$C$$的奇异值分解，实际转换为求取以上两个方阵$$U$$和$$V$$的特征值和特征向量的问题，**特征值的正的平方根就是奇异值（对角矩阵$$\Sigma$$的对角线元素）**，特征值对应的特征向量分别是左奇向量和右奇向量，下面会介绍相关的计算。

下面是SVD的一个分解示意图：

![](https://files.mdnice.com/user/57394/f104bf66-dbf9-461d-9b73-9f9485ff9a81.png)

## 计算步骤

以下$$C^T$$表示$$C$$的转置

1、计算左奇异向量（$$U$$）。它等于 $$CC^T$$ 的特征向量。

2、计算右奇异向量（$$V$$）。它等于 $$C^TC$$的特征向量。

3、计算 $$CC^T$$ 或 $$C^TC$$ 的特征值的平方根。

以上计算过程可以在numpy函数中封装，可以直接进行调用:`numpy.linalg.svd(a, full_matrices=True, compute_uv=True, hermitian=False)`

当 a 是一个 2D 数组时, 且 `full_matrices=False`,然后将其分解为 `u @ np.diag(s) @ vh = (u * s) @ vh` ,其中 `u `和 `vh `的 Hermitian 转置是具有正交列的二维数组，`s` 是 a 的奇异值的一维数组。

`np.diag()`表示提取对角线或构建对角数组。其中，返回的$$U$$是左奇异向量，$$Vh$$是右奇异向量，$$s$$是奇异值

GitHub上有博主提供了一个计算演示代码：
- https://github.com/longhongc/SVD-python-implementation/blob/main/my_SVD.ipynb

## SVD与EOF的关系

EOF实际上是SVD的特殊情况，对于SVD针对的是两个物理时空场，而EOF是一个物理时空场，如m表示空间点，n表示时间点，那么

![](https://files.mdnice.com/user/57394/f3bfcb16-8905-4043-9c50-7db8de47024b.png)

利用计算得到的奇异向量和对应的时间系数可以恢复原来的数据，这里$$X$$表示原始数据，即

$$
X = UT
$$

那么，同样的道理，根据原始数据和奇异向量也可以用来得到对应的时间序列，即

$$T=U^TX$$

## SVD在气象海洋中的应用

在实际使用SVD分解在气象海洋数据时，步骤相对上述的计算有完善一点，具体为：

1、数据的预处理，需要输入两个距平变量场或者标准化变量场的交叉协方差矩阵A

2、计算A矩阵的左奇异向量U，即主成分模态，列向量对应EOF空间模态

3、计算A矩阵的右奇异向量V

4、根据左变量场及左奇异向量计算时间系数矩阵，即$$PC=U^X$$，这里$$X$$表示原始场

5、计算每对奇异向量的方程贡献和累计方差贡献

6、显著性检验

## SVD的物理意义

SVD在气象、海洋实际应用中往往是对两个物理量场做分解的。其原理是要求两个场的展开系数的协方差最大。比如对某海域的海表温度(SST)和海表气压(SLP)做SVD分析，是为了提取出这两个变量之间相互耦合(协方差矩阵)的最重要的空间模态和时间演变信息。

其中的空间模态就是SVD得到的奇异向量(左右奇异向量分别对应SST和SLP)，它们有各自的时间系数表征了时间演变特征。注意SVD方法输入的两个变量场的空间点数可以不相同(m1, m2)，但是两个变量的时间长度必须相同(n)

![](https://files.mdnice.com/user/57394/a35b401f-2923-46e5-a939-5861d2946697.png)

## python中的svd分解

在python中，不仅numpy提供了svd函数，scipy也提供了可调用的函数：`scipy.linalg.svd`和`scipy.sparse.linalg.svds`.

以上scipy提高的函数中，当输入矩阵是密集矩阵且需要所有奇异值时，第一种方法通常更有效。而当输入矩阵 X 是稀疏矩阵或只需要最大奇异值时，第二种方法通常非常有效。

![](https://files.mdnice.com/user/57394/afaaf57d-7cc4-4fb8-a4be-10e06efdd87f.png)

而`scipy.linalg.svd`快速的原因是以分配大量内存用于临时计算为代价，随维数的增加而变化。

![](https://files.mdnice.com/user/57394/3b571c1e-0711-4ec7-beeb-f0a3d337d366.png)

## 应用个例

对于热带垂直速度$$\omega$$，可以通过svd将其它被分解为经验垂直结构函数（EOF）及其相关的主成分（PC），代表空间和时间变率。

其中，第一模态和第二模态分别可以表示第一斜压和第二斜压模，第一斜压模态与深对流云有关，第二斜压模态与层状云有关。

![](https://files.mdnice.com/user/57394/f278fe04-653d-4662-b0b7-0acc98b42a28.png)

## 参考

-  https://mp.weixin.qq.com/s/SBwRI1vg3h-wqjphMsHbGA

- https://numpy.org/doc/2.2/reference/generated/numpy.linalg.svd.html

- https://fa.bianp.net/blog/2012/singular-value-decomposition-in-scipy/
- https://github.com/longhongc/SVD-python-implementation
- https://pyoceans.github.io/sea-py/
- https://github.com/mathildejutras/mtm-svd-python/tree/master
- 上课课件
{% endraw %}
