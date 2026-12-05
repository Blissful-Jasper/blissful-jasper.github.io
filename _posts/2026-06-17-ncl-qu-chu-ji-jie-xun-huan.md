---
layout: post
title: "NCL ｜ 去除季节循环"
date: 2026-06-17
categories: [数据处理与工具]
tags: ["NCL"]
excerpt: "最近处理cmip6数据进行时空滤波，发现原本的代码不好使了。原因是在计算气候态平均的时候总是出问题，下面简单记录一下。 原本的代码是下面这样的 通过clmDayTLL函数计算日气候态平均，然后再通过根据calcDayAnomTLL计算每日异常。 下面是官网的一个例子 以上过程分两步，先调用clmDa…"
---
{% raw %}
## 写在前面

最近处理cmip6数据进行时空滤波，发现原本的代码不好使了。原因是在计算气候态平均的时候总是出问题，下面简单记录一下。

## 问题

原本的代码是下面这样的

```python
if smooth then
	nhar = 1 ; ONLY CONSIDER ANNUal cycle
	climday     = clmDayTLL(olr, yyyyddd)
	climatology = smthClmDayTLL(climday,nhar)
	anomaly = calcDayAnomTLL(olr, yyyyddd, climatology)
else
	climatology = clmDayTLL(olr, yyyyddd)
	anomaly = calcDayAnomTLL(olr, yyyyddd, climatology)
```

通过`clmDayTLL`函数计算日气候态平均，然后再通过根据`calcDayAnomTLL`计算每日异常。

下面是官网的一个例子

```
load "$NCARG_ROOT/lib/ncarg/nclscripts/csm/contributed.ncl" 
   :
   :
   diri    = "./"                             ; input directory   
   fili    = "HGT.nc"                         ; input file       
   f       = addfile (diri+fili , "r")                          
;***********************************************************
; Read time and create required yyyyddd                    
;***********************************************************
   time    = f->time                          ; time:units = "hours since 1-1-1 00:00:0.0"                               
   TIME    = cd_calendar(time, 0)          ; type float 
   year    = toint( TIME(:,0) )
   month   = toint( TIME(:,1) )
   day     = toint( TIME(:,2) ) 
   ddd     = day_of_year(year, month, day) 
   yyyyddd = year*1000 + ddd                                  ; needed for input
;***********************************************************
; Read data: short2flt                                     
;*********************************************************** 
   hgt     = short2flt( f->hgt(:,0,:,:) )    ; convert to float 
   printVarSummary( hgt ) 
;***********************************************************
; Compute daily climatology: raw and then 'smoothed'  
;***********************************************************
   hClmDay    = clmDayTLL(hgt, yyyyddd)     ; daily climatology at each grid point                                      
   printVarSummary(hClmDay)                                                                                              
;***********************************************************
; Compute smoothed daily climatology using 2 harmonics
;***********************************************************
   hClmDay_sm = smthClmDayTLL(hClmDay, 2)
   printVarSummary(hClmDay_sm)

;***********************************************************
; Compute daily anomalies using raw and smoothed daily climatologies
;***********************************************************
    hAnom      = calcDayAnomTLL (hgt, yyyyddd, hClmDay)     
    printVarSummary(hAnom_sm)
    printMinMax(hAnom, 0)

    hAnom_sm   = calcDayAnomTLL (hgt, yyyyddd, hClmDay_sm)     

    hAnom_sm@long_name = "Anomalies from Smooth Daily Climatology"
    printVarSummary(hAnom_sm)
    printMinMax(hAnom_sm, 0)

```

以上过程分两步，先调用`clmDayTLL`函数，再调用`calcDayAnomTLL`函数。但是我在第一步时就出现了问题。

原因在于：在计算日气候态平均时，`clmDayTLL（variable, yyyyddd）`函数需要传递数据对应的时间信息`yyyyddd`,而这个`yyyyddd`里面的`ddd`表示第多少天，一般会通过`day_of_year`函数计算得到。而`day_of_year`支持的时间信息是相对固定的，从官网的介绍来看：

```
Valid calendars include:

"standard" (the default)
"gregorian"
"julian"
"360_day", "360"
"365_day", "365"
"366_day", "366"
"noleap", "no_leap"
"allleap", "all_leap"
"none"
```

那么问题来了，以下显示的是一天有多少天的日历格式，我这里的数据是`358_day`,不在上面导致计算日气候态平均时会出现缺测值，进而导致后续代码生成的结果异常。
虽然也尝试了设置数据的calendar但是还是没有解决，最终还是决定换种思路来解决上面的问题。

## 解决思路

虽然上述函数很好用，但是可能我对ncl代码还不够了解，所以暂时没有找到更好的解决方法。所以直接手动来计算日平均然后减去。

已知数据的时间长度是18年，每年的天数都是358天，数据是三个纬度，`timexlatxlon`

下面是主要代码：

- 1、先将数据的维度转换为：年数x每年的天数xlatxlon
- 2、对于年数那一维，计算平均，得到每天的气候态平均结果
- 3、将这个平均结果复制6444份，构建一个18x358xlatxlon的四维数组与原始的数据维度对应
- 4、用原始数据减去日的气候态平均结果，得到异常值
- 5、将异常值再转换为原始的timexlatxlon，进行下一步处理

```
	; pr time=6444 x lat x lon clmDayTLL
	; days x lat x lon
	; [time | 6444] x [lat | 73] x [lon | 144]
	climday = onedtond(ndtooned(pr),(/18,358,dimsizes(pr&lat),dimsizes(pr&lon)/)) 
	printVarSummary(climday)
	climday!0="year"
	climday!1="day"
	climday!2="lat"
	climday!3="lon"
	climday&year=fspan(1,18,18)
	climday&day=fspan(1,358,358)
	climday&lat=pr&lat
	climday&lon=pr&lon
	climday_day = dim_avg_n_Wrap(climday, 0)
	climatology = smthClmDayTLL(climday_day, nhar)
	clim = new((/18, 358, dimsizes(pr&lat), dimsizes(pr&lon)/), float, -999)
    do i=0,17,1
	   	clim(i,:,:,:)=(/climatology/)
    end do    
	anomaly=climday-clim
	pranomaly=onedtond(ndtooned(anomaly),(/18*358,dimsizes(pr&lat),dimsizes(pr&lon)/))
	pranomaly!0="time"
	pranomaly!1="lat"
	pranomaly!2="lon"
	pranomaly&time=fspan(1,18*358,18*358)
	pranomaly&lat=pr&lat
	pranomaly&lon=pr&lon
	printVarSummary(pranomaly)
```

## 总结

总的来说，能解决问题的方法就是好方法。对于NCL代码我还是偶尔特别需要才会用用，好多函数不熟悉恨不得去给他改成python了。

同时，每次用ncl还是感觉又学习到很多。在搜集资料过程中，还发现一份python和ncl的对比手册，还是值得看一下的，貌似是停止开发的pyNGL写好的，如果有需要的懒得去官网的可以后台关键词获取：**pyNGL**

![](https://files.mdnice.com/user/57394/9066a9f1-ef28-472d-adc6-f14840f23e4d.png)

![](https://files.mdnice.com/user/57394/2eed56ea-5201-45da-88d8-262da4bd5cab.png)

> https://www.ncl.ucar.edu/Document/Functions/Contributed/clmDayTLL.shtml
>
> https://www.ncl.ucar.edu/Document/Functions/Built-in/day_of_year.shtml
>
> https://www.ncl.ucar.edu/Document/Functions/Contributed/calcDayAnomTLL.shtml
>
> https://www.pyngl.ucar.edu/Examples/gallery.shtml
{% endraw %}
