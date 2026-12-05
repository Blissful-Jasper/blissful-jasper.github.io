---
layout: post
title: "NCL ｜ Nan 值 处理 ｜ 缺测值 插值"
date: 2026-06-17
categories: [数据处理与工具]
tags: ["NCL", "降水"]
excerpt: "最近，由于研究方向的原因，我疯狂钻研了一波NCL脚本。特别是在傅里叶分解过程中，异常值或缺测值引起的数据处理异常，让我颇为头疼。 经过大量摸索，我对异常值或缺测值的处理有了更深刻的理解。这里简单记录一下在处理NetCDF数据中的异常值、NaN值或缺测值时的一些方法。其实，归根结底就是进行插值。相比p…"
---
{% raw %}
## 经典废话：写在前面

最近，由于研究方向的原因，我疯狂钻研了一波NCL脚本。特别是在傅里叶分解过程中，异常值或缺测值引起的数据处理异常，让我颇为头疼。

经过大量摸索，我对异常值或缺测值的处理有了更深刻的理解。这里简单记录一下在处理NetCDF数据中的异常值、NaN值或缺测值时的一些方法。其实，归根结底就是进行插值。相比`python`和`matlab`，`NCL`对于上述异常的处理还是挺有意思的。

这段摸索让我感受对NCL一些命令的应用达到一段小高潮，感觉自己对于NCL处理数据已经入门了，当然对于NCL绘图还是一窍不通。。anyway，希望对同样刚刚接触NCL脚本的朋友有所帮助。

由于涉及到我的一部分研究内容，我就不放全部的代码了，简单来阐述遇到的问题以及处理办法吧

## 遇到的问题

在处理降水GPCP的daily资料时，发现其数据本身存在一些异常数据，比如说部分格点降水率的数值大小达到了$$e^{36}$$，这明显扯淡吗，而且这个降水率单位还是 $$mm/hour$$，哪里有这么夸张的数值。

但是我在刚开始处理的时候没有注意到这个问题，只是发现经过脚本最后得到的信号的最小最大值都是0，下面来描述一下是怎么发现问题的：

1、由于基于脚本处理得到的数据最小最大值都是0，我就往前追溯，是啥原因导致的，接着就发现在计算`anomaly`和气候态数据时，其最大/最小值的量级也是在  $$e^{33}$$~$$e^{36}$$。到这里，只能判断出在计算`anomaly`和`climatology`的时候数据量级也是出了问题。

2、本来我以为出现这种异常量级的原因是由于数据里面有`Nan`值导致的，于是想来判断一些数据里面是否含有`Nan值`；由于不熟悉`NCL`统计`Nan`值的脚本，所以我这里先在`python`里使用命令
`
np.sum(np.isnan(data))
`
来检查数据里面是不是存在nan值，结果发现数量为0，说明没有`Nan`值。

3、这时候我又查看了一些其降水率数据，发现在Attributes里面人家写了`valid_range:    [  0. 100.]`

```python
Attributes:
    CDI:            Climate Data Interface version 1.9.8 (https://mpimet.mpg....
    Conventions:    CF-1.6
    history:        Wed May 15 19:39:40 2024: cdo setgrid,mygrid GPCP_data_19...
    long_name:      NOAA Climate Data Record (CDR) of Daily GPCP Satellite-Ga...
    standard_name:  lwe_precipitation_rate
    units:          mm/day
    valid_range:    [  0. 100.]
    cell_methods:   area: mean time: mean
    CDO:            Climate Data Operators version 1.9.8 (https://mpimet.mpg....
```

于是，我这里来检测一些数据的最大值：`data.max()`或者`np.nanmax(precip.data)`,发现：

```python
xarray.Dataset>
Dimensions:        ()
Data variables:
    precipitation  float64 9.969e+36
```

破案了，原始数据里面存在一些无效数据，好嘛。这个原因使得后面计算`anomaly`和`climatology`的量级也伴随出了问题，导致最后进行傅里叶分解的结果出了问题。。。。

## 解决办法

知道了问题来源，下面就好解决了

### 数据中含有量级过大的异常值

既然原因是由于格点数据的异常造成，那么将这些异常数据设为Nan值再进行插值就好了。在python里面很容易实现，

```python
path = r"./test_data.nc"

data = xr.open_dataset(path)

# 设置异常值阈值，任何超过这个值的将被视为异常值
threshold = 200

# 检查并处理无效值和异常值
ds = data.where((np.isfinite(data)) & (np.abs(data) < threshold), np.nan)

ds.min()
ds.max()
ds = ds.interpolate_na(dim="time", method="linear")
np.sum(np.isnan(ds.precipitation))
```

当然，上面是python的方法，处理好的数据还得送回NCL里面很麻烦，肯定不如直接一次性到NCL里面解决。

下面是NCL的脚本

- 设置一个阈值，将大于阈值的数据设置为缺测值
- 使用泊松函数将缺测值进行插值
- 检查插值后的数据

```bash
printMinMax(data,False)
threshold=200
data@_FillValue = 1e20
data= where(data.gt.threshold, data@_FillValue, data)
is_cyclic = True
nscan     = 1500
eps       = 1.e-2
relc      = 0.6
opt       = 0
poisson_grid_fill( data, is_cyclic, guess, nscan, eps, relc, opt)
print(all(.not.ismissing(data)))
printMinMax(data,False)
```

好了，通过插值得到的`anomaly`和`climatology`和后续的处理的数据都是正常的

### 原始数据中含有Nan值

还有一种情况也会使得傅里叶分解出现问题，就是数据里面没有量级异常大的数据，但是本身还有`Nan值`.下面处理也是类似的逻辑，将Nan值替换为缺测值，然后再进行插值

```bash
print(all(.not.ismissing(data)))
printMinMax(data,False)
data@_FillValue = 1e20
if (any(isnan_ieee(data))) then
  replace_ieeenan (data, data@_FillValue, 0)
end if
is_cyclic = True
nscan     = 1500
eps       = 1.e-2
relc      = 0.6
opt       = 0
poisson_grid_fill( data, is_cyclic, guess, nscan, eps, relc, opt)
print(all(.not.ismissing(data)))
printMinMax(data,False)
```

总的来说，NCL里面关于缺测值的设置还是挺有意思，包括`poisson_grid_fill`插值的方法，应该用的内插，具体和python的插值对比我没有细究；在有效数据所限定的区域中，`poisson_grid_fill`这个函数效果还不错。

包括NCL的官网也给出了插值的效果和一些示例代码，调用起来很方便。。

![grid_fill_1_lg](https://files.mdnice.com/user/57394/a280a591-dfc4-47e2-b11c-818bd0c88310.png)

> https://www.ncl.ucar.edu/Document/Functions/Built-in/poisson_grid_fill.shtml
>
> https://www.ncl.ucar.edu/Applications/grid_fill.shtml
{% endraw %}
