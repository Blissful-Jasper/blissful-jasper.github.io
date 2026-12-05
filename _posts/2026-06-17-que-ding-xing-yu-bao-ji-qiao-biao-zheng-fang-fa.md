---
layout: post
title: "确定性预报技巧表征方法"
date: 2026-06-17
categories: [学习笔记]
tags: ["湿静能"]
excerpt: "其中， 表示基于集合平均的预测异常， 表示相应的观测异常，𝑁表示用以计算技巧的样本量大小。𝐴𝐶数值越大表示 其中， 表示基于集合平均的预测异常， 表示相应的观测异常，表示用以计算技巧的样本量大小。 表示气候平均预测的 均方误差。 MSE、RMSE数值越大表示技巧越差，𝑀𝑆𝑆𝑆数值越大表示"
---
{% raw %}
## 距平相关 （Ac）

$$
AC=\frac{\frac1n\Sigma_{j=1}^nx_j^px_j^o}{\sqrt{\frac1n\Sigma_{j=1}^n\left(x_j^p\right)^2\sqrt{\frac1n\Sigma_{j=1}^n\left(x_j^o\right)^2}}}
$$

其中，$$x_j^p$$表示基于集合平均的预测异常，$$x_j^o$$表示相应的观测异常，𝑁表示用以计算技巧的样本量大小。**𝐴𝐶数值越大表示
技巧越好**

## 均方误差(MSE) | 均方根误差(RMSE) | 均方技巧评分(MSSS)

$$
\begin{aligned}
MSE=\frac{1}{n}\sum_{j=1}^{n}\Bigl(x_{j}^{p}-x_{j}^{o}\Bigr)^{2} \\
RMSE = \sqrt{\frac{1}{n}\sum_{j=1}^{n}\left(x_{j}^{p}-x_{j}^{o}\right)^{2}} \\
\text{n} ISSS=\frac{MSE-MSE_{clim}}{MSE_{perf}-MSE_{clim}}=1-\frac{MSE}{MSE_{clim}}=1-\frac{\frac{1}{n}\Sigma_{j=1}^{n}\biggl(x_{j}^{p}-x_{j}^{o}\biggr)^{2}}{\frac{1}{n}\Sigma_{j=1}^{n}\biggl(x_{j}^{o}-\overline{{x^{o}}}\biggr)^{2}} 
\end{aligned}
$$

其中，$$x_j^p$$表示基于集合平均的预测异常，$$x_j^o$$表示相应的观测异常，表示用以计算技巧的样本量大小。$$MSE_{clim}$$表示气候平均预测的
均方误差。 MSE、RMSE数值越大表示技巧越差，𝑀𝑆𝑆𝑆数值越大表示
技巧越好
{% endraw %}
