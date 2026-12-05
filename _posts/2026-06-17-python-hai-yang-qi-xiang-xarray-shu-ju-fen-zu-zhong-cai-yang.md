---
layout: post
title: "Python ｜ 海洋气象 ｜ Xarray ｜ 数据分组重采样与掩膜 03"
date: 2026-06-17
categories: [数据处理与工具]
tags: ["Python"]
excerpt: "xarray 是作为 pandas的扩展而开发的，pandas 是一个非常强大的数据分析库，主要用于表格数据和时间序列分析。 因此，xarray 可以利用 pandas 的大量时间序列处理功能。相关的 xarray 文档包含在 GroupBy 和 Time series data 章节中。 在这种情…"
---
{% raw %}
## 1.6 分组与重采样

xarray 是作为 [pandas](https://pandas.pydata.org)的扩展而开发的，[pandas](https://pandas.pydata.org) 是一个非常强大的数据分析库，主要用于表格数据和时间序列分析。

因此，xarray 可以利用 pandas 的大量时间序列处理功能。相关的 xarray 文档包含在 [GroupBy](http://xarray.pydata.org/en/stable/groupby.html) 和 [Time series data](http://xarray.pydata.org/en/stable/time-series.html) 章节中。

在这种情况下，我们需要做一些额外的导入，以避免 pandas 发出警告

```python
import xarray as xr, matplotlib.pyplot as plt
from pandas.plotting import register_matplotlib_converters
register_matplotlib_converters()
%matplotlib inline
```

将 CMIP6 空气温度数据集加载到变量 `ds` 中，并创建一个变量 `tas` ，直接引用近地面空气温度 `DataArray` 。

```python
ds = xr.open_dataset(r'I:/tas_Amon_ACCESS-CM2_historical_r1i1p1f1_gn_185001-201412.nc')
tas = ds.tas
tas
```

![](https://files.mdnice.com/user/57394/d2fee468-56e1-4210-a1d1-db56ada706ef.png)

按照之前的教程计算 30 年气候和异常值

```python
tas_clim = tas.sel(time=slice('1960-01','1989-12')).mean(dim='time')
tas_anom = (tas - tas_clim)
```

除非每个单元格都根据网格单元格的大小进行加权，否则将不同大小的网格单元格组合在一起的操作是不科学的。xarray 有一个方便的 [加权](https://xarray.pydata.org/en/stable/generated/xarray.DataArray.weighted.html) 方法来实现这一点。

首先加载该数据集的面积数据

```python
areacella = xr.open_dataset(r'I:/areacella_fx_ACCESS-CM2_historical_r1i1p1f1_gn.nc')['areacella']
areacella
```

![](https://files.mdnice.com/user/57394/69a1da10-22ad-4496-a5fe-76cb01fe50e7.png)

和以前一样，按时间绘制 1960 年以来的全球异常值

```python
tas_anom.sel(time=slice('1960-01',None)).weighted(areacella).mean(dim=('lat','lon')).plot(size=6)
```

![](https://files.mdnice.com/user/57394/3062e94b-26b2-41ec-a00f-fe2d79aa5f09.png)

可以来对比一下使用加权以及不使用加权的区别

```python
tas_anom.sel(time=slice('1960-01',None)).weighted(areacella).mean(dim=('lat','lon')).plot(size=8)
tas_anom.sel(time=slice('1960-01',None)).mean(dim=('lat','lon')).plot()
plt.legend(['weighted','unweighted'])
```

![](https://files.mdnice.com/user/57394/632dfa57-1c8e-456d-a980-305659476827.png)

### 重采样

为了突出全球变暖趋势，最好显示年度数值。这可以通过将数据重新采样到年频率来实现。重采样方法需要一个维度和重采样周期。在本例中，用 `Y` 指定了年频率（参见 pandas 文档中的频率字符串[完整列表](https://pandas.pydata.org/pandas-docs/stable/user_guide/timeseries.html#dateoffset-objects)）。

`resample` 方法返回一个重采样对象，可以对其进行遍历。在本例中，通过指定一个运算符（`mean`），将依次应用于每个重采样周期，在本例中产生一个年度平均值。需要注意的是，必须指定应用 mean 运算符的维度，否则运算符将应用于 lat 和 lon，从而降低结果的维度。这也是最终需要的，但此时保留空间维度是有用的.

```python
tas_anom_yearly = tas_anom.sel(time=slice('1960-01',None)).resample(time='Y').mean(dim='time')
tas_anom_yearly.dims, tas_anom_yearly.shape
```

```
(('time', 'lat', 'lon'), (55, 144, 192))
```

```python
tas_anom_yearly
```

![](https://files.mdnice.com/user/57394/b048bbf4-1c7a-4d9b-8bc1-eccf3f7511c8.png)

从维度大小和形状上看，时间维度被缩短为 55 年

现在，面积加权全球 平均值 显示出明显的长期变暖趋势

```python
tas_anom_yearly.weighted(areacella).mean(dim=('lat','lon')).plot(size=6)
```

![](https://files.mdnice.com/user/57394/e8816ed9-9234-4d25-81ee-b3c95638d49e.png)

由于 `tas_anom_yearly` 仍然具有空间维度，因此现在可以使用`.sel`分别计算南北半球的同一趋势。使用[加权](https://xarray.pydata.org/en/stable/generated/xarray.DataArray.weighted.html)方法对区域进行加权。

在下面的图表中，为了使这些线条显示在同一图表上，必须直接指定 `matplotlib.axes` 对象，以便将其传递给每个图表

```python
plt.figure(dpi=200)
tas_anom_yearly.weighted(areacella).mean(dim=('lat','lon')).plot(size=6, label='Global')
tas_anom_yearly.sel(lat=slice(0,None)).weighted(areacella).mean(dim=('lat','lon')).plot(label='Northern Hemisphere')
tas_anom_yearly.sel(lat=slice(None,0)).weighted(areacella).mean(dim=('lat','lon')).plot(label='Southern Hemisphere')
plt.title('Temperature anomalies from a 1960-1990 climatology')
plt.legend()
```

![](https://files.mdnice.com/user/57394/411c796e-a1fe-438d-b161-dff9fb0b2c80.png)

按半球划分，可以看出两个半球在图示区间的大部分时间是同步的，但在最近几年出现了分化。

### 分组

要想更进一步，更精细地划分纬度趋势，使用 `xarray.groupby_bins` 函数会更容易。调用该函数时，需要输入一个坐标和若干个 `bin`，或者一个指定每个 bin 开始和结束的值数组。

它将返回一个 `groupby` 对象，可以遍历该对象，或者链入一个应用于每个组的函数。

为了理解 `groupby` 在做什么，这里的 `for` 循环正在遍历 `groupby` 对象，它返回一个区间和 `DataArray` 对象的元组。区间和维数及其形状表明，每个区间和维数都只是纬度数据的一个 “切片”。

```python
for i, d in tas_anom_yearly.groupby_bins('lat', bins=10):
    print(i, d.dims, d.shape)
```

![](https://files.mdnice.com/user/57394/f60350c1-ca7a-48d4-95ff-ea3c22e1627b.png)

这个分组的类别是可以自由指定的，也可以下面这样

```python
for i, d in tas_anom_yearly.groupby_bins('lat', bins=[-90,-60,-30,0,30,60,90]):
    print(i, d.dims, d.shape)
```

![](https://files.mdnice.com/user/57394/62f92653-cca8-4e37-a386-1599971f7acd.png)

下图中，同样的 `groupby_bins` 操作并应用了在空间维度` lat` 和 `lon` 上的平均 `mean`，然后绘制成图。`lat_bins` 维度是由 `xarray` 创建的，通过指定该维度为 `hue`，`xarray` 会自动在同一幅图上生成 10 条单独的线，每个 bin 各一条（命令末尾的分号会抑制 matplotlib 库发出的不良信息）。

```python
tas_anom_yearly.groupby_bins('lat', bins=10).mean(dim=('lat','lon')).plot(x='time',hue='lat_bins',size=8)
```

![](https://files.mdnice.com/user/57394/3e5e4f3e-8b66-4fee-9a7a-c7b9149ad780.png)

上图没有使用面积加权平均值，因此不具有科学性，但确实展示了如何将 `groupby` 和 `mean `等命令方法串联起来，以实现复杂的计算和简洁的绘图。

应用面积加权则要复杂一些，因为目前不可能直接将` groupby `和` weighted `方法串联起来。可以通过指定一个函数来计算加权平均值，并将其应用到 `groupby` 的结果中。

```python
def weighted_mean(d):
    return d.weighted(areacella).mean(dim=('lat','lon'))

tas_anom_yearly.groupby_bins('lat', bins=10).apply(weighted_mean).plot(x='time',hue='lat_bins',size=8)
```

![](https://files.mdnice.com/user/57394/63e42c48-ec13-4eb5-84e5-171cea264d8b.png)

按纬度精细分组显示，时间序列末期异常值的快速增加主要是由于北部高纬度地区的巨大变化。

xarray 有一些特殊的虚拟时间坐标。`time.season` 就是其中之一。下面将计算每个地点的 `tas` 季节平均值，并通过为 `plot` 指定一个 `col` 坐标选项，将所有数据绘制在一个 `FacetGrid` 中。

```python
tas.groupby('time.season').mean(dim='time').plot(col='season', col_wrap=2)
```

![](https://files.mdnice.com/user/57394/45e03c8f-efe1-4747-8f7c-588b2a84729b.png)

类似的还有`time.year`,`time.month`等等,这些方法在计算数据的 `Seasonal Averages` 方面非常有效

```python
tas.groupby('time.month').mean(dim='time').plot(col='month', col_wrap=3,cmap="RdBu_r")
```

![](https://files.mdnice.com/user/57394/7b00c540-142b-4dc0-aa20-f2ffe647584f.jpg)

## 1.7 掩膜

xarray 支持使用 `.where` 运算指令。这可以用来掩膜一个`数据数组本身、它的坐标或另一个具有匹配坐标的`数据数组。

你可以将它理解为：将指定的区域设置为nan或者miss value，在绘图时他不再显示。

或者理解为ps中的蒙版功能

导入所需程序库

```python
import xarray as xr
import matplotlib.pyplot as plt
%matplotlib inline
```

打开地表气温数据集，指定 `tas` 指向 xarray `Dataset` `ds` 中的数据变量 `tas`,还是之前的数据

```python
ds = xr.open_dataset(r'I:/tas_Amon_ACCESS-CM2_historical_r1i1p1f1_gn_185001-201412.nc')
tas = ds.tas
tas
```

![](https://files.mdnice.com/user/57394/3f9a427c-b4f0-492c-859f-1ae04d4b7637.png)

作为第一个非常简单的例子，将 `tas` 与它自己进行掩膜。为了清楚起见，定义了一个变量 `tas0`，它是 `tas` 的第一个时间片。然后用 `tas0` 屏蔽自身，只绘制 270K - 295K 之间的温度。

```python
tas0 = tas.isel(time=0)
tas0.where(tas0>270).where(tas0<295).plot(size=6)
```

![](https://files.mdnice.com/user/57394/4c70b16e-e4df-49fe-b913-b1e5c15fceed.png)

这样就掩膜成功了，是不是非常简单

掩膜可以应用于 `tas``DataArray` 中的任何时间，甚至整个数组。为了展示其工作原理，`tas0` 被用作`tas`中不同时间点的掩膜标准。色条显示绘制的数据包含掩膜范围之外的值，因为掩膜是基于不同时间点的标准。

```python
tas.where(tas0>270).where(tas0<295).isel(time=300).plot(size=6)
```

![](https://files.mdnice.com/user/57394/58939ded-2982-41d8-acf8-a6b1cee8f17f.png)

坐标也可以用来屏蔽。这不是一个非常有用的示例，但它清楚地显示了正在发生的事情。

这与使用 `sel` 不同，因为数据保留了相同的尺寸，但在屏蔽区域填充了缺失值。它还显示了 `where` 可以接受第二个参数，如果提供了这个参数，它就会被用作屏蔽区域的填充值。

下面的第一幅图中，`where`用常数`240`填充了掩膜区域，第二幅图中，`where`用不同于`tas`的时间片填充了掩膜区域

```python
fig, axes = plt.subplots(ncols=2,figsize=(12,3),dpi=200)
tas0.where(tas0.lat>25, 240).plot(ax=axes[0])
tas0.where(tas0.lat>25, tas.isel(time=6)).plot(ax=axes[1])
```

![](https://files.mdnice.com/user/57394/65c948ae-4380-40bb-bb44-f372a6613d29.png)

可以用另一个不同的 数据数组 来掩膜一个 已经存在的数据数组。在包含近地面气温数据的同一个集合中，还有一个包含陆地表面纬度数据的 netCDF 文件。变量名为 `sftlf`，难以键入和理解，因此将其分配给 `landfrac`。请注意，该变量是直接从 `open_dataset` 调用中引用的。

```python
landfrac = xr.open_dataset(r'I:/sftlf_fx_ACCESS-CM2_historical_r1i1p1f1_gn.nc').sftlf
landfrac.plot()
```

![](https://files.mdnice.com/user/57394/c5a2a8c2-5583-4d95-8062-2345059e8ff0.png)

海洋是陆地面积分数为零的地方，因此可用于掩盖数据，只计算陆地（或海洋）上的指标

```python
tas.isel(time=0).where(landfrac>0).plot(size=8)
```

![](https://files.mdnice.com/user/57394/8475d325-aa5d-46aa-b333-f08abcaac77f.png)

计算气候态异常值

```python
tas_clim = tas.sel(time=slice('1960-01','1989-12')).mean(dim='time')
tas_anom = (tas - tas_clim)
tas_anom_yearly = tas_anom.sel(time=slice('1960-01',None)).resample(time='Y').mean(dim='time')
```

也像以前一样，按年份计算平均反常值并对所有点求取平均值，但可以使用 `where` 分别对陆地和海洋进行计算.同时，读取网格加权的数据

```python
areacella = xr.open_dataset('I:/areacella_fx_ACCESS-CM2_historical_r1i1p1f1_gn.nc').areacella
areacella
```

![](https://files.mdnice.com/user/57394/477db459-8d82-49cb-986a-0ca553d53b4b.png)

现在，使用 `where` 绘制陆地、海洋和全球的面积加权异常值。

```python
plt.figure(dpi=200)
tas_anom_yearly.where(landfrac>0).weighted(areacella).mean(dim=('lat','lon')).plot(size=8, label='Land only')
tas_anom_yearly.where(landfrac==0).weighted(areacella).mean(dim=('lat','lon')).plot(label='Ocean only')
tas_anom_yearly.mean(dim=('lat','lon')).plot(label='Global')
plt.legend()
```

![](https://files.mdnice.com/user/57394/68dd9b9c-9aa8-496d-aae3-22056447fc76.png)

> https://docs.xarray.dev/en/latest/user-guide/groupby.html
>
> https://docs.xarray.dev/en/latest/user-guide/time-series.html
>
> https://docs.xarray.dev/en/latest/user-guide/weather-climate.html
{% endraw %}
