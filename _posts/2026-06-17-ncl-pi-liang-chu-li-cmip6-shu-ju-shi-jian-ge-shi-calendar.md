---
layout: post
title: "NCL ｜ 批量处理cmip6数据时间格式 ｜ calendar"
date: 2026-06-17
categories: [数据处理与工具]
tags: ["NCL"]
excerpt: "之前，介绍过处理CMIP6数据时遇到的一个问题，即使用cdo插值时会由于时间calendar不标准而提示报错。解决方法就是使用cdo 的 setcalendar命令将其转换为standard 的形式。对于一个文件，我们可以直接手动处理一下，但是最近需要处理多个model的数据。总不能一个一个去看哪个…"
---
{% raw %}
## 写在前面

之前，介绍过处理`CMIP6`数据时遇到的一个问题，即使用`cdo`插值时会由于时间`calendar`不标准而提示报错。解决方法就是使用cdo 的 `setcalendar`命令将其转换为`standard` 的形式。对于一个文件，我们可以直接手动处理一下，但是最近需要处理多个model的数据。总不能一个一个去看哪个模式需要去转换吧，于是写了个一个ncl脚本，结合cdo指令去批量处理。

## Ncl脚本 

其实ncl我根本没学过，但是实现部分不涉及到数据本身的处理，只需要实现一些基础的判断就好。将需要处理的数据挑选出来，剩下的交给cdo就好。

- 遍历所有nc文件
- 判断nc文件的time类型
- 如果时间类型为：proleptic_gregorian。则进行格式转换
- 加入判断脚本防止重复处理相同的文件

```python

; Author: Jasper (June 2024)
; How to use cdo to process the time calendar in Netcdf file
;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;

load "/Users/xpji/.conda/envs/ncl/lib/ncarg/nclscripts/contrib/kf_filter.ncl"
begin
    ; 定义输入文件夹和输出文件夹路径
    input_dir = "/Datadisk/CMIP6_daily2/pr/"
    output_dir = "/Datadisk/CMIP6_daily2/pr/stand_pr/"

    ; 获取输入文件夹中的所有文件名
    files = systemfunc("ls " + input_dir + "*.nc")
    print("Files to be processed: " + files)
    
    ; 循环遍历所有文件
    nfiles = dimsizes(files)
    do i = 0, nfiles-1
        input_file = files(i)
        basename = systemfunc("basename " + input_file)
        output_file = output_dir + "stand_" + basename

        ; 打印当前处理的文件名
        print("Processing file: " + input_file)

        ; 打开 NetCDF 文件
        f = addfile(input_file, "r")
        
        time := f->time
        
        calendar = time@calendar
        ; 打印当前处理的 calendar 属性
        print("Calendar type: " + calendar)

        ; 检查 calendar 是否为 proleptic_gregorian
        if (calendar .eq. "proleptic_gregorian") then
            ; 检查输出文件是否已存在
            if (isfilepresent(output_file)) then
                print("Output file already exists. Skipping: " + output_file)
                continue
            end if

            print("Calendar is proleptic_gregorian. Converting to gregorian using CDO...")
            ; 使用系统命令调用 CDO 进行转换
            system("cdo setcalendar,standard " + input_file + " " + output_file)
            print("Conversion complete. Output saved to " + output_file)
        else if (calendar .eq. "365_day") then
            print("Calendar is 365_day. Skipping file: " + input_file)
            system("cp " + input_file + " " + "/Datadisk/CMIP6_daily2/pr/stand_pr/.")
        else
            print("Calendar is not proleptic_gregorian. No conversion needed.")
            system("cp " + input_file + " " + "/Datadisk/CMIP6_daily2/pr/stand_pr/.")
        end if
        end if

    end do
end

```

## 总结

以上通过cdo+ncl脚本实现cmip6多个model数据时间calendar的转换，以进行下一步的批量插值。

ncl可以结合linux基础指令以及其他外部命令(如cdo），非常方便。
{% endraw %}
