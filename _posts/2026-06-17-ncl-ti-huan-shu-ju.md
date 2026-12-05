---
layout: post
title: "NCL ｜ 替换数据"
date: 2026-06-17
categories: [数据处理与工具]
tags: ["NCL"]
excerpt: "最近，我开始用WRF（Weather Research and Forecasting）做一些敏感性实验，尝试修改输入场或者边界条件，看看运行结果会不会有变化。对于数据的修改，之前我通过WRF自带的tools实现过类似的功能：readwrfnc.f90. 原本，我是想用Python来实现的。然而，P…"
---
{% raw %}
## 写在前面

最近，我开始用WRF（Weather Research and Forecasting）做一些敏感性实验，尝试修改输入场或者边界条件，看看运行结果会不会有变化。对于数据的修改，之前我通过WRF自带的tools实现过类似的功能：[read_wrf_nc.f90](https://mp.weixin.qq.com/s?__biz=MzUxMzg4NjQ2NA==&mid=2247486325&idx=2&sn=4dede390b5e27b47adcc17e63bdc0f40&chksm=f94f1b1ace38920c1ae386e3d747e5006a8b03c9d60ad180360e95c8c12a3be5ede74477e9a1&token=1065084817&lang=zh_CN#rd). 原本，我是想用Python来实现的。然而，Python重新保存输出的数据时，`netcdf`里的一些信息会莫名其妙地变了样，导致WRF根本识别不出原本nc文件中的一些信息。折腾了几次都没成功，我决定换个思路。于是，发现`NCL（NCAR Command Language）`不愧是气象界的瑞士军刀，用它实现上述需求不仅轻松，还非常方便。

于是，我简单学了一下NCL的数据读取、替换、保存的语法，并记录下来，方便以后再用。

## 使用NCL工具替换netcdf文件中的数据

- 在原始的 NetCDF 文件中修改并保存更改，您可以简单地使用 "w" 模式打开该文件，并将修改后的变量重新写入该文件。

## Example 1：修改`landuse`变量

- 在所有时间步长（第一个维度用冒号表示）和网格点范围为63:64（第二个维度）以及83:84（第三个维度）的值设为7

```python
a = addfile("./geo_em.d01.nc",”w”)
var= a->LANDUSE
var(:,63:64,83:84) = 7
var(:,62,84) = 7
a->LANDUSE = var
```

![](https://s2.loli.net/2024/02/22/eHoXf3xQgRCuTzF.png)

## Example 2：将`sst`全部加上1

- 1.在当前目录中，找到所有以`met_em.d01`开头的文件
- 2.每个找到的文件，打开并读取其中的`SST`变量
- 3.将`SST`变量中的每个值都增加1度
- 4.将修改后的`SST`变量写回到相应的文件中

```python
begin
    DATADir = "./"
    FILES = systemfunc (" ls -1 " + DATADir + "met_em.d01* ")
    numFILES = dimsizes(FILES)
    do i=0,numFILES-1
    a = addfile(FILES(i),"w")
    sst = a->SST ; read the field
    sst = sst + 1 ; change the entire field
    a->SST = sst ; write the field back to the file
    end do
end
```

## Example 3:如何创建一个`netcdf`文件

- 这段NCL代码的目的是创建一个新的NetCDF文件，用于存储特定日期（1993-08-20）的每日最高气温（T2）的数据，并将其限定为陆地区域

```python
begin
    out = addfile("t2_dailymax_1993-08-20.nc","c") ; Create new netCDF file
    filedimdef(out,"Time",-1,True)                 ; Make Time unlimited
    a = addfile(”wrfout_d01_1993-08-20_00:00:00.nc","r”) ;File has 24 time steps
    fileattdef(out,a) ; Transfer attributes to new file
    t = a->T2-273.15
    landmask = a->LANDMASK(0,:,:)
    lat = a->XLAT(0,:,:)
    lon = a->XLONG(0,:,:)
    times = a->Times(0,0:9)
    tland = mask(t,landmask,1) ; Mask out the ocean
    tmax = dim_max_n(t,0) ; Daily max
    tlandmax = dim_max_n(tland,0) ; Daily max with ocean masked out
    ; Write attributes for the variable
    tlandmaxday!0 = "Time"
    tlandmaxday!1 = "south_north"
    tlandmaxday!2 = "west_east"
    tlandmaxday@units = "C"
    tlandmaxday@coordinates = "XLONG XLAT"
    tlandmaxday@description = "DAILY MAX TEMP at 2 M (masked)”
    ; Write out data
    out->XLAT = lat
    out->XLONG = lon
    out->LANDMASK = landmask
    out->T2MAX = tlandmaxday
```

由于很多ncl的语法我不是很清楚，所以为了快速了解每一句代码的意思，直接用gpt来解释每一句的含义

```python
out = addfile("t2_dailymax_1993-08-20.nc","c") ; Create new netCDF file
```

- 这一行代码创建了一个 NetCDF 文件对象 out，文件名为 "t2_dailymax_1993-08-20.nc"，模式为 "c"，表示创建新文件。

```python
filedimdef(out,"Time",-1,True) ; Make Time unlimited
```

- 这一行代码将新文件 out 中的维度 "Time" 设置为无限维度，使得在该维度上可以存储可变数量的时间步长。

```python
a = addfile("wrfout_d01_1993-08-20_00:00:00.nc","r") ;File has 24 time steps
```

- 这一行代码打开了一个现有的 NetCDF 文件对象 a，文件名为 "wrfout_d01_1993-08-20_00:00:00.nc"，模式为 "r"，表示只读。

```python
fileattdef(out,a) ; Transfer attributes to new file
```

- 这一行代码将文件 a 中的所有属性转移到新创建的文件 out 中。

```python
t = a->T2-273.15
```

- 这一行代码从文件 a 中获取变量 "T2"，然后将其转换为摄氏度（减去 273.15 度）并将结果赋值给变量 t。

```python
landmask = a->LANDMASK(0,:,:)
```

- 这一行代码从文件 a 中获取变量 "LANDMASK"，并选择第一个时间步长的数据，然后将结果赋值给变量 landmask。

```python
lat = a->XLAT(0,:,:)
lon = a->XLONG(0,:,:)
```

- 这两行代码分别从文件 a 中获取 "XLAT" 和 "XLONG" 变量的第一个时间步长的数据，并将结果赋值给变量 lat 和 lon。

```python
times = a->Times(0,0:9)
```

- 这一行代码从文件 a 中获取变量 "Times" 的第一个时间步长的数据，并选择索引从 0 到 9 的字符，然后将结果赋值给变量 times。

```python
tland = mask(t,landmask,1) ; Mask out the ocean
```

- 这一行代码将变量 t 中的数据根据 landmask 变量（陆地掩码）进行屏蔽，将海洋部分排除在外，并将结果赋值给变量 tland。

- 原理ncl里的掩膜和python里面的差不多，不过感觉好像更简单一点

```python
tmax = dim_max_n(t,0) ; Daily max
```

- 这一行代码计算变量 t 在第一个维度（时间维度）上的最大值，并将结果赋值给变量 tmax，表示每天的最高温度。

```python
tlandmax = dim_max_n(tland,0) ; Daily max with ocean masked out
```

- 这一行代码计算变量 tland 在第一个维度（时间维度）上的最大值，并将结果赋值给变量 tlandmax，表示每天排除海洋后的最高温度。

```python
; Write attributes for the variable
tlandmaxday!0 = "Time"
tlandmaxday!1 = "south_north"
tlandmaxday!2 = "west_east"
tlandmaxday@units = "C"
tlandmaxday@coordinates = "XLONG XLAT"
tlandmaxday@description = "DAILY MAX TEMP at 2 M (masked)”
```

- 这几行代码设置了变量 tlandmaxday 的属性，包括维度、单位、坐标和描述信息。

```python
; Write out data
out->XLAT = lat
out->XLONG = lon
out->LANDMASK = landmask
out->T2MAX = tlandmaxday
```

- 这几行代码将经纬度数据 lat 和 lon、陆地掩码 landmask，以及每日最高温度数据 tlandmaxday 分别写入新创建的 NetCDF 文件 out 中的相应变量。

## Tips

其中，对于土地利用类型，需要注意的是：

```bash
num_land_cat     = 21,     ! number of land categories in input data.
                24 - for USGS (default); 
                20 for MODIS
                28 - for USGS if including lake category
                21 - for MODIS if including lake category (default since 3.8)
				40 - for NCLD
```

在 MODIS 土地利用数据，对于这个数据集，**17表示水体**。

而在USGS 土地利用数据，对于这个数据集，**16表示水体**。

## Test for a netcdf file

以下是对于自己的数据一个测试：

```bash

; 打开原始文件进行读写，使用 "w" 模式

a = addfile("./geo_em.d01.nc", "w")

; 从原始文件中获取 LU_INDEX 变量

var = a->LU_INDEX

; 将 LU_INDEX 变量的值修改为 17

var(:,:,:) = 17

; 将修改后的 LU_INDEX 变量写入原始的 NetCDF 文件中
a->LU_INDEX = var

; 关闭文件
delete(a)
```

![](https://s2.loli.net/2024/02/22/6cUxInmVMX495ef.png)

后续放到WRF里面是可以正常读取信息也不存在报错的，又学会一招

> ncl 官网，包含许多示例 ：http://www.ncl.ucar.edu
>
> WRF-namelist参数说明： https://github.com/wrf-model/WRF/blob/master/run/README.namelist
>
> NCL风格的python版本替代：https://geocat-examples.readthedocs.io/en/latest/gallery/index.html
{% endraw %}
