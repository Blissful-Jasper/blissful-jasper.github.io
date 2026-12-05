---
layout: post
title: "cdo ｜ 处理CMIP6时间大小不一致"
date: 2026-06-17
categories: [数据处理与工具]
tags: ["CDO"]
excerpt: "好吧，来金华招个生本来想放松一下，结果连着下雨，在酒店刷了5部生化危机。闲着也是闲着，索性打开电脑来记录一下之前遇到的问题。 就是说，之前不是开始搞模式评估么，由于用的是daily的资料，当时发现在用ncl做滤波时，不同模式的time的calendar的类型会影响滤波的代码，最后是通过手动修改存在问…"
---
{% raw %}
## 写在前面

好吧，来金华招个生本来想放松一下，结果连着下雨，在酒店刷了5部生化危机。闲着也是闲着，索性打开电脑来记录一下之前遇到的问题。

就是说，之前不是开始搞模式评估么，由于用的是daily的资料，当时发现在用ncl做滤波时，不同模式的time的calendar的类型会影响滤波的代码，最后是通过手动修改存在问题的calendar为standard类型解决的。

但是，最近又发现一个问题。和之前类似，由于每个模式设置的一年定义的时间长度不同，例如，有的模式是一年恒定为365天（BCC-CSM2-MR），有的为360天（UKESM1-0-LL），这就使得同样选取10年的数据，与观测数据对比时截取的时间长度不一致。

最烦人的是360天的模式他是每个月都有30天，连2月也有30天。

最后处理的办法最终是这样的：

- 1、对于366和365不匹配的问题，去掉2月的最后一天，也就是29号
- 2、对于2月有30天的数据，同时去掉第30天数据
- 3、对于一个月有31天，只取1-30天

这样对于模式数据和观测数据同样这样处理，就能保证时间长度上是一致的；想来想去，感觉如果看统计的结果，其实也没有这么麻烦，这几天的数据对于最后结果应该不会有太大的影响；但是，也还是记录一下，用cdo也是一行命令的事儿。

## cdo 命令

通过cdo，可以同时进行多个命令的计算，比如截取指定月份、年份的数据，去除指定天数的数据，对于多个文件，只需要结合一个shell脚本循环迭代即可。

```bash
#!/bin/bash

# 设置输入和输出文件夹
input_dir="/DatadiskExt/pr_cmip6"
output_dir="${input_dir}/prepocess_2000-2009"

# 创建输出文件夹（如果不存在）
mkdir -p "$output_dir"

# 遍历输入文件夹中的所有.nc文件
for nc_file in "$input_dir"/*.nc; do
    # 提取文件名（不带路径）
    filename=$(basename "$nc_file")
    
    # 提取模型名称
    model_name=$(echo "$filename" | sed -n 's/.*day_\([A-Za-z0-9-]*\)_historical.*/\1/p')

    # 构建输出文件名
    output_file="$output_dir/${model_name}_2000-2009.nc"

    # 检查输出文件是否已经存在
    if [ -f "$output_file" ]; then
        echo "Output file $output_file already exists, skipping $filename"
    else
        # 运行cdo命令
        cdo -selyear,2000/2009 -selday,1/30 -delete,month=2,day=29,30 "$nc_file" "$output_file"
        
        # 检查命令是否成功
        if [ $? -eq 0 ]; then
            echo "Processed $filename and saved as $output_file"
        else
            echo "Failed to process $filename" >&2
        fi
    fi

done

```

## 总结

这里通常需要提前将多个nc文件放在同一个文件夹下，如果不在同一个文件需要调整循环的代码。总体上，处理速度还是很快的，处理之后的数据时间长度也是一致的。

```python

ds_good = xr.DataArray(good_models_data,
                  coords={'time': time, 'lat': lat, 'lon': lon},
                  dims=['time', 'lat', 'lon'],
                  attrs={'desciption':'good models multi mean'})
    
```

后续，做计算时间平均后，可以直接将平均后的array格式数组手动创建为一个新的dataarray格式，然后修改其时间格式为datetime64，这样就方便后续计算了，避免cmip6模式之间时间格式不一致的问题。
{% endraw %}
