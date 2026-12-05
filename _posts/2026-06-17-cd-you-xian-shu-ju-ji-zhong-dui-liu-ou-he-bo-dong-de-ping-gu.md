---
layout: post
title: "CD ｜ 有限数据集中对流耦合波动的评估"
date: 2026-06-17
categories: [文献阅读]
tags: ["CD", "赤道波动", "对流"]
excerpt: "Xu, C., S. Sherwood, M. Jucker, C. Lopez-Bravo, and R. Jones,: The evaluation of convectively coupled waves in limited-length datasets. 本文系统评估了在有限时长数据…"
---
{% raw %}
Xu, C., S. Sherwood, M. Jucker, C. Lopez-Bravo, and R. Jones,: The evaluation of convectively coupled waves in limited-length datasets.

## 研究总结

本文系统评估了在**有限时长数据集**（如高分辨率气候模拟的短期输出）中检测**对流耦合波（CCWs）**——特别是**开尔文波**和**MJO**——的方法及其不确定性，并提出了量化检测效果的标准。研究核心内容如下：

![](https://files.mdnice.com/user/57394/cdc36872-4858-4909-b1a9-4a127b61a389.png)

 **方法比较**：研究对比了基于**小波变换的CFWT方法**与基于**快速傅里叶变换的WK-FFT方法**。结果表明，在短数据集中，CFWT方法因其能捕捉信号的局部时变特征（如多普勒频移），在检测CCWs方面**略优于或至少不逊于**传统的FFT方法。

 **数据时长与变量选择**：研究明确了**稳健检测**CCWs所需的最短数据记录长度，并发现检测效果高度依赖于所选变量：
 
  -   **开尔文波**：利用**OLR（射出长波辐射）数据**可靠检测需要至少**90天**的数据，而利用**降水数据**则需要至少**180天**。
  -   **MJO**：利用**降水数据**检测仅需约**30天**，而利用**OLR数据**则需要至少**365天**。
  -   总体而言，**OLR是检测开尔文波的更有效变量，而降水数据则是检测MJO的更优选择**。

**量化评估标准**：研究引入了**信号比（SR）** 作为量化CCWs信号强度的关键指标，并提出了基于观测数据与红噪声背景SR百分位范围的统计判据，用以客观判断模拟结果是否产生了合理的CCWs信号。

![](https://files.mdnice.com/user/57394/54fc59ee-064e-4b61-a8e3-d80388e50e2b.jpg)

**在公里尺度模式中的应用**：研究将上述方法应用于**英国气象局公里尺度统一模型（kilometre-scale UM）** 的六个短期模拟案例中。分析发现，开尔文波和MJO的模拟技能之间存在关联，表明两者可能受模型设计的相似方面影响。

该研究为在短时长数据集（如高分辨率气候模拟输出）中客观、稳健地评估CCWs提供了一套完整的方法论、量化标准和实用工具，**推荐使用小波变换方法（CFWT）处理较短数据集，并强调根据目标波动选择合适检测变量的重要性**。

## 实际测试

这里使用CFWT和WK进行了一下测试，选择数据长度为84天。看着CFWT的结果的频谱相对更平滑一点。

![](https://files.mdnice.com/user/57394/05e6a35e-42f5-43d2-8c74-afe0044befbb.png)

## 对比
### wk-频谱计算方法

1. 输入 `OLR(time, lat, lon)` 后，先做线性去趋势。
2. 再在时间维做一次 FFT 高通，去掉低于 `1 / window_days` 的低频分量；当前实现虽然函数名叫 `remove_annual_cycle`，但本质上是一个按窗口长度设置截止频率的低频去除。
3. 做南北对称/反对称分解，并把对称分量和反对称分量分别放到南北半球索引中。
4. 将时间序列切成多个长度为 `window_days` 的时间窗，每个窗再次去趋势，并乘 `Tukey` 窗。
5. 对每个时间窗做 `(time, lon)` 二维 FFT，得到波数-频率功率谱；多个时间窗再取平均。
6. 沿纬向把对称部分积分成 `power_symmetric`，把反对称部分积分成 `power_antisymmetric`。
7. 计算背景谱 `background`，再作平滑，最后得到标准化谱 `power_symmetric_normalized = power_symmetric / background`。

### CFWT-频谱

1. 输入 `OLR(time, lat, lon)` 后，先做时间维高通异常场 `anomalies_for_projectA`。当前实现使用零相位 Butterworth 高通滤波，默认截止周期是 `120 d`；在灵敏度试验里也会改成 `60/45/30 d`。
2. 将数据排成 `(lon, lat, time)`，对每个 zonal wavenumber 先做 Fourier 展开。
3. 再沿时间维对每个波数做 Morlet wavelet 变换，所以它不是“整段时间一次 FFT”，而是“波数 Fourier + 时间 wavelet”的组合。
4. 对各个 wavelet scale 的结果做能量累积，并通过 `scale -> frequency` 的关系映射回频率轴。
5. 得到 `power_symmetric` 与 `power_antisymmetric` 后，再构造背景谱并做归一化。
{% endraw %}
