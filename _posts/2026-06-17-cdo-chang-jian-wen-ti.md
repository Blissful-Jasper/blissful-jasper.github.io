---
layout: post
title: "Cdo ｜ 常见问题"
date: 2026-06-17
categories: [数据处理与工具]
tags: ["CDO"]
excerpt: "总结整理了Cdo官网中最常见的，或者说被问得最多的问题，帮助下次可以更容易的找到问题的答案。 当然，cdo的许多命令是可以同时运行的，避免重复输出/输入数据。 如何获得帮助？ 如何在出版物中引用 CDO 用户指南？ 如何查看文件中的内容？ 如何查看文件中的时间步长？ 我的文件中有多少个时间步长？ 如…"
---
{% raw %}
## Frequently Asked Questions --- Cdo常见的问题

总结整理了Cdo官网中最常见的，或者说被问得最多的问题，帮助下次可以更容易的找到问题的答案。

当然，cdo的许多命令是可以同时运行的，避免重复输出/输入数据。

## 目录
1. [如何获得帮助？](#如何获得帮助 "如何获得帮助？")
2. [如何在出版物中引用 CDO 用户指南？](#如何在出版物中引用-cdo-用户指南 "如何在出版物中引用 CDO 用户指南？")
3. [如何查看文件中的内容？](#如何查看文件中的内容 "如何查看文件中的内容？")
4. [如何查看文件中的时间步长？](#如何查看文件中的时间步长 "如何查看文件中的时间步长？")
5. [我的文件中有多少个时间步长？](#我的文件中有多少个时间步长 "我的文件中有多少个时间步长？")
6. [如何选择变量并将其保存到新文件？](#如何选择变量并将其保存到新文件 "如何选择变量并将其保存到新文件？")
7. [如何提取时间步长？](#如何提取时间步长 "如何提取时间步长？")
8. [如何将纬度的顺序从 N-S 反转为 S-N？](#如何将纬度的顺序从-n-s-反转为-s-n注意不是反过来 "如何将纬度的顺序从 N-S 反转为 S-N？")
9. [如何将温度单位从 K 转换为摄氏度？](#如何将温度单位从-k-转换为摄氏度 "如何将温度单位从 K 转换为摄氏度？")
10. [如何将常数值设置为缺失值？](#如何将常数值设置为缺失值 "如何将常数值设置为缺失值？")
11. [如何将值范围设置为缺失值？](#如何将值范围设置为缺失值 "如何将值范围设置为缺失值？")
12. [如何使用纬度/经度值（度）提取子区域？](#如何使用纬度经度值度提取子区域 "如何使用纬度/经度值（度）提取子区域？")
13. [如何更改变量的属性？](#如何更改变量的属性 "如何更改变量的属性？")
14. [如何计算网格单元面积（以平方米为单位）？](#如何计算网格单元面积以平方米为单位 "如何计算网格单元面积（以平方米为单位）？")
15. [如何将数据插入/重新映射到另一个网格？](#如何将数据插入重新映射到另一个网格 "如何将数据插入/重新映射到另一个网格？")
16. [如何将 ASCII 文件转换为 netCDF？](#如何将-ascii-文件转换为-netcdf "如何将 ASCII 文件转换为 netCDF？")
17. [如何从 netCDF/GRIB 文件中提取数据并将其写入 ASCII 文件？](#如何从-netcdfgrib-文件中提取数据并将其写入-ascii-文件 "如何从 netCDF/GRIB 文件中提取数据并将其写入 ASCII 文件？")
18. [如何将我的数据重新映射到全局 1x1 度网格？](#如何将我的数据重新映射到全局-1x1-度网格 "如何将我的数据重新映射到全局 1x1 度网格？")
19. [当我必须将多个文件重新映射到高斯 N32 网格时，如何创建权重文件？](#当我必须将多个文件重新映射到高斯-n32-网格时如何创建权重文件 "当我必须将多个文件重新映射到高斯 N32 网格时，如何创建权重文件？")
20. [如何将我的数据重新映射到另一个数据文件的不同网格？](#如何将我的数据重新映射到另一个数据文件的不同网格 "如何将我的数据重新映射到另一个数据文件的不同网格？")
21. [如果数据文件中缺少坐标变量纬度和经度，如何添加？](#如果数据文件中缺少坐标变量纬度和经度如何添加 "如果数据文件中缺少坐标变量纬度和经度，如何添加？")
22. [如何添加缺失的时间坐标变量？](#如何添加缺失的时间坐标变量 "如何添加缺失的时间坐标变量？")
23. [如何删除大小为 1 的维度？](#如何删除大小为-1-的维度 "如何删除大小为 1 的维度？")
24. [如何设置或更改缺失值（或将 NaN 更改为缺失值）？](#如何设置或更改缺失值或将-nan-更改为缺失值 "如何设置或更改缺失值（或将 NaN 更改为缺失值）？")
25. [如何将所有缺失值设置为最接近的非缺失值？](#如何将所有缺失值设置为最接近的非缺失值 "如何将所有缺失值设置为最接近的非缺失值？")
26. [如何创建 1x1 度陆地/海洋掩模？](#如何创建-1x1-度陆地海洋掩模 "如何创建 1x1 度陆地/海洋掩模？")
27. [如何使用掩模文件？](#如何使用掩模文件 "如何使用掩模文件？")
28. [如何将我的模型级别插入到压力级别？](#如何将我的模型级别插入到压力级别 "如何将我的模型级别插入到压力级别？")
29. [如何将简化高斯网格上的数据转换为常规网格？](#如何将简化高斯网格上的数据转换为常规网格 "如何将简化高斯网格上的数据转换为常规网格？")
30. [如何将包含多年的文件拆分为单个年度文件？](#如何将包含多年的文件拆分为单个年度文件 "如何将包含多年的文件拆分为单个年度文件？")
31. [如何从我的数据中提取像 JFMAM 这样的特殊季节？](#如何从我的数据中提取像-jfmam-这样的特殊季节 "如何从我的数据中提取像 JFMAM 这样的特殊季节？")
32. [如何在不知道我的文件中有多少个时间步的情况下提取最后一个时间步？](#如何在不知道我的文件中有多少个时间步的情况下提取最后一个时间步 "如何在不知道我的文件中有多少个时间步的情况下提取最后一个时间步？")
33. [如何从多个文件中提取相同级别的相同变量？](#如何从多个文件中提取相同级别的相同变量 "如何从多个文件中提取相同级别的相同变量？")
34. [如何将 seasavg 的默认季节 DJF 更改为 JFM？](#如何将-seasavg-的默认季节-djf-更改为-jfm "如何将 seasavg 的默认季节 DJF 更改为 JFM？")
35. [如何将 GrADS 二进制文件转换为 netCDF？](#如何将-grads-二进制文件转换为-netcdf "如何将 GrADS 二进制文件转换为 netCDF？")
36. [如何创建变量的快速查看图？](#如何创建变量的快速查看图 "如何创建变量的快速查看图？")
37. [如何检索温度低于 0 的霜冻天数？](#如何检索温度低于-0-的霜冻天数 "如何检索温度低于 0 的霜冻天数？")
38. [如何计算前 31 个时间步长的两个文件的偏差？](#如何计算前-31-个时间步长的两个文件的偏差 "如何计算前 31 个时间步长的两个文件的偏差？")
39. [如何删除 2 月 29 日？](#如何删除-2-月-29-日 "如何删除 2 月 29 日？")
40. [当网格信息存储在单独的文件中时，如何重新映射 ICON 数据？](#当网格信息存储在单独的文件中时如何重新映射-icon-数据 "当网格信息存储在单独的文件中时，如何重新映射 ICON 数据？")
41. [如何一步更改变量和全局文件属性？](#如何一步更改变量和全局文件属性 "如何一步更改变量和全局文件属性？")
42. [为什么我不能更改纬度、经度和级别变量的属性和名称？](#为什么我不能更改纬度经度和级别变量的属性和名称 "为什么我不能更改纬度、经度和级别变量的属性和名称？")
43. [如何将我的级别值和单位从厘米转换为米？](#如何将我的级别值和单位从厘米转换为米 "如何将我的级别值和单位从厘米转换为米？")
44. [为什么在将 GRIB2 转换为 netCDF 时出现错误，但 CDO 将 grb2 列为受支持？](#为什么在将-grib2-转换为-netcdf-时出现错误但-cdo-将-grb2-列为受支持 "为什么在将 GRIB2 转换为 netCDF 时出现错误，但 CDO 将 grb2 列为受支持？")
45. [为什么从 netCDF4 文件中提取一个时间步长时会得到更大的文件？](#为什么从-netcdf4-文件中提取一个时间步长时会得到更大的文件 "为什么从 netCDF4 文件中提取一个时间步长时会得到更大的文件？")
46. [如何将 6 小时数据插入到 1 小时数据中？](#如何将-6-小时数据插入到-1-小时数据中 "如何将 6 小时数据插入到 1 小时数据中？")
47. [如何加快我的脚本速度？](#如何加快我的脚本速度 "如何加快我的脚本速度？")

### 如何获得帮助？

```python
cdo -V
```

### 如何在出版物中引用 CDO 用户指南？

```python
https://code.mpimet.mpg.de/projects/cdo/wiki/Cite
```

### 如何查看文件中的内容？

```python
cdo sinfon infile.nc
```

### 如何查看文件中的时间步长？

```python
cdo showtimestamp rectilinear_grid_2D.nc
```

### 我的文件中有多少个时间步长？

```python
cdo ntime rectilinear_grid_2D.nc
```

### 如何选择变量并将其保存到新文件？

```python
cdo -selname,variable infile outfile
Ex:
cdo -selname,tsurf rectilinear_grid_2D.nc tsurf_rectilinear_grid_2D.nc
cdo -selname,tsurf,precip rectilinear_grid_2D.nc tsurf_precip_rectilinear_grid_2D.nc
```

### 如何提取时间步长？

```python
cdo seltimestep,t infile outfile
```

### 如何将纬度的顺序从 N-S 反转为 S-N？（注意：不是反过来）

```python
cdo invertlat infile outfile
```

### 如何将温度单位从 K 转换为摄氏度？

```python
cdo addc,-273.15 infile outfile
```

### 如何将常数值设置为缺失值？

```python
cdo setctomiss,value infile outfile
```

### 如何将值范围设置为缺失值？

```python
cdo setrtomiss,rmin,rmax infile outfile

EX:
cdo setrtomiss,0,273.15 infile outfile
```

### 如何使用纬度/经度值（度）提取子区域？

```python
cdo -sellonlatbox,lonmin,lonmax,latmin,latmax infile outfile
```

### 如何更改变量的属性？

```python
cdo -setattribute,tas@units="K" infile outfile
```

### 如何计算网格单元面积（以平方米为单位）？

```python
cdo gridarea infile outfile
```

### 如何将数据插入/重新映射到另一个网格？

```python
gridfile.txt:

gridtype  = lonlat
xsize     = 300
ysize     = 207
xfirst    = 47.51
xinc      = 0.033333333
yfirst    = 23.61
yinc      = 0.033333333

cdo remapbil,gridfile.txt infile outfile
```

### 如何将 ASCII 文件转换为 netCDF？

```python
gridfile.txt:

gridtype = lonlat
xsize = 32
ysize = 64
xfirst = 0.0
xinc   = 1.0
yfirst = 0.0
yinc   = 1.0

cdo -f nc -settaxis,2000-01-01,00:00:00,1day -setname,mask -input,gridfile.txt outfile.nc < infile.txt
```

### 如何从 netCDF/GRIB 文件中提取数据并将其写入 ASCII 文件？

```python
cdo -outputtab,name,date,lon,lat,value -sellevel,100000 -selname,variable infile.nc > variable_lev100000.txt
```

### 如何将我的数据重新插值到全局 1x1 度网格？

```python
cdo remapbil,r360x180 infile outfile
```

### 当我必须将多个文件重新映射到高斯 N32 网格时，如何创建权重文件？

```python
cdo genbil,n32 infile weights.nc
cdo remap,n32,weights.nc infile outfile    
```

### 如何将我的数据重新映射到另一个数据文件的不同网格？

```python
cdo -remapycon,other_data.nc infile outfile
```

### 如果数据文件中缺少坐标变量纬度和经度，如何添加？

```python
cdo -f nc -setgrid,r360x180 infile outfile

gridtype  = lonlat
xsize     = 360
ysize     = 180
xfirst    = 10.0
xinc      = 0.125 
yfirst    = 0.0
yinc      = 0.125

cdo -f nc -setgrid,grid_latlon_global.txt infile outfile_with_latlon.nc
```

### 如何添加缺失的时间坐标变量？

```python
cdo -r -f nc -settaxis,2000-01-01,12:00:00,1day infile outfile
```

### 如何删除大小为 1 的维度？

```python
cdo --reduce_dim infile outfile
```

### 如何设置或更改缺失值（或将 NaN 更改为缺失值）？

```python
Set missing value to a constant value, e.g. -9999

cdo setmisstoc,-9999 infile outfile

Set constant value e.g. -999.9 to missing value

cdo setctomiss,-999.9 infile outfile

Set NaN to missing value and change the missing value to -9999.9

cdo setmissval,nan infile outfile
cdo setmissval,-9999.9 -setmissval,nan ifile ofile
```

### 如何将所有缺失值设置为最接近的非缺失值？

```python
cdo -setmisstonn infile outfile
```

### 如何创建 1x1 度陆地/海洋掩模？

```python
Create a file with masked land:

cdo -f nc -setrtomiss,0,10000 -topo masked_land.nc

Create a file with masked ocean:

cdo -f nc -setrtomiss,-20000,0 -topo masked_ocean.nc
```

### 如何使用掩模文件？

```python
In the forum section 'Operator News' there is an article 'Masking - more general' which describes the
creation and use of mask files in more detail. https://code.mpimet.mpg.de/boards/53/topics/10933
```

### 如何将我的模型级别插入到压力级别？

```python
cdo ml2pl,92500,85000,50000,20000 <input file> <output file>
```

### 如何将简化高斯网格上的数据转换为常规网格？

```python
cdo -R copy infile outfile

or

cdo -setgridtype,regular infile outfile
```

### 如何将包含多年的文件拆分为单个年度文件？

```python
You can do it manually year by year, e.g. to select the years 1960-2100:

cdo -selyear,1960 infile 1960_data.nc
cdo -selyear,1961 infile 1961_data.nc
...
cdo -selyear,2100 infile 2100_data.nc
or more comfortable - do it in one command line

for year in $(seq -w 1961 1 2100); do cdo -f nc -selyear,$year infile ${year}_data.nc ; done
```

### 如何从我的数据中提取像 JFMAM 这样的特殊季节？

```python
To chose user defined seasons use the select operator with the parameter season
where SEASON is a comma separated list of seasons (substring of DJFMAMJJA- SOND or ANN):

cdo select,season=SEASON infile outfile

here you have to do

cdo select,season=JFMAM infile outfile
```

### 如何在不知道我的文件中有多少个时间步的情况下提取最后一个时间步？

```python
cdo select,timestep=-1 infile outfile
```

### 如何从多个文件中提取相同级别的相同变量？

```python
cdo select,name=T,U,V,level=200,500,850 infile1 infile2 infile3 outfile
```

### 如何将 seasavg 的默认季节 DJF 更改为 JFM？

```python
Change the season months for e.g. seasavg (default DJF, MAM, JJA, SON) to e.g. JFM, AMJ, JAS and OND

export CDO_SEASON_START=JAN

Check the used seasons with -v option

cdo -v seasavg infile outfile
```

### 如何将 GrADS 二进制文件转换为 netCDF？

```python
cdo -f nc import_binary infile.ctl outfile
```

### 如何创建变量的快速查看图？

```python
cdo shaded,device="pdf" -seltimestep,25 -selname,tas in.nc plotfile_t25
```

### 如何检索温度低于 0 的霜冻天数？

```python
cdo -f nc -timsum -ltc,0 infile outfile

or

cdo -f nc -timsum -expr,'t2min = ((t2min < 0.0)) ? 1.0 : (t2min/0.0)' infile outfile
```

### 如何计算前 31 个时间步长的两个文件的偏差？

general: `bias = sum(obs(file1)-sim(file2))/ntimes`

```python
cdo -divc,31 -timsum -sub -seltimestep,1/31 file1 file2 outfile
```

### 如何删除 2 月 29 日？

```python
cdo delete,month=2,day=29 infile outfile
```

### 当网格信息存储在单独的文件中时，如何重新映射 ICON 数据？

```python
Assume you want to remap the ICON data to a global 1x1 degree grid.
First, compute the weights using the separated grid file

cdo genbil,r360x180 ICON_grid_information.nc weights.nc

then remap ICON data

cdo remap,r360x180,weights.nc -setgrid,ICON_grid_information.nc infile outfile
```

### 如何一步更改变量和全局文件属性？

```python
cdo setattribute,FILE=myattributes.txt infile outfile
```

E.g. myattributes.txt:

```python
**institute="My institute" 
source="my_original_file.nc" 
tas@coordinates="lat lon" 
tas@units="degC" 
pres@units="hPa" **
```

### 为什么我不能更改纬度、经度和级别变量的属性和名称？

```
ncatted -a units,lat,o,c,"degrees_north" -a units,lon,o,c,"degrees_east" infile outfile
```

### 如何将我的级别值和单位从厘米转换为米？

```python
#!/usr/bin/env bash

infile="infile.nc" 

levels=$(cdo -s showlevel $infile)
echo "levels = $levels" 

i=0
for value in $levels; do
    v=$(echo "scale=6; $value/100" | bc -l)
    echo "$value cm = $v m " 
    if [[ $i -gt 0 ]]; then
       levelsm=$(echo "$levelsm, $v")
    else
       levelsm=$v
    fi
    i=`expr $i + 1`
done

cat > zaxis_meter.txt << EOF
zaxistype = depth_below_land
size      = $i
name      = olevel
units     = "m" 
levels    = $levelsm
EOF

cdo -f nc setzaxis,zaxis_meter.txt $infile outfile.nc
```

### 为什么在将 GRIB2 转换为 netCDF 时出现错误，但 CDO 将 grb2 列为受支持？

```python
grib_set -s editionNumber=1 infile.grb new_infile.grb
```

### 为什么从 netCDF4 文件中提取一个时间步长时会得到更大的文件？

```python
cdo -z zip -seltimestep,7 infile outfile
```

### 如何将 6 小时数据插入到 1 小时数据中？

```python
cdo inttime,6 infile outfile

or

cdo inttime,2011-01-01,00:00,1hour infile outfile
```

### 如何加快我的脚本速度？

```python
https://code.mpimet.mpg.de/boards/53/topics/6672
```

> https://code.mpimet.mpg.de/projects/cdo/wiki/FAQ
{% endraw %}
