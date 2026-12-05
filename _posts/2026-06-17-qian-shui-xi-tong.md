---
layout: post
title: "浅水系统"
date: 2026-06-17
categories: [学习笔记]
tags: ["浅水方程", "Rossby波", "垂直结构"]
excerpt: "https://www.youtube.com/watch?v=HQE8eQwZ04k 密度的水平梯度与地转流的垂向梯度有关 如果密度是压力的函数，那么地转风必须是垂向均匀的，也就是垂向没有变化的，这也被称为正压流 我们已经看到，在某些情况下，流动是垂直相干的。 当流体与深度的变化无关时，往往被称为…"
---
{% raw %}
## 学习资源

- https://www.youtube.com/watch?v=HQE8eQwZ04k

## 动量方程

![](https://files.mdnice.com/user/57394/aeffa20c-604c-4bd3-9dda-814e96503ab0.jpg)

### 其他方程

![](https://files.mdnice.com/user/57394/0ce10ce6-5209-4257-887e-9c3f62b9329d.png)

## 地转静力流

### 正压流体

![](https://files.mdnice.com/user/57394/e95499ee-5517-4e4d-b566-c5e05a8b040e.jpg)

密度的水平梯度与地转流的垂向梯度有关

- 如果密度是压力的函数，那么地转风必须是垂向均匀的，也就是垂向没有变化的，这也被称为正压流

### 斜压流体

![](https://files.mdnice.com/user/57394/0736e0df-39af-456c-8cac-4538fdcaad2a.png)

 
![image](https://files.mdnice.com/user/57394/4df26ae5-12c8-4d3f-a74e-9dcbbb9a53db.jpg)

我们已经看到，在某些情况下，流动是垂直相干的。

- 当流体与深度的变化无关时，往往被称为正压”=流体，也称为“外部”模态（稍后会详细介绍）。正压流可以表现出许多现象：**涡旋、罗斯贝波、急流和不稳定性**。它是大规模海洋环流理论的良好起点。

- 当密度表面穿过压力表面时，流动是“斜压的”。斜压流与水平温度梯度有关：
  - 锋面和正在形成的气旋；
  - 温跃层上的海洋涡流
  
斜压过程对于势能释放和环流的产生是必不可少的。斜压不稳定性发生在偏好尺度（罗斯贝半径）上，对于产生地转湍流很重要。

### 静态和瞬态流

![](https://files.mdnice.com/user/57394/33e3be11-65fd-4f24-a65e-ef7193f4c98b.jpg)

## 尺度参数

![](https://files.mdnice.com/user/57394/5e94ce2a-c440-48b4-9797-e5b031636f03.jpg)

- Rossby 数

当Rossby数很小时，流体近似为地转流

- Froude 数

Froude数是流体速度与惯性重力波速度的比值，当其数值很小时，层结很重要，流量的垂直偏移受到限制

- Burger 数 （旋转/层结的比值

当Burger数约为1时，涡度平流与涡度扭曲项平衡，这发生在具体的空间尺度上。

## 控制方程

![](https://files.mdnice.com/user/57394/857f30f0-b24c-43e2-990b-6244a24b6137.png)

流函数和速度势

准地转流是非辐散的

## 对于浅水

![](https://files.mdnice.com/user/57394/cce7fd13-113f-4e01-b03d-9557dbe6d931.png)

![](https://files.mdnice.com/user/57394/b2e58baf-7204-4b3b-ab79-faf887c025da.png)

- 相速度$$c_p = \omega /k$$
- 群速度$$c_g = d\omega /dk$$

而在浅水中，kh很小，所以tanh(kh)近似于kh，所以$$\omega^2=ghk^2$$,

所以带入相速度和群速度会发现他们是相等的，也就是说所有波长的波速相同，所以说波是非频散的。

## 对于深水

![](https://files.mdnice.com/user/57394/1b6ccffd-cdee-495b-86c6-45a15536f53b.png)

唯一的区别在于，kh很大，远大于1，所以以tanh(kh)近似于1，所以$$\omega=\sqrt{gk}$$,所以得到的群速度与相速度也不一样，而且群速度是相速度的一半，波是频散的。
{% endraw %}
