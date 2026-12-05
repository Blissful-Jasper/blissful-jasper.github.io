---
layout: post
title: "NCL安装 ｜ M3 型片安装 ｜ Arm64 架构"
date: 2026-06-17
categories: [数据处理与工具]
tags: ["NCL"]
excerpt: "最近需要使用并安装ncl，之前都是在Linux系统上使用。那很方便，可以直接下载官网的源码解压之后export路径到~/.zshrc即可。 但是，最近尝试在mac上进行安装，遇到了麻烦。问题有二 使用conda进行安装，显示已经安装成功。 但是which ncl没有反应,not found 经过资料…"
---
{% raw %}
## 写在前面

最近需要使用并安装ncl，之前都是在Linux系统上使用。那很方便，可以直接下载官网的源码解压之后export路径到~/.zshrc即可。

但是，最近尝试在mac上进行安装，遇到了麻烦。问题有二

- 使用conda进行安装，显示已经安装成功。
但是`which ncl`没有反应,not found

![](https://files.mdnice.com/user/57394/a13bfbae-b4ac-4514-bbd9-8fb44a4ddf97.png)

经过资料搜索，查找分析发现是M3的芯片太新了，不支持ncl的架构。

## 前置条件

- 安装完成conda
- 安装完成 `xquartz`

`brew install --cask xquartz`

如何解决呢：

- 修改终端为Rosetta shell，然后安装 `osx-arm64` 平台的 NCL 包

## 解决方法1 - 修改终端为Rosetta shell

访达-应用程序-实用工具-终端-显示简介-使用Rosetta打开，勾上这个按钮。

![](https://files.mdnice.com/user/57394/14812846-e99f-4e66-b210-f0a56e5f2daa.png)

新建一个终端，测试是否成功。

输入：`arch`，显示i386则表示成功，原本得到的是arm64

![](https://files.mdnice.com/user/57394/c394d570-d2a6-4a6d-9bed-f81156a8066c.png)

然后，允许安装ncl的命令

`CONDA_SUBDIR=osx-64 conda create -n ncl_x86 python=3.11 ncl -c conda-forge`

![](https://files.mdnice.com/user/57394/fc84a94c-4aba-4535-81fb-b773391d8b3e.png)

测试绘图命令，可以正常出结果

- `ncl $NCARG_ROOT/lib/ncarg/nclex/gsun/gsun02n.ncl`

- `ncl $NCARG_ROOT/lib/ncarg/nclex/nug/NUG_multi_timeseries.ncl`

这种方法最简单

## 解决方法2

不修改shell，但是在 Apple Silicon (M1/M2/M3 芯片) 的 macOS 上强制 conda 创建并使用 Intel 架构 (x86_64, 即 osx-64) 的包环境

```python
CONDA_SUBDIR=osx-64 conda create -n rosetta python   # create a new environment called rosetta with intel packages.
conda activate rosetta
python -c "import platform;print(platform.machine())"
conda env config vars set CONDA_SUBDIR=osx-64  # make sure that conda commands in this environment use intel packages
conda deactivate rosetta
conda activate rosetta
echo "CONDA_SUBDIR: $CONDA_SUBDIR"

```

![](https://files.mdnice.com/user/57394/5c67fabc-e097-4555-bd06-d129ff12c006.png)

只要发现得到下面的信息。就可以正常使用官网conda的安装命令得到有解释器的ncl

![](https://files.mdnice.com/user/57394/3f69f959-79b9-43d1-9044-38d2f4543a0e.png)

```
conda create -n ncl_test -c conda-forge ncl
conda activate ncl_test
which ncl
```

![](https://files.mdnice.com/user/57394/bac27c73-f8b4-42af-a08b-92b077d5f0fd.png)

![](https://files.mdnice.com/user/57394/699fee99-4d8f-4266-8555-082f475f6cd2.png)

这里基本上就ok了

## 方法3

先安装gcc和gfortran，然后用conda 安装NCL

NCL需要gcc@7的动态链接库，需要找intel版本的gcc7的预编译包。下载并提取里面的lib文件夹，将该lib文件夹的路径添加到全局变量DYLD_LIBRARY_PATH
- https://sourceforge.net/projects/hpc/files/hpc/gcc/

```
export DYLD_LIBRARY_PATH=/path/to/your/lib:$DYLD_LIBRARY_PATH
```

## 参考链接

- https://github.com/conda-forge/miniforge/issues/165
- https://www.bilibili.com/opus/585944976397681037
- https://zhuanlan.zhihu.com/p/1899434091549538032

- https://github.com/conda-forge/miniforge/issues/165
{% endraw %}
