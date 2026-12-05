---
layout: post
title: "Python ｜ 海洋气象 ｜ Xarray ｜ 数据批量读取与保存 04"
date: 2026-06-17
categories: [数据处理与工具]
tags: ["Python"]
excerpt: "在CMIP系列的许多model中，大型数据集被分散到多个文件中，因此不会出现单个文件过大的情况，而且无需读取整个数据集，对数据的子集进行操作也更加容易。 xarray 可以使用 openmfdataset 命令将多个文件作为一个 xarray Dataset 打开。你可以向它传递一个要打开的文件列表…"
---
{% raw %}
## 数据批量读取

在CMIP系列的许多model中，大型数据集被分散到多个文件中，因此不会出现单个文件过大的情况，而且无需读取整个数据集，对数据的子集进行操作也更加容易。

- xarray 可以使用 `open_mfdataset` 命令将多个文件作为一个 xarray `Dataset` 打开。你可以向它传递一个要打开的文件列表，或者一个与所需文件匹配的通配符字符串。

这很有用，因为它可以跳过创建中间数据集（即现有数据的聚合）这一浪费的步骤。只需加载所有数据并选择出所需内容即可。

老样子，导入需要的工具库

```python
import xarray as xr
%matplotlib inline
```

这里我们直接通过访问远程存储的nc文件进行示范,这里访问方式为：**opendap**，所以有必要传递一共**url**列表

下面将根据连接到前缀的单个文件名创建 url 列表。

```python
files = ['tas_day_ACCESS-CM2_historical_r1i1p1f1_gn_18500101-18991231.nc',	 
        'tas_day_ACCESS-CM2_historical_r1i1p1f1_gn_19000101-19491231.nc',
        'tas_day_ACCESS-CM2_historical_r1i1p1f1_gn_19500101-19991231.nc',
        'tas_day_ACCESS-CM2_historical_r1i1p1f1_gn_20000101-20141231.nc']
prefix = 'https://thredds.nci.org.au/thredds/dodsC/fs38/publications/CMIP6/CMIP/CSIRO-ARCCSS/ACCESS-CM2/historical/r1i1p1f1/day/tas/gn/v20191108/'
urls = [prefix+file for file in files]
urls

```

![](https://files.mdnice.com/user/57394/9219febf-7f7d-4f0a-b111-d13b31fab205.png)

然后将该列表传递给`open_mfdataset`。

```python
ds = xr.open_mfdataset(urls)
```

![](https://files.mdnice.com/user/57394/6c6a8888-84c0-46c7-ad72-0ba7bfc4c3a1.png)

生成的数据集相当大，nbytes 属性以字节为单位给出了数据集的大小。在本例中，数据集超过 3GB。tas 变量有 27393 个日时间步长。加载数据集并不需要很长时间，因为它只是元数据，但加载底层数据可能会很耗时，这取决于需要读取多少数据。

可以看出来我这里读了将近40s才结束

```python
ds.nbytes/1000**3
```

![](https://files.mdnice.com/user/57394/c6643879-e05e-406a-826f-9d992c45f47f.png)

```python
ds
```

![](https://files.mdnice.com/user/57394/dad1de5f-89fe-4bf9-a4a0-fe3d9f9a14fd.png)

还请注意数据变量部分的额外信息

**dask.array<shape=(60265, 144, 192), chunksize=(18262, 144, 192)>**`

Dask 超出了本介绍的范围，但 xarray 为数据变量分配了一个 dask chunking，因为它们被分割到不同的文件中。其中，时间 维度被分为三个，每个文件有18262个值。

无论采用哪种分块方式，在操作和计算时，都可以将该数据集当作单个文件来使用。

现在可以使用 `sel` 指定一个包含南京的空间子集

```python
tas_aus = ds.tas.sel(lat=slice(30,40), lon=slice(110,120))
tas_aus
```

![](https://files.mdnice.com/user/57394/d3d65192-16de-4995-8616-1388dfb12542.png)

绘制第一个时间点，确认正确无误

```python
tas_aus.isel(time=0).plot(size=6)
```

![](https://files.mdnice.com/user/57394/c8bf6d28-b201-42c6-8bf3-9f5d65057bb4.png)

可以发现，区域是正确的。现在可以进行任何计算，例如分析空间、时间、季节的变化.

## 数据保存

xarray 支持将数据保存为多种格式，但本系列只涉及将数据保存为 netCDF 文件。

保存数据最常见的使用模式是从 netCDF 文件中读取数据，以某种方式对其进行处理或分析，然后再次写出。

了解更多信息，请参阅有关[读取和写入文件]的 xarray 文档 (http://xarray.pydata.org/en/stable/io.html)

```python
import xarray as xr
```

加载之前使用过的地表气温数据集

```python
ds = xr.open_dataset(r'I:/tas_Amon_ACCESS-CM2_historical_r1i1p1f1_gn_185001-201412.nc')
tas = ds.tas
tas
```

![](https://files.mdnice.com/user/57394/f29f95ba-0a5e-4010-98ff-a84bf4b5275b.png)

```python
ds
```

![](https://files.mdnice.com/user/57394/55e45707-7539-4918-9dd1-693311a7d751.png)

由于 xarray 会将所有元数据和坐标保存在数据集对象中，因此将其写回 netCDF 文件非常简单。要将数据集保存到本地文件，请调用 `to_netcdf` 方法并提供文件名

```python
ds.to_netcdf('I://ds.nc')
```

就是这样非常容易。保存的文件可以重新读入一个新变量 `ds_local` 中，元数据显示它是相同的。

```python
ds_local = xr.open_dataset('I://ds.nc')
ds_local
```

![](https://files.mdnice.com/user/57394/08ddeed0-c31b-4882-bd11-a9af76b5ff52.png)

有一个运算指令 `identical` 可以比较数据集，如果相同则返回 `True`。运行该运算符后，可以来检查 `ds` 和 `ds_local` 是否相同。

```python
ds.identical(ds_local)
```

![](https://files.mdnice.com/user/57394/d172d607-67f4-4b57-aebc-55b90e3c07f8.png)

同样的命令，对于`Dataarray`也是满足的,这里不再赘述。

如果想要保存的新数据集里面包含计算结果，也是同样的过程。以地表空气温度数据 `tas` 为例，计算出 30 年的气候，并保存在 `tas_clim` 变量中

```python
tas_clim = tas.sel(time=slice('1960-01','1989-12')).mean(dim='time')
tas_clim
```

![](https://files.mdnice.com/user/57394/43f2678b-0cf9-47d5-ab26-f7ac2a954fe6.png)

现在，这将被保存到 netCDF 文件 `tas_clim.nc` 中。请注意，这是明确调用 `to_dataset` ，以便在将 `DataArray` 转换为 `Dataset` 时为其指定新名称

```python
tas_clim.to_dataset(name='tas_climatology').to_netcdf('I://tas_clim.nc')
```

再次打开数据，在此过程中覆盖 `tas_clim` 变量，数据变量现在如预期般命名为 `tas_climatology`。如果没有定义名称，则会使用原始 `DataArray` 中的名称，即`tas`。

```python
tas_clim = xr.open_dataset('I://tas_clim.nc')
tas_clim
```

![](https://files.mdnice.com/user/57394/7546631e-dd07-432e-849d-c85a1c25b749.png)

可以发现变量的名称已经变为了**tas_climatology**

当 xarray 打开一个 netCDF 文件时，一些元数据会被保存在一个名为 编码(encoding) 的特殊 字典(dict) 中。当 xarray 将数据集写入 netCDF 文件时，会在写入之前对数据进行编码。数据集 有一个 编码 属性，所有变量和坐标都有自己的 编码 属性：

```python
ds.encoding
```

![](https://files.mdnice.com/user/57394/79fca1e4-f7e2-41af-82ab-06f04afef9a7.png)

```python
tas.encoding
```

![](https://files.mdnice.com/user/57394/37e5f6aa-68d3-4ad4-9543-b3b97ae41d0f.png)

时间坐标的 `encoding` ，`dict` 尤为有趣，因为 netCDF 文件中的 `calendar` 和 `units` 属性就存储在这里。打开 netCDF 文件时，这些属性将用于把时间变量（只是一个数字数组）转换成 python `DateTime` 对象。当数据写回文件时，这一步骤必须反向进行

```python
ds.time.encoding
```

![](https://files.mdnice.com/user/57394/c8eecd3e-8d86-4657-893c-28e8b12a9f0b.png)

netCDF4 文件支持无损压缩。这可以大大减小 netCDF 文件的大小，但其使用方式仍与未压缩的 netCDF 文件相同。有关 netCDF 压缩的更多详情，请参阅 (http://climate-cms.wikis.unsw.edu.au/NetCDF_Compression_Tools)。

在将数据保存到 netCDF 文件时启用文件内压缩，可通过在 编码 中添加适当的键/值对来实现。编码 可以在写入文件前在对象中更新，也可以在 `to_netcdf `方法中添加 编码 参数。后一种方法在下面的 `tas``DataArray` 中显示。只需指定 `zlib` 即可，它将使用默认压缩级别 `complevel` 。

```python
tas.to_netcdf('I://tas_compressed.nc', encoding=tas.encoding.update({'zlib': True, 'complevel': 4}))
```

重新读取压缩后的数据显示，压缩是无损的，数据没有变化

```python
tas.identical(xr.open_dataset('I://tas_compressed.nc').tas)
```

![](https://files.mdnice.com/user/57394/0e278baf-8ba3-49b4-a370-7a3019eb40ac.png)

同样的 `encoding` 选项也适用于 `Dataset`对象

```python
ds.to_netcdf('I://ds_compressed.nc', encoding=ds.encoding.update({'zlib': True, 'complevel': 4}))
```

同样可以进行对比压缩前后的数据差异，显示为:**True**

```python
ds.identical(xr.open_dataset('I://ds_compressed.nc'))
```

![](https://files.mdnice.com/user/57394/bdbc5ab9-c291-4986-876c-61dc3933e800.png)

## 总结

差不多到这结束了，如果想要获取 **.ipynb** 自己运行体验的话，可以在后台回复关键词：**xarray**，或者直接进入github网址：
- https://github.com/Blissful-Jasper/jianpu_record

有两个版本，一个是单纯的 **.ipynb** 文件，完全可以换成自己的nc文件进行测试

如果需要我使用的数据，我放在了百度网盘里，同样回复关键词可以获取。
{% endraw %}
