---
layout: post
title: "cdo ｜ shell ｜ 批量插值 ｜ netcdf"
date: 2026-06-17
categories: [数据处理与工具]
tags: ["CDO"]
excerpt: "近期，开始处理CMIP6模式数据，之前下数据给我下麻了。daily的资料也太大了吧。。。。而且cmip6模式之间还有区别，分辨率不同，一年定义的时间长度不同。。。 由于不同的模式数据的分辨率之间各不相同，为了方面后续分析，这里对于数据进行插值处理。而每个文件单独进行插值，无疑会浪费时间。因此，通过s…"
---
{% raw %}
## 前言

近期，开始处理CMIP6模式数据，之前下数据给我下麻了。daily的资料也太大了吧。。。。而且cmip6模式之间还有区别，分辨率不同，一年定义的时间长度不同。。。

- 由于不同的模式数据的分辨率之间各不相同，为了方面后续分析，这里对于数据进行插值处理。而每个文件单独进行插值，无疑会浪费时间。因此，通过shell脚本结合cdo 插值命令可以实现高效、快速的多nc文件的插值。

## 代码运行逻辑
- 运行下面的脚本之前，需要保证你已经成功安装了`cdo`软件。这里插值的分辨率为`2.5x2.5°`,脚本如下所示，我先将所有要处理的nc文件放到了一个文件夹下 `/Users/CMIP6_His_nc/`,然后将插值后的数据存放到`/Users/CMIP6_His_nc/interp_2.5/`下面

## 具体代码

- 这里需要一点shell的知识，其实熟悉python或者matlab很容易上手，基本差不多的流程，逻辑很简单：无非是循环加上插值的命令，代码会看懂就可以了。

```bash
#!/bin/bash

cd /Users/CMIP6_His_nc/

output_folder="/Users/CMIP6_His_nc/interp_2.5/"

if [ ! -d "$output_folder" ]; then
    mkdir -p "$output_folder"
fi

for file in *1997-2014.nc 
do
   
    filename=$(basename -- "$file")
    filename_no_ext="${filename%.*}"

   
    echo "Interpolating $filename"
    cdo remapcon,r144x73 "$file" "${output_folder}${filename_no_ext}_interp_2.5x2.5.nc"
done

echo "All files processed."
```

- 在这里，推荐使用`remapcon`质量守恒插值方法，特别是对于降水数据，经过测试这种插值方法是最保险的。

将以上脚本保存为sh文件，在Linux 命令行，输入 `sh 文件名.sh` 即可运行。

## 运行记录

![process](https://files.mdnice.com/user/57394/fee9467a-498d-4437-ba60-ece3063d99b9.png)

ps：方法很简单，但是挺实用的，对于我这种懒人来说很顺手
{% endraw %}
