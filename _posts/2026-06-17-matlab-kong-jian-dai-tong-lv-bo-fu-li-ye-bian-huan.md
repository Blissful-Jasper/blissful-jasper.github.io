---
layout: post
title: "Matlab ｜ 空间带通滤波 ｜ 傅里叶变换"
date: 2026-06-17
categories: [数据处理与工具]
tags: ["MATLAB", "谱分析"]
excerpt: "在之前的文章中，介绍了matlab自带的filt2空间滤波函数，在这里，初步探索了使用matlab进行空间带通滤波。其本质是对根据傅里叶变化得到的频域信号进行判断，取出满足限定波长范围的信号。 以下是主要的函数，根据其空间波数谱过滤2D场。该算法旨在隔离并保留数据中的特定波数分量，同时去除不需要的噪…"
---
{% raw %}
在之前的文章中，介绍了matlab自带的`filt2`空间滤波函数，在这里，初步探索了使用matlab进行空间带通滤波。其本质是对根据傅里叶变化得到的频域信号进行判断，取出满足限定波长范围的信号。

以下是主要的函数，根据其空间波数谱过滤2D场。该算法旨在隔离并保留数据中的特定波数分量，同时去除不需要的噪声或高频波动。

1. Matlab中`FFT2`基于图像处理，而在光谱学中，波数$$𝑘=1/𝜆$$，而非物理学中的$$𝑘=2𝜋/𝜆$$

2. 对于m×n的图像，∆𝑥和∆𝑦是空间间隔，原函数总长度是m∙∆𝑥和n∙∆𝑦，频域间隔有以下关系：

$$
∆𝑢=1/(𝑚∙∆𝑥), ∆𝑣=1/(𝑛∙∆𝑦)
$$

基于上述原理，在频率域中进行某种滤波或截断操作，设置 Dw 和 Up 是频率截断的下限和上限，∆𝑢 和  ∆𝑣 是频率步长，将满足截断范围内的数据挑选出来，就可以实现空间波长的滤波。

## SBandpass2函数

- 数据扩展（vars_expend）:

`vars_expend`函数通过复制边界值创建输入var数组的填充版本。
这有效地扩展了数据超出原始边界，减少了过滤过程中的边缘效应。
- 波数计算:

波数`dkx`和`dky`根据x和y方向数据点之间的间距计算。
这些波数代表了数据在空间域中的频率分量。
- 数据掩码:

掩码`h1`是与var大小相同的二进制数组。
h1中的元素对于所需范围`（1/Dw到1/Up）`内的波数设置为1，对于范围外的波数设置为0。
此掩码有效地过滤掉数据中不需要的波数分量。

- 过滤:

通过将原始频谱F2与掩码h1相乘获得过滤后的频谱`G2`。
此逐元素乘法选择性地保留所需的波数分量并抑制其他波数分量。
- 重建:

将逆快速傅里叶变换`（IFFT`）应用于滤波后的频谱G2以将其转换回空间域。
结果数组varf代表滤波后的2D场。

```matlab

function [ varf ] = SBandpass2( var,lat,lon,Up,Dw )
% UNTITLED 此处显示有关此函数的摘要
%   eg. [ varf ] = SBandpass( var,lat,lon,250,70 )

[dx,dy]=dxdy(lat,lon); 
dx = mean(mean(dx))/1000;
dy = mean(mean(dy))/1000;

if ~isempty(isnan(var))
    var = Sxy2d_fitnan(var,lon,lat);
end

var0 = var;
[ var] = vars_expend( var ); % 拓展原始数据防止边界效应，降低噪声
[M ,N]=size(var);
dkx=1/(M-1)/dx;dky=1/(N-1)/dy; %(M-1)dx是总长度
% df1=1/L;
var(isnan(var))=0;
% var=single((var));
h1=ones(M,N);
F2=fft2(var);
F2=fftshift(F2);
for i=1:M
    for j=1:N
        if sqrt(((i-(M+1)/2).*dkx)^2+((j-(N+1)/2).*dky)^2) > 1/Dw || ...
           sqrt(((i-(M+1)/2).*dkx)^2+((j-(N+1)/2).*dky)^2) < 1/Up
            h1(i,j)=0;
        end
    end
end

G2=F2.*h1;
G2=ifftshift(G2);
varf=real(ifft2(G2)); %计算出来的是lon×lat
[M ,N]=size(var0);
varf = varf(M+1:2*M,N+1:2*N);

function [datanew]=Sxy2d_fitnan(data,lon,lat)
    [lonsz1,lonsz2] = size(lon); [latsz1,latsz2] = size(lat);
    if lonsz1 == 1 || lonsz2 == 1 || latsz1 == 1 || latsz2 == 1 
        [lat,lon] = meshgrid(lat,lon);
    end
    %hasnan=find(isnan(data), 1);
    if isempty(find(isnan(data), 1))
        datanew=data;
    else
        datanew = data;
        [lx,ly]=size(data);
        data1=reshape(data,[1 lx*ly]);
        lonos1d=reshape(lon,[1 lx*ly]); latos1d=reshape(lat,[1 lx*ly]);
        num1=find(isnan(data1));
        data1(num1)=[]; lonos1d(num1)=[]; latos1d(num1)=[];
        xy=[lonos1d',latos1d'];
        fc=@(c,xy)c(1)+c(2)*xy(:,1)+c(3)*xy(:,2)+c(4)*xy(:,1).*xy(:,1)+c(5)*xy(:,2).*xy(:,2)+c(6)*xy(:,1).*xy(:,2);
        [c,~]=lsqcurvefit(fc,[1,1,1,1,2,2],xy,data1');
        datanew(num1)=c(1)+c(2)*lon(num1)+c(3)*lat(num1)+c(4)*lon(num1).*lon(num1)+...
            c(5)*lat(num1).*lat(num1)+c(6)*lon(num1).*lat(num1);
    end
    
function [dx,dy]=dxdy(lat,lon)   
    R0=6.371*1.0e+6; 
    [lat1,lon1]=meshgrid(lat,lon);
    [~, dy]=gradient(lon1);                               %经度间隔
    dy=dy.*2*pi*R0/360;                                  %同纬线相邻两点间距离
    [dx,~]=gradient(lat1);                                %纬度间隔（所求为负）
    dx=dx.*2.*pi.*R0.*cosd(lat1)/360;  
  
function [ uall] = vars_expend( var )
%UNTITLED3 此处显示有关此函数的摘要
%输入的变量var是lon×lat型的
%   此处显示详细说明
    [M ,N]=size(var);
    ull = zeros(size(var));
    for i=1:N
        ull(:,N-i+1)=var(:,i);
    end
    umid(:,1:N)=ull;umid(:,N+1:2*N)=var;umid(:,2*N+1:3*N)=ull;
    uupper = zeros(size(umid));
    for i=1:M
        uupper(M-i+1,:)=umid(i,:);
    end    
    uall(1:M,:)=uupper;uall(M+1:2*M,:)=umid;uall(2*M+1:3*M,:)=uupper;
end

```

## vars_expend函数

- 此函数用于拓展原始数据防止边界效应，降低噪声

## Sxy2d_fitnan函数

- 此函数用于处理数据中的缺失值，并在必要时进行双线性插值以填充缺失区域。

## dxdy函数

- 此函数用于计算给定纬度和经度坐标的经度和纬度梯度。
这些梯度用于将经度和纬度坐标转换为相应的空间频率（波数）

## 滤波个例

- 对于olr月平均数据进行2000km-4000km的空间带通滤波，olr的分辨率为2.5°，

- 数据下载地址： https://www.psl.noaa.gov/data/gridded/

OLR数据信息如下所示：

```
Global Attributes:
           title         = 'Monthly means of OLR from interpolated OLR dataset'
           description   = 'Data is interpolated in time and space from NOAA twice-daily OLR values and averaged to once daily (from which means are calculated)'
           platform      = 'Observation'
           Conventions   = 'CF-1.2'
           References    = 'https://www.psl.noaa.gov/data/gridded/data.interp_OLR.html'
           references    = 'https://www.esrl.noaa.gov/psd/data/gridded/data.interp_OLR.html'
           Citation      = 'Liebmann and Smith: June 2006: Description of a Complete (Interpolated) Outgoing Longwave Radiation Dataset. Bulletin of the American Meteorological Society, 77, 1275-1277'
           dataset_title = 'NOAA Interpolated Outgoing Longwave Radiation (OLR)'
           source        = 'ftp.cpc.ncep.noaa.gov precip/noaa..'
           date_modified = '12 Feb 2019'
           history       = 'Created from daily OLR files obtained at NCEP and further processed. Stored in netCDF in 1996. Last update 10/2003
                           Converted to chunked, deflated non-packed NetCDF4 2020/05
                           Converted to chunked, deflated non-packed NetCDF4 2020/08'
Dimensions:
           lon   = 144
           lat   = 73
           nmiss = 7
           time  = 559   (UNLIMITED)
Variables:
    lon 
           Size:       144x1
           Dimensions: lon
           Datatype:   single
           Attributes:
                       units         = 'degrees_east'
                       long_name     = 'Longitude'
                       actual_range  = [0  360]
                       standard_name = 'longitude'
                       axis          = 'X'
    lat 
           Size:       73x1
           Dimensions: lat
           Datatype:   single
           Attributes:
                       units         = 'degrees_north'
                       actual_range  = [90 -90]
                       long_name     = 'Latitude'
                       standard_name = 'latitude'
                       axis          = 'Y'
    time
           Size:       559x1
           Dimensions: time
           Datatype:   double
           Attributes:
                       units         = 'hours since 1800-01-01 00:00:0.0'
                       long_name     = 'Time'
                       delta_t       = '0000-01-00 00:00:00'
                       avg_period    = '0000-01-00 00:00:00'
                       standard_name = 'time'
                       axis          = 'T'
                       actual_range  = [1528872  1536888]
    olr 
           Size:       144x73x559
           Dimensions: lon,lat,time
           Datatype:   single
           Attributes:
                       long_name     = 'OLR monthly means'
                       units         = 'W/m^2'
                       var_desc      = 'Outgoing Longwave Radiation'
                       precision     = 2
                       dataset       = 'NOAA Interpolated OLR'
                       level_desc    = 'Other'
                       statistic     = 'Mean'
                       parent_stat   = 'Individual Obs'
                       missing_value = -9.969209968386869e+36
                       valid_range   = [0  500]
                       actual_range  = [83.92709      330.1558]
```

## 滤波结果
![matlab-bandpass](https://files.mdnice.com/user/57394/fa24ae21-c23c-4fff-9025-dc4ee0bb8e27.png)

## 运行脚本

```matlab
%% 读取数据经度、维度、变量、时间、
path = 'L:\code\olr.mon.mean.nc';
ncdisp(path);
lon=ncread(path,'lon');
lat=ncread(path,'lat');
data=ncread(path,'olr');
time=ncread(path,'time');

%% 设置滤波波长
Up=4000;
Dw=2000;

%% 调用滤波函数
[varf]=SBandpass2(data(:,:,1),lat,lon,Up,Dw );

[X,Y]=meshgrid(lon,lat);
%% 绘图
figure()
m_proj('mercator','long',[0 180],'lat',[-45 45]);
m_contourf(X,Y,varf',[-40:2:40],'edgecolor','none');
m_coast('linewidth',1.5,'color','k');
m_grid('tickdir','in','fontname','Times New Roman','fontsize',8,'xtick',[0:45:360],'ytick',[-75:15:75]);
set(gcf,'color','w');
colormap(othercolor('BuDRd_12'));
colorbar;
caxis([-30 30]);
% title (' U wind origin data ','fontsize',20)
xlabel (' Longitude (°) ','fontsize',15)
ylabel (' Latitude (°) ','fontsize',15)
%
```

## 滤波结果对比
与之前介绍的matlab自带的filt2函数的空间滤波函数，得到的结果在pattern能够对应的上：

![matlab-filt2-function](https://files.mdnice.com/user/57394/234dccc6-9ff9-4ef7-b1e3-993216561a07.png)

> 感谢课题组师兄提供的代码以及指导
{% endraw %}
