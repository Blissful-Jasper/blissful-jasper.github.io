---
layout: post
title: "cdo ｜ 处理非结构化网格数据"
date: 2026-06-17
categories: [数据处理与工具]
tags: ["CDO"]
excerpt: "最近在处理水球数据，又是遇到一种新的网格。本来是为了测试风暴解析模式在增温下的差异，直接给我滤波后的数据非常之魔幻。 就是非常之扯淡奇怪 一通溯源，追追追到后面，原来是第一步转换格式那处理出了问题，我还是用的对heapix的网格的转换代码进行处理的，导致转换后的插值的数据是错误的： 终于想明白了，即…"
---
{% raw %}
## 写在前面

最近在处理水球数据，又是遇到一种新的网格。本来是为了测试风暴解析模式在增温下的差异，直接给我滤波后的数据非常之魔幻。
![](https://files.mdnice.com/user/57394/086d59e5-b8ca-4459-a95b-8005df814ab9.png)
就是非常之扯淡奇怪

一通溯源，追追追到后面，原来是第一步转换格式那处理出了问题，我还是用的对heapix的网格的转换代码进行处理的，导致转换后的插值的数据是错误的：

![、](https://files.mdnice.com/user/57394/7e2d67fa-b595-4aa8-a68a-7825e153ec83.png)

终于想明白了，即之前的healpix网格后，这种网格属性是unstructured。使用gpt想要通过python来进行经纬度网格的转换问了半天，没给我问明白，后来发现cdo可以直接处理。而且，一遍的双线形插值好像不太可行。这里使用的Nearest neighbor remapping，remapnn。或者remapdis也行。

前提是，你的nc数据本身带有网格信息，然后再使用cdo命令的时候，他会自动识别对应的网格属性，最终实现经纬度网格的转换。转换成功后的网格果然正常了，而且滤波的结果也比较合理

![](https://files.mdnice.com/user/57394/f9ba6b39-557f-4f33-b23b-18707bd3d9bf.jpg)

## cdo 命令

下面是主要的实现命令：
- 读取输入文件 → 选择变量 rlut → 最近邻插值到 1°×1° 网格 → 输出压缩的 NetCDF4 文件

```python
cdo -L -f nc4 -z zip remapnn,r360x181 -selname,rlut "$infile" "$tmp_out"
```

这里再补充一下对于高度层数据的垂直插值：

最终再进行滤波，得到以下结果：

![](https://files.mdnice.com/user/57394/b5a96142-d44e-4338-8aa2-f32492c0b044.png)
{% endraw %}
