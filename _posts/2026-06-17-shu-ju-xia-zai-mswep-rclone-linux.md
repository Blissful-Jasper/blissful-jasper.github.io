---
layout: post
title: "数据下载 ｜ MSWEP ｜ rclone ｜ linux"
date: 2026-06-17
categories: [数据处理与工具]
tags: ["数据下载", "降水"]
excerpt: "好久没有下载数据了，最近发现一个没怎么用过的降水数据，通过观测与再分析的融合，覆盖整个热带地区。并且时间从1979开始到现在，包含daily和3-hourly的资料。 多源加权集合降水（MSWEP）是一个亚日降水数据集，具有0.1°分辨率，覆盖全球，时间跨度从1979年至今。它以近实时的方式更新，延…"
---
{% raw %}
## 写在前面 

好久没有下载数据了，最近发现一个没怎么用过的降水数据，通过观测与再分析的融合，覆盖整个热带地区。并且时间从1979开始到现在，包含daily和3-hourly的资料。

多源加权集合降水（MSWEP）是一个亚日降水数据集，具有0.1°分辨率，覆盖全球，时间跨度从1979年至今。它以近实时的方式更新，延迟仅为三小时，因此适用于业务应用，并可用于快速查看近期异常降水事件及其背景。目前尚无其他降水数据集具备这些特性。MSWEP也存在一些局限性，例如产品中包含的每日雨量计观测数据数量随时间和空间变化，使用的降水概率分布基于再分析数据，且未对雨量计漏报进行校正。 

主要优势：

- MSWEP 提供每 3 小时 0.1° 的高分辨率、全球覆盖范围以及从 1979 年开始的长期记录。
- 是少数几个纳入每日雨量计观测数据的降水数据集之一，也是唯一一个考虑雨量计报告时间的数据集，这对于最大限度地减少卫星/再分析估计值与雨量计观测值之间的时间不匹配至关重要。
- 将雨量计、卫星和（再）分析降水估算结果相结合，分别提高了雨量计密集区域、对流主导区域和锋面主导区域的性能。

主要局限性：

- MSWEP模型中每日纳入的雨量计观测数据数量因地区和时间段而异。在一些地区，例如非洲，雨量计观测数据数量相当低，这可能会对模型性能产生负面影响。 

- MSWEP 最新版本中的降水概率分布气候学是基于 ERA5 的，但遗憾的是，这会导致峰值被低估，而毛毛雨被过度估计。

- 当前版本的近实时扩展程序不包含每日仪表修正功能。

> 官网链接
>
> https://climatedataguide.ucar.edu/climate-data/global-high-resolution-precipitation-mswep

进入链接，找到数据访问很清楚：

![](https://files.mdnice.com/user/57394/d57eabf6-16f6-4f14-83cb-5fca5663382d.png)

点击进入，跳转一个网页，进行request access

![](https://files.mdnice.com/user/57394/37a89feb-1eee-460a-88f5-d5f217dc8613.png)

获取数据需要你填写一个表单，一些个人信息和使用利用，填入你的邮箱

![](https://files.mdnice.com/user/57394/c99f7f74-2d92-4e6d-8519-02cd140dce79.png)

大概几分钟之后，就会收到邮件，是通过谷歌存储的方式进行访问的：

![](https://files.mdnice.com/user/5394/b3eef906-c09d-43dc-9953-43c1d393eac0.png)

![](https://files.mdnice.com/user/57394/937a352a-74ed-46e3-8b6f-20967e622bf0.png)

## 批量下载

之前没怎么用过谷歌网盘的方式，进行批量下载。通过GPT，这里提供了一种方便的形式：rclone。

这是一个进行云存储的重要工具，可以将云存储数据进行备份、加密、下载、迁移等等

- https://rclone.org/

在Mac的终端，需要先按照这个软件：

```python
brew install rclone
```

然后配置 Google Drive：

```python
rclone config
```

将你要下载的数据目录的链接喂给GPT，他会教你配置，比如说我这里是为了下载daily的past资料，直接将路径发给GPT，他会告诉你：

按提示做，大致是：

```python
n
name> mswep_daily
Storage> drive
client_id> 
client_secret> 
scope> drive.readonly
```

如果它问 root_folder_id，填这个：

```python
1OxzOSCe-TqGEDWE3urvZFEwLTYSX7vk-
```

### 下载全部nc文件

```
mkdir -p /Users/你的用户名/data/MSWEP_daily

nohup rclone copy mswep_daily: /Users/你的用户名/data/MSWEP_daily \
  --include "*.nc" \
  --transfers 4 \
  --checkers 8 \
  --progress \
  > mswep_download.log 2>&1 &
  
```

### 下载指定年份数据

```
mkdir -p /Users/你的用户名/data/MSWEP_daily_1979_1983

nohup rclone copy mswep_daily: /Users/你的用户名/data/MSWEP_daily_1979_1983 \
  --include "1979*.nc" \
  --include "1980*.nc" \
  --include "1981*.nc" \
  --include "1982*.nc" \
  --include "1983*.nc" \
  --exclude "*" \
  --transfers 4 \
  --checkers 8 \
  --progress \
  > mswep_1979_1983.log 2>&1 &
  
    
```

浏览下载日志：

![](https://files.mdnice.com/user/57394/fe6655a6-3a46-4533-8d24-cad62c6c78fe.png)

## 检验下载数据结果

![](https://files.mdnice.com/user/57394/1932c5ae-220f-48dc-aced-547f87a54d02.png)
{% endraw %}
