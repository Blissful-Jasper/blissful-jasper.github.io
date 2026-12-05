---
layout: post
title: "ICON ｜ 使用mkexp运行一个实例"
date: 2026-06-17
categories: [数据处理与工具]
tags: ["ICON"]
excerpt: "首先需要一个个人的用户，新建一个文件夹，然后copy一份ICON环境，并加载对应的package 、 试验的类型，可以进入以下路径进行查看 运行一个ICON脚本，必须指定使用的账户以及实验的类型 、项目的账户，必须属于一个项目里，并包含账户 在run目录下，可以发现一个名称为take01.confi…"
---
{% raw %}
## 准备环境和配置

首先需要一个个人的用户，新建一个文件夹，然后copy一份ICON环境，并加载对应的package

```bash
mkdir mkexp-hands-on
cd mkexp-hands-on
cp -Ruv /work/mh0287/m221078/mkexp-hands-on/src/icon-mpim .
cd icon-mpim
export ICON_BUILD_DIR=/work/mh0287/m221078/mkexp-hands-on
module load $PWD/etc/Modules/icon-levante
cd run
```

## 运行步骤

1、 试验的类型，可以进入以下路径**进行查看**

运行一个ICON脚本，必须指定使用的账户以及实验的类型

```python
**/home/m/m******/mkexp-hands-on/icon-mpim/run/mkexp/types**
```

2、项目的账户，必须属于一个项目里，并包含账户

在run目录下，可以发现一个名称为`take01.config` 的文件，修改这个文件，然后在最上面加上试验名称和用户名称

`vi take01.config`

试验名称为：

`EXP_TYPE:AES/coupled-R02B04L90`

`ACCOUNT:mh1049`

```bash

EXP_TYPE=AES/coupled-R02B04L90
ACCOUNT=mh1049

# Put your changes above! Do not change this line nor below!
EXP_OPTIONS = output/coupled_test
FINAL_DATE = 2014-01-25
[jobs]
  [[run]]
    qos = training
    use_cpu_mask = false
    use_hostfile = false
    use_mpmd = false
    time_limit = 5
  [[mon]]
    upload_url = https://swift.dkrz.de/v1/dkrz_ab706996-c2d5-4e25-996d-51d7c85f416b/mkexp-hands-on-2025-11-27/$USER/?temp_url_sig=8de2989354ee15b64aa239912f1a9b015158b370&temp_url_prefix=&temp_url_expires=2025-12-03T23:38:35Z
```

3、运行脚本，生成`take01.run_start`

去脚本的生成路径

`cd /home/m/m******/icon_model/icon-mpim/experiments/take01/scripts`

![](https://files.mdnice.com/user/57394/da16ca74-a9f1-41f5-a79a-41e408fda123.png)

使用模式自带的命令通过你写好的配置文件，生成运行的脚本

```bash
../utils/mkexp/mkexp take01.config
```

4、 去到脚本的路径，然后运行命令：

```bash
sbatch take01.run_start
```

可以通过 `squeue -u $USER`查看作业提交的进展，如果配置成功，则会在节点上运行超过3min，如果很快结束，大概率是配置失败了。

如果配置失败，建议重新复制一份配置文件，并重新生成脚本，防止旧的脚本没有被成功修改覆盖

5、`https://s.gwdg.de/yTvZZZ`

在以上网页上查看运行结果

![](https://files.mdnice.com/user/57394/27ce564b-17b3-43f6-aa7c-b2217607b489.png)

![](https://files.mdnice.com/user/57394/731fa9a2-f9bd-4f78-9fce-f75a00e21b7d.png)
{% endraw %}
