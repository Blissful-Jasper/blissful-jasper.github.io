---
layout: post
title: "JupyterHub ｜ 数据存储格式"
date: 2026-06-17
categories: [数据处理与工具]
tags: ["HEALPix"]
excerpt: "之前是记录了一些登陆的步骤。现在来记录一些对于数据存储的理解。 实际上，以上步骤就是为了加载数据的存储网址，他是存储在一些类似目录中。如下图所示，包含多个数据来源，包括且不限于： MERRA2 实际上就和服务器上的文件夹一样，不过是以类似字典的形式，可以通过网页进行查看。 然后，可以通过读取对应的数…"
---
{% raw %}
## 写在前面

之前是记录了一些登陆的步骤。现在来记录一些对于数据存储的理解。

## 数据格式

```
import intake
import healpy as hp
cat = intake.open_catalog("https://data.nextgems-h2020.eu/catalog.yaml")
```

实际上，以上步骤就是为了加载数据的存储网址，他是存储在一些类似目录中。如下图所示，包含多个数据来源，包括且不限于：

- ICON
- IFS
- FESOM
- ERA5
- JRA3Q
- MERRA2

![](https://files.mdnice.com/user/57394/4f99e1bc-5c4b-4f3c-867c-b5cd255d6907.png)

实际上就和服务器上的文件夹一样，不过是以类似字典的形式，可以通过网页进行查看。

然后，可以通过读取对应的数据名称，然后查看数据的信息，以ICON为例，

![](https://files.mdnice.com/user/57394/9d84c998-bbaf-4ac8-b571-bfb00dfc4a2c.png)

同样，得到类似的信息，包含了不同的实验名称和相关的信息，同样可以使用关键字进行读取

![](https://files.mdnice.com/user/57394/69eb051c-3258-4083-8f94-62a966474d8a.png)

下面，我来读取里面的某个实验，比如说C5： Cloud-Circulation Coupling in a Changing Climate (C5)

![](https://files.mdnice.com/user/57394/07d1a7b8-353c-46d5-8e3e-3dba281079bd.png)

同样，可以得到一些实验的数据和结果

![](https://files.mdnice.com/user/57394/021aeaaf-74d7-4e0d-ae61-1ce677bf6812.png)

其中，包括控制试验：

AMIP_CNTL:
 -     description: ICON-AMIP Control simulation(s) for the C5 project.
 
增温试验：

AMIP_P4K:
-     description: ICON-AMIP +4K simulation(s) for the C5 project.

再往下，就是需要读取某个变量了，这一步就需要用到``to_dask()`命令了，将数据转换为类似xarray的格式，然后进行读取。
{% endraw %}
