---
layout: post
title: "NCL ｜ mac环境下编译Fortran"
date: 2026-06-17
categories: [数据处理与工具]
tags: ["NCL"]
excerpt: "之前发现在mac环境里面很难装上NCL，后续发现装好了NCL，对于fortran脚本进行编辑又很困难，问题太多真让人头大。 以下是当前系统环境： 这里实现的流程是： 、 用 wrapit77 读取一个 stub 文件，自动生成 C wrapper 文件。把 NCL 的调用方式转成 Fortran 能…"
---
{% raw %}
## 写在前面

之前发现在mac环境里面很难装上NCL，后续发现装好了NCL，对于fortran脚本进行编辑又很困难，问题太多真让人头大。
以下是当前系统环境：

```
- mac ： M3
- ncl: /opt/local/bin/ncl，版本 6.6.2
- WRAPIT: /opt/local/bin/WRAPIT
- gfortran: 可用
- WRAPIT 在这台 arm64 Mac 上默认加了 -m32，会导致编译失败；需要用手动 arm64 编译链成功生成并让 NCL 加载了 A_2.so
```

这里实现的流程是：
- 1、 用 wrapit77 读取一个 stub 文件，自动生成 C wrapper 文件。把 NCL 的调用方式转成 Fortran 能接受的形式。

```bash
wrapit77 < "${stub}" > "${base}_W.c"
```

- 2、用 C 编译器把刚才生成的 C wrapper 编译成目标文件 .o

```bash
"${CC}" -std=gnu89 -DNeedFuncProto -fPIC \
    -isysroot "${SDKROOT}" \
    -I"${NCARG_INCLUDE}" \
    -c "${base}_W.c" -o "${base}_W.o"
```

- "\${CC}"：C 编译器，比如 gcc 或 clang
- -std=gnu89：按 GNU89 的 C 标准编译
因为老 WRAPIT 生成的 C 代码常常更兼容这个老标准
- -DNeedFuncProto：定义一个宏 NeedFuncProto
一般是为了兼容某些老头文件或函数声明方式
- -fPIC：生成位置无关代码
动态库必须这样编译
- -isysroot "\${SDKROOT}"：指定 macOS SDK 路径
- -I"\${NCARG_INCLUDE}"：加入 NCL/NCAR 的头文件目录
- -c "\${base}_W.c"：只编译，不链接
- -o "\${base}_W.o"：输出目标文件

- 3、用 Fortran 编译器把你的 Fortran 源码编译成目标文件。

```
"${FC}" -fPIC \
    -c "${src}" -o "${base}.o"
```

- 4、 把前面两个目标文件链接成一个动态可加载模块 \${base}.so

```bash
"${FC}" -bundle -flat_namespace -undefined suppress \
    -Wl,-syslibroot,"${SDKROOT}" \
    -o "${base}.so" \
    "${base}_W.o" "${base}.o"
```
{% endraw %}
