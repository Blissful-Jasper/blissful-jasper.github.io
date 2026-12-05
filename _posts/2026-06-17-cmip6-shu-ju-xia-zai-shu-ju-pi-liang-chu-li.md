---
layout: post
title: "CMIP6 ｜ 数据下载 ｜ 数据批量处理"
date: 2026-06-17
categories: [数据处理与工具]
tags: ["CMIP6"]
excerpt: "整理了相关cmip6数据的批量处理代码，基于Linux 系统，以下是使用前提 已经安装了cdo 与 ncl 熟悉一定的shell脚本 如何基于Linux-wget | python | matlab 实现cmip6数据的下载 cdo常用命令手册： https://density.lanzouj.co…"
---
{% raw %}
## 写在前面

整理了相关cmip6数据的批量处理代码，基于Linux 系统，以下是使用前提

- 已经安装了cdo 与 ncl
- 熟悉一定的shell脚本 

## cmip6 数据下载方法

[如何基于Linux-wget | python | matlab 实现cmip6数据的下载](https://mp.weixin.qq.com/s?__biz=MzUxMzg4NjQ2NA==&mid=2247485601&idx=1&sn=79ff14340447a02fc7b00e265238bbcd&chksm=f94f18cece3891d8ed45db34b278ab5e47db756291a4db1fc07fe4d2d8025404daaa0809d03c&token=1204092576&lang=zh_CN#rd)

## cdo 常用命令

cdo常用命令手册：
- https://density.lanzouj.com/iHdgGwqtkah

cdo官网手册：
- https://density.lanzouj.com/iPH7Ywquteb

[cdo-相关的推送](https://mp.weixin.qq.com/mp/appmsgalbum?__biz=MzUxMzg4NjQ2NA==&action=getalbum&album_id=3451389375882330114&scene=173&subscene=&sessionid=svr_eb7afceddf5&enterid=1723448511&from_msgid=2247488022&from_itemidx=1&count=3&nolastread=1#wechat_redirect)

处理cmip6数据中会频繁用到的命令

### 插值

- 这里使用的质量守恒插值的方法，将输入的nc数据插值为2x2的空间分辨率，即经度为180个间隔，纬度为91个间隔

```python
cdo remapcon,r180x91 "input_2000-2009.nc" "output_2000-2009_interpolated.nc"
```

### 截取时间范围的数据，这里以截取在2000年-2009年的数据为例

```python
cdo  -selyear,2000/2009 "input.nc" "output_2000-2009_slice.nc"
```

或者说想要截取每个月份中的1-30天，相关命令为：

```python
cdo -selday,1/30 "input.nc" "output_slice.nc"

```

### 合并多个nc文件

对于cmip6的某些模式数据，它是根据不同的时间分为存储的，比如说一年一个nc文件，这时候我们可以使用cdo的命令将其根据时间维度的顺序进行合并：

```python
cdo mergetime "file1.nc" "file2.nc" "file3.nc" "output.nc"
```

### 删除指定月份、指定天，比如说删除数据中2月的29天、30天

```python
cdo  -delete,month=2,day=29,30 "$nc_file" "$output_file"
```

以下是公众号推送过的相关内容：

## 处理月资料

- [如何批量对于cmip6-monthly数据进行时间范围的截取，插值](https://mp.weixin.qq.com/s?__biz=MzUxMzg4NjQ2NA==&mid=2247488022&idx=1&sn=a5cfc3f312c54dfbfd7385f5c3c367d1&chksm=f94f0279ce388b6f41ffe06e1fe95ff6902bab05532df96e6ec75ce9b8f84dc20752dc915c9b#rd)

## 处理日资料

相比monthly 资料，daily资料更麻烦一点，比如说不同model定义一年的长度不同，这就需要进行统一

- [如何批量对于cmip6-dailyly数据进行时间范围的统一](https://mp.weixin.qq.com/s?__biz=MzUxMzg4NjQ2NA==&mid=2247487693&idx=1&sn=69fa7a913cc008779f1138906577ce01&chksm=f94f00a2ce3889b447c06fb6ac43baf51042f83f827c5b2d7ebc3c397a78dbe6419403296c2e&scene=178&cur_album_id=3451389375882330114#rd)

- [如何批量修改cmip6-daily数据时间的日历格式](https://mp.weixin.qq.com/s?__biz=MzUxMzg4NjQ2NA==&mid=2247486263&idx=1&sn=4546b49f3d653d5c61ec379488da0a6c&chksm=f94f1b58ce38924e2dc61064cefb043c59980236fec7fe89d60ef67a28d76abbab6cf2270c0e&scene=178&cur_album_id=3451389375882330114#rd)

- [如何批量对于cmip6-daily资料进行时空滤波-以滤出Kelvin波为例](https://github.com/Blissful-Jasper/cmip6_data_preprocess/blob/master/python_wk_filter.py)
{% endraw %}
