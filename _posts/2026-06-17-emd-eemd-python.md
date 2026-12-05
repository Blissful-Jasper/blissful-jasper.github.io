---
layout: post
title: "EMD ｜ EEMD ｜ Python"
date: 2026-06-17
categories: [数据处理与工具]
tags: ["Python", "统计方法"]
excerpt: "提出了多维数据(例如变密度的图像或固体)的多维集合经验模态分解( MEEMD )方法。该分解是基于集合经验模态分解( EEMD )对数据的每一维切片的应用。对应的本征模态函数( IMF )的最终重构是基于可比较的最小尺度组合原则。 对于二维空间数据或图像f ( x , y)，我们认为数据(或图像)在…"
---
{% raw %}
## 文献阅读 - THE MULTI-DIMENSIONAL ENSEMBLE EMPIRICAL MODE DECOMPOSITION METHOD

## Abstract

- 提出了多维数据(例如变密度的图像或固体)的多维集合经验模态分解( MEEMD )方法。该分解是基于集合经验模态分解( EEMD )对数据的每一维切片的应用。对应的本征模态函数( IMF )的最终重构是基于可比较的最小尺度组合原则。

- 对于二维空间数据或图像f ( x , y)，我们认为数据(或图像)在x方向和y方向都是一维序列的集合。对每个一维切片进行EEMD分解，将相似尺度的切片重构为二维类IMF分量。这种新的二维数据被进一步分解，但数据被认为是沿x方向位置的y方向一维序列的集合。

![Fig 1. - 使用EMD](https://files.mdnice.com/user/57394/3ca675fc-3b0e-4011-8062-7ef5fa9b40f6.png)

![Fig 2. - 使用EEMD](https://files.mdnice.com/user/57394/cf6e6ac8-6b21-4634-88da-6a70b59f0a43.png)

图片说明： **基于EEMD的分解方法效果相比于传统的EMD更优**

---

下面简单介绍EMD和EEMD的优劣原因和一些数学推导过程

## 1. Pseudo-Bi-Dimensional Empirical Mode Decomposition 

- 假设我们拥有一个时空场，$$f(\vec{s},t)$$，每个场具有 $$M$$ 个空间位置，每个空间位置有
$$N$$ 个时间记录

$$
f(m,n)=\begin{pmatrix}f_{1,1}&f_{2,1}&\cdots&f_{M,1}\\f_{1,2}&f_{2,2}&\cdots&f_{M,2}\\\cdots&\cdots&\cdots&\cdots\\f_{1,N}&f_{2,N}&\cdots&f_{M,N}\end{pmatrix},\quad
$$

其中每一列都是一个空间量演化的时间序列。 我们将网格数据的第 $$m$$ 列写为

$$
f(m,\sim)=\begin{pmatrix}f_{m,1}\\f_{m,2}\\\cdots\\f_{m,N}\end{pmatrix}.
$$

使用 EMD(Empirical Mode Decomposition) 进行分解为:

$$
f(m,\sim)=\sum_{j=1}^JC_j(m,\sim)=\sum_{j=1}^J\begin{pmatrix}c_{m,1,j}\\c_{m,2,j}\\\cdots\\c_{m,N,j}\end{pmatrix}.
$$

分解原始数据的所有列后，我们重新排列输出，分解为 $$J$$ 个矩阵，其中第 $$j$$ 个矩阵为:

$$
g_j(m,n)=\begin{pmatrix}c_{1,1,j}&c_{2,1,j}&\cdots&c_{M,1,j}\\c_{1,2,j}&c_{2,2,j}&\cdots&c_{M,2,j}\\\cdots&\cdots&\cdots&\cdots\\c_{1,N,j}&c_{2,N,j}&\cdots&c_{M,N,j}\end{pmatrix}.
$$

这样我们就得到了原始数据$$f(m,n)$$的$$J$$个分量。由于 EMD 的尺度混合问题，可能导致分解结构的不连续性非常严重(Fig3.)。

![Fig 3. EMD](https://files.mdnice.com/user/57394/c103233d-dd2b-47ee-8897-b3dc5330d6b2.png)

由于EEMD在很大程度上消除了尺度混叠问题，并保持了分量的物理唯一性，因此用EEMD代替EMD，噪声的贡献按其尺度分布到分离的分量上。因此，组分的相干结构出现了，如(Fig4.)所示。这样，伪BEMD方法就可以应用于揭示数据空间结构的演化。

![Fig 4. EEMD](https://files.mdnice.com/user/57394/a5af463f-3f62-428f-9581-877c0ae59de5.png)

## 2. EEMD - Based Two-Dimensional Empirical Model Decomposition

**Ensemble EMD** 步骤：

- (a) 在目标数据中加入白噪声序列；
- (b) 对加入白噪声的数据进行IMF分解；
- (c) 重复步骤( a )和步骤( b )，但每次采用不同的白噪声序列；
- (d) 获得分解的相应IMF的(集合)均值作为最终结果。

###  Decomposition of two-dimensional data using EEMD

EEMD是由二进滤波窗口决定的时空局部滤波方法，但仍保持其自适应特性；因此，它可以将二维数据的变异性分配到一定时间尺度的适当分量中。由于空间二维数据或图像在给定的(否则,二维数据或图像退化为一维数据)方向上通常不具有优选结构，因此需要在任意给定的正交方向上对数据或图像进行同等对待。因此，像伪BEMD这样的一维分解是不够的；并且分解必须在两个正交的方向上进行。

假设现在$$f ( m , n)$$表示对于空间二维数据或一幅图像$$f ( x , y)$$，在对其进行单方向分解后，假设$$y$$方向，我们得到分量$$g_j( m , n)$$

类似于下面这种情况：

$$
g_j(m,n)=\begin{pmatrix}c_{1,1,j}&c_{2,1,j}&\cdots&c_{M,1,j}\\c_{1,2,j}&c_{2,2,j}&\cdots&c_{M,2,j}\\\cdots&\cdots&\cdots&\cdots\\c_{1,N,j}&c_{2,N,j}&\cdots&c_{M,N,j}\end{pmatrix}.
$$

进一步使用EEMD对于$$g_j( m , n)$$的每一行进行分解，具体细节如下：

- 为方便起见，将$$f( m , n)$$的第 𝑛 行的第$$j$$个分量$$g_j(~, n)$$，可以表示为一个行向量：

$$
g_j(\sim,n)=\begin{pmatrix}c_{1,n,j}&c_{2,n,j}&\cdots&c_{M,n,j}\end{pmatrix},
$$

将$$g_j(\sim, n)$$进行 EEMD 分解后，可以表示为：

$$
g_j(\sim,n)=\sum_{k=1}^KD_{j,k}(\sim,n)=\sum_{k=1}^K\left(d_{1,n,j,k}\quad d_{2,n,j,k}\quad\cdots\quad d_{M,n,j,k}\right),
$$

其中：

 - $$K$$ 是本征模函数（$$IMF$$）的数量以及残差。
- $$D_{j,k}(\sim,n)$$表示第 $$k$$ 个 $$IMF$$ 或残差;对于第$$j$$个分量和第 $$𝑛$$ 行

类似于1中的方法，重新排列分解成分为：

$$
h_{j,k}(m,n)=\begin{pmatrix}d_{1,1,j,k}&d_{2,1,j,k}&\cdots&d_{M,1,j,k}\\d_{1,2,j,k}&d_{2,2,j,k}&\cdots&d_{M,2,j,k}\\\cdots&\cdots&\cdots&\cdots\\d_{1,N,j,k}&d_{2,N,j,k}&\cdots&d_{M,N,j,k}\end{pmatrix}.
$$

完全分解为:

$$
f(m,n)=\sum_{k=1}^K\sum_{j=1}^Jh_{j,k}(m,n).
$$

---

说实话，看推导公式总有种云里雾里的感觉。下面来简单介绍一些EMD和EEMD吧

## 基本原理

- **信号处理的一个核心挑战是找到一个直观的表示复杂和动态信号的频率内容**。

- EMD 是一种用于非线性和非平稳信号分解的方法，它通过寻找局部极值和构建包络线来分解信号。EEMD 是 EMD 的增强版，通过添加白噪声来避免模式混叠问题。

## EMD优势

EMD 不是用静态基函数的组合来表示动态信号，而是将少量的时间自适应基函数分离出来，并从中直接导出频率和振幅的动态特性。

这些自适应基函数被称为固有模式函数(IMF) ，并使用“筛选”算法从数据中分离出来。这是一种时域算法，不需要傅里叶变换来分离不同的信号。

IMF 由几个特性定义。

- 它们必须在零点附近局部对称，并且包含与过零点相同数目的极值(或者相差不超过1)。
- 筛选后的任何残差都是非振荡趋势分量。

具体的一个示例来理解EMD的作用：https://emd.readthedocs.io/en/stable/emd_tutorials/00_quick_start/emd_tutorial_00_start_02_whyemd.html

## 经验模态分解(EMD)具体步骤

给定一个一维信号$$x(t)$$:

- 1、识别局部极值：找到局部极大值和极小值
- 2、构建包络线：通过局部极大值进行三次样条插值得到上包络线$$e_max(t)$$,通过局部极小值得到下包络线$$e_min(t)$$

- 3、计算均值：计算上包络线和下包络线的均值 $$m(t)=\frac{e_{\mathrm{max}}(t)+e_{\mathrm{min}}(t)}{2}。$$
- 4、更新信号：$$h(t)=x(t)-m(t)\text{。}$$
- 5、判断条件：如果$$h(t)$$ 满足 IMF 条件（零均值和单极性），则将其作为 IMF 提取，否则重复步骤 1 到 4。
- 6、迭代计算：对于剩余信号$$r(t) = x(t)-h(t)$$ 继续上述过程，直到信号中不再包含有用信息

## 集合EMD(EEMD)

在EMD的基础上，通过添加白噪声进行多次分解并取平均来消除模式混叠。（和上面文章中的一个过程）

- 1、添加白噪声：将多次不同的白噪声$$\omega(t)$$添加到$$x(t)$$
- 2、 EMD 分解：对每个噪声添加后的信号$$\omega(t) + x(t)$$进行 EMD 分解
- 3、取平均：对所有添加噪声的分解结果进行平均，得到最终的 IMF

## 二维数据$$f(m,n)$$的分解

假设我们有一个二维数据 $$f(m,n)$$，其中 $$m$$ 和 $$n$$ 是空间坐标。我们可以将其分解为若干个二维 $$IMF$$:

- 1、提取时间序列：对于每一个空间格点(m,n),提取对应的时间序列$$f_{m,n}(t)$$
- 2、EEMD 分解：对于每个时间序列$$f_{m,n}(t)$$进行EEMD分解，得到一系列IMF：$$\mathrm{IMF}_{m,n}^{(i)}(t)$$
- 3、存储结果： 将所有格点的 IMF 结果组合起来

数学表达为：

$$
f_{m,n}(t)=\sum_{i=1}^K\mathrm{IMF}_{m,n}^{(i)}(t)+r_{m,n}(t)
$$

其中，K是IMF的数量，$$\mathrm{IMF}_{m,n}^{(i)}(t)$$  是第i个IMF，$$r_{m,n}(t)$$是残差

这个表达式和文章中的也有点类似，看着感觉更容易理解一点

**所以到底要用这个方法干嘛呢？**

我自己是这么理解的：就是说给定一个场，它可以根据这个方法将这个场里面的信号给分离成不同频率的信号的组合。

对应到海洋气象中，就是给定一个时间序列，可以将其分解为不同频率的信号，比如说**年平均、高频(天气尺度波动)、低频(年际信号)**

这个就很实用了，相比于时间滤波，这样分离出来的的各个信号都可以分别做处理。去计算一些贡献占比啥的

目前，python已经有写好的包，感谢作者的开源！

下面来进行一个测试

## python package install

使用pip 进行安装：

```python
pip install EMD-signal
```

### 使用SST月平均资料进行测试

这里用了noaa的SST的月平均资料，可以在网址上直接下载，都是公开的

```python
xarray.DataArray 'sst' (time: 494, lat: 180, lon: 360)> Size: 128MB
[32011200 values with dtype=float32]
Coordinates:
  * lat      (lat) float32 720B 89.5 88.5 87.5 86.5 ... -86.5 -87.5 -88.5 -89.5
  * lon      (lon) float32 1kB 0.5 1.5 2.5 3.5 4.5 ... 356.5 357.5 358.5 359.5
  * time     (time) datetime64[ns] 4kB 1981-12-01 1982-01-01 ... 2023-01-01
Attributes: (12/13)
    long_name:             Monthly Mean of Sea Surface Temperature
    unpacked_valid_range:  [-5. 40.]
    actual_range:          [-1.7999996 35.56862  ]
    units:                 degC
    precision:             2
    var_desc:              Sea Surface Temperature
                   ...
    level_desc:            Surface
    statistic:             Mean
    parent_stat:           Weekly Mean
    standard_name:         sea_surface_temperature
    cell_methods:          time: mean (monthly from weekly values interpolate...
    valid_range:           [-500 4000]
```

因为计算EMD的过程非常费时间，所以截取了部分的区域进行测试，结果如下所示：

![EEMD 分解-1](https://files.mdnice.com/user/57394/1a0a7b01-cb78-4195-bcd4-b79c48e399ac.png)

- 从时间序列上来说，确实是分出来的不同的频率的信号，只有两个信号：一个高频一个低频

![空间patter-1](https://files.mdnice.com/user/57394/f6a17a14-dfa5-463f-8886-0c44cf977c2d.png)

![空间patter-2](https://files.mdnice.com/user/57394/282ac367-9b52-4293-86ce-2455c8565dca.png)

- 从空间场来看，两个patter也呈现不一样的分布特征。当然，具体表现是什么信号暂时没有仔细去研究

方法上是可行的，但是出来的结果的分析，还需要仔细去查阅一下相关的文献。

## python code

```python

import os
import xarray as xr
import glob
import numpy as np
import cartopy.feature as cfeature
from cartopy.mpl.ticker import LongitudeFormatter, LatitudeFormatter
import cmaps
import matplotlib.pyplot as plt
import cartopy.crs as ccrs
import matplotlib.ticker as mticker
import datetime
from PyEMD.EMD2d import EMD2D
from PyEMD import EEMD

# Here is a  SST dataset 

ds  = xr.open_dataset(r'G:\code_daily\sst.mnmean.nc').sst
sst_data = ds.sel(lat=slice(20,-20),lon=slice(100,140),time=slice('2022','2022'))
sst_data = sst_data.transpose('time','lat','lon')

time_steps = len(sst_data.time)
lat_points = len(sst_data.lat)
lon_points = len(sst_data.lon)

# Initialize EEMD
eemd = EEMD()

# Placeholder for storing IMFs
# Assuming max 10 IMFs per time series for example purposes
max_imfs = 10
imfs = np.zeros((max_imfs, time_steps, lat_points, lon_points))

# Loop over each spatial grid point
for lat in range(lat_points):
    for lon in range(lon_points):
        
        print(lat,lon)
        # Extract the time series for the current grid point
        sst_time_series = sst_data.data[:, lat, lon]

        # Apply EEMD
        eIMFs = eemd.eemd(sst_time_series)

        # Store the IMFs in the array
        num_imfs = eIMFs.shape[0]
        imfs[:num_imfs, :, lat, lon] = eIMFs

# Example plotting for a specific grid point (e.g., lat=5, lon=5)
plt.figure(figsize=(12, 9), dpi=200)

# Plot original SST time series
plt.subplot(num_imfs + 1, 1, 1)
plt.plot(np.linspace(0, 1, time_steps), sst_data[:, 5, 5], 'r')
plt.title("Original SST Time Series")

# Plot IMF components
for n in range(num_imfs):
    plt.subplot(num_imfs + 1, 1, n+2)
    plt.plot(np.linspace(0, 1, time_steps), imfs[n, :, 5, 5], 'g')
    plt.ylabel(f"eIMF {n+1}")
    plt.locator_params(axis='y', nbins=5)

plt.xlabel("Time")
plt.tight_layout()
plt.savefig('sst_eemd_example', dpi=120)
plt.show()

# Plotting the IMFs on a map for a specific time step
time_step_to_plot = 0  # Change this as needed

for n in range(num_imfs):
    plt.figure(figsize=(10, 6),dpi=200)
    ax = plt.axes(projection=ccrs.PlateCarree())
    ax.set_title(f"IMF {n+1}")

    # Plot the IMF as an image
    im = ax.imshow(imfs[n, time_step_to_plot], extent=[sst_data.lon.min(),sst_data.lon.max(), sst_data.lat.min(), sst_data.lat.max()], vmin=0,vmax=30, origin='lower', cmap='jet')

    # Add coastlines, gridlines, and colorbar
    ax.coastlines()
    gl = ax.gridlines(draw_labels=True)
    gl.xlabels_top = gl.ylabels_right = False
    gl.xformatter = LongitudeFormatter()
    gl.yformatter = LatitudeFormatter()
    plt.colorbar(im, ax=ax, orientation='vertical', label='SST')

    plt.show()

```

> Wu, Z., Huang, N.E., Chen, X., 2009. THE MULTI-DIMENSIONAL ENSEMBLE EMPIRICAL MODE DECOMPOSITION METHOD. Adv. Adapt. Data Anal. 01, 339–372. https://doi.org/10.1142/S1793536909000187
>
> Wu, Z., Huang, N.E., 2009. ENSEMBLE EMPIRICAL MODE DECOMPOSITION: A NOISE-ASSISTED DATA ANALYSIS METHOD. Adv. Adapt. Data Anal. 01, 1–41. https://doi.org/10.1142/S1793536909000047
>
> https://en.wikipedia.org/wiki/Hilbert%E2%80%93Huang_transform#Techniques
>
> https://emd.readthedocs.io/en/stable/emd_tutorials/01_sifting/emd_tutorial_01_sift_01_siftintro.html#sphx-glr-emd-tutorials-01-sifting-emd-tutorial-01-sift-01-siftintro-py
>
> https://pypi.org/project/EMD-signal/
{% endraw %}
