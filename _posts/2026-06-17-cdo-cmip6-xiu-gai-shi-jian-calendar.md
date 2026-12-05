---
layout: post
title: "cdo ｜ CMIP6 ｜ 修改时间 ｜ calendar"
date: 2026-06-17
categories: [数据处理与工具]
tags: ["CDO", "降水"]
excerpt: "使用ncl脚本时出现警告：dayofyear: illegal calendar = 'prolepticgregorian',之前一直是用python写代码，对于ncl的不太熟悉 其原因是读取的降水nc文件是我手动合并生成，所以时间的calendar不是很标准，数据信息如下所示，可以发现Calen…"
---
{% raw %}
## 问题

- 使用ncl脚本时出现警告：`day_of_year: illegal calendar = 'proleptic_gregorian'`,之前一直是用python写代码，对于ncl的不太熟悉

其原因是读取的降水nc文件是我手动合并生成，所以时间的calendar不是很标准，数据信息如下所示，可以发现`Calendar`是`proleptic_gregorian`，这个日历不被ncl脚本所识别。

![合成nc时间calendar](https://files.mdnice.com/user/57394/0e20c92e-b626-40d4-a2dc-2ce415884f2a.png)

## 查找问题来源

为了了解这个问题的来源，到底是因为我使用python代码合成导致还是他的数据本身的问题，所以我去检查了原始的cmip6数据。在我检查cmip6模式资料时，发现他们的数据日历类型不一样，有的是`proleptic_gregorian`，但有的`calendar`为`365_day`，如下所示：

![cmip6其他时间calendar](https://files.mdnice.com/user/57394/7cb76a41-c295-41e3-8ddc-bebecedeab73.png)

对于我合成的降水资料的原始数据进行了检查，发现原本降水资料的`calendar`的类型就是`gregorian`，就是有点奇怪哈，所以合并之后才有点问题

![cmip6未合并前数据的calendar](https://files.mdnice.com/user/57394/c94765a3-84e3-4dbf-ba3e-268427410f5d.png)

## 尝试解决思路

本来是打算将`calendar`统一为模式资料的，但是感觉有点麻烦，而且他们的`reftime`都不一样。后来，我在想是不是这个是cmip6模式特殊的数据类型，所以，我又看了一下网上下载的`olr.daily`资料，发现他们的格式是标准格式的，`calendar=standard`，这个看起来不错。

![olr.daily时间calendar](https://files.mdnice.com/user/57394/f8f81a52-1107-4a37-b7e3-ace10b3b8950.png)

为了解决上面的问题，我决定将合并的文件中所有`calendar`的类型为`gregorian`，将其修改统一成olr中的标准格式。在这里使用cdo命令可以很方面的实现以上需求

```bash
 cdo  setcalendar,standard GPCP_data_interp_2.5x2.5.nc gpcp2.nc 
```

运行之后，生成的文件信息如下所示，可以发现已经修改过来了。再次运行ncl脚本也不会有警告啦

![修改后的数据的calendar](https://files.mdnice.com/user/57394/ff5a5ba3-b2c1-46ae-b811-2ae15710c5aa.png)

以下是关于几个cmip6模式降水数据的calendar的类型，

![cmip6](https://files.mdnice.com/user/57394/a74fc34a-c852-45a6-badc-80f938478d98.png)

## 总结

后来，我想了一下，其实根本问题出在了ncl脚本运行时没有识别出有效的calendar，所以只要将你的数据的calendar修改为ncl能识别的就好了。下面的ncl可以识别的calendar

```
May additionally have a "calendar" attribute with one of the following values:

"standard" (the default)
"gregorian"
"proleptic_gregorian"
"julian"
"360_day", "360"
"365_day", "365"
"366_day", "366"
"noleap", "no_leap"
"allleap", "all_leap"
"none" (Added in V6.1.0)
```

同时，发现ncl里面是有`proleptic_gregorian`和`gregorian`这个`calendar`的，但是为啥我的ncl运行时候没有成功识别出来，就不晓得原因了，可能是没有给定他的units属性信息吧.anyway,识别不出来我给他修改到standard的好了

![](https://files.mdnice.com/user/57394/00de8603-6535-4063-ade1-18356346c439.png)

---
参考

> https://yidongwonyi.wordpress.com/linux-data-handling-netcdf-nc/cdo-change-calendar-type/
>
> https://code.mpimet.mpg.de/boards/1/topics/3613
> 
> https://stackoverflow.com/questions/75771997/creating-an-ensemble-with-different-calendar-types
>
> https://earth.bsc.es/gitlab/ces/cdo/-/commit/78b29b4ea1a8651863b20baddbb5bea85efd2a05
>
> https://www.ncl.ucar.edu/Document/Functions/Built-in/cd_calendar.shtml
>
> https://mailman.ucar.edu/pipermail/ncl-talk/2015-May/002526.html
{% endraw %}
