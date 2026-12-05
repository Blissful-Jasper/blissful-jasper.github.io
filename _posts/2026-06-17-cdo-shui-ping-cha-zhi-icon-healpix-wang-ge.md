---
layout: post
title: "cdo ｜ 水平插值ICON-healpix网格"
date: 2026-06-17
categories: [数据处理与工具]
tags: ["CDO", "公里尺度模式"]
excerpt: "之前我处理healpix的ICON网格数据，还是使用的python封装的函数来实现的。那时我初来乍到，听老外折磨听力说的我一愣一愣的，完全搞不清楚清楚这种网格的套路。只能拿着最了解的python去慢慢循环计算。 又是不同的zoom，又是不同的gridsize。 HEALPix网格包含一个12 个格点…"
---
{% raw %}
## 写在前面

之前我处理healpix的ICON网格数据，还是使用的python封装的函数来实现的。那时我初来乍到，听老外折磨听力说的我一愣一愣的，完全搞不清楚清楚这种网格的套路。只能拿着最了解的python去慢慢循环计算。

![](https://files.mdnice.com/user/57394/5af8f509-3581-4fbd-bbad-4a8c00662f53.png)

又是不同的zoom，又是不同的gridsize。

### HEALPix 空间分辨率

HEALPix网格包含一个12*$$4^z$$个格点,z是一个非负整数，表示zoom层数（nest）。地球表面大约510x$$10^6$$平方千米。常规1度的经纬度网格在赤道对应于面积约为111x111 $$km^2$$。

赤道附近的经纬度网格面积相等的网格单元格大小将有 41156 个网格单元。最接近的 HEALPix 网格为zoom=6，它由 49152 块组成。

![](https://files.mdnice.com/user/57394/91bb039f-2999-4a8f-bbe4-58b41cfa97bd.jpg)
下面是不同的healpix的z对应的经纬度网格的分辨率

![](https://files.mdnice.com/user/57394/1bf5e9b4-f7b2-434d-ab40-9b95ae9bcfbe.png)

同时，不同的ICON数据输出还包括不同的分辨率，通常命名为$$R*B*$$的形式，不同的数字代表不同的格点间距，比如
- R02B07表示20km左右
- R02B08表示10km左右，
- R02B09表示5km左右，

以上三个分辨率也是我需要计算处理的。

![](https://files.mdnice.com/user/57394/02ec141a-849f-479f-b37f-d202a4dca96b.png)

现在，经历了unstructured grid的折磨，再来处理不同分辨率下的ICON数据，发现CDO的效率快的不行。
当然，在使用cdo命令之前，最好先确认一下nc数据的网格信息：

![](https://files.mdnice.com/user/57394/02c8198b-372c-4aa0-9ab3-d081c9a36d12.png)

这里清楚显示是healpix的网格，可以通过cdo的`remapnn`命令,感觉本质上应该是临近插值。在较新的cdo版本中，这里测试的是2.5.0版本，可以正常识别nc数据并成功转换经纬度网格。

![](https://files.mdnice.com/user/57394/5a376f1c-9d14-4076-ac37-c595c8a368c9.png)
 
 
## CDO 命令

这里，简单测试一下命令：

 

```python
cdo -L -f nc4 -z zip remapnn,r360x181 -selname,pr \
/LUMI_AMIP_hpz8_P4K_atm_P1D_1979.nc \
./pr_R02B08_P4K_1979_1deg.nc
```

检查转换后的网格，已经显示正常的经纬度网格属性了，并成功插值到想要的经纬度分辨率上。

![](https://files.mdnice.com/user/57394/704c5ce6-17c3-4b84-b33d-81cd6cf7fe70.png)

![](https://files.mdnice.com/user/57394/3d68349c-da04-4bf2-a37e-823db915c4e6.jpg)

验证一个数据正常没问题后，直接让gpt写个一键批处理脚本，等待即可。

相比unstructured 的网格，还需要获取原始数据的网格结构，这里更方便一点。

> https://easy.gems.dkrz.de/Processing/healpix/index.html
>
> https://www.researchgate.net/publication/325653407_ICON-A_the_atmosphere_component_of_the_ICON_Earth_System_Model_Part_I_Model_Description
{% endraw %}
