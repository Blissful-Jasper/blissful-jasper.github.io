---
layout: post
title: "Zotero ｜ infiniCloud ｜ WebDav ｜ 文献同步"
date: 2026-06-17
categories: [数据处理与工具]
tags: ["Zotero", "云与辐射"]
excerpt: "之前写过一个类似的贴子，之前是通过老师给的nass实现共享的，最近发现登不上了。于是，重新上网找了其他方法。需求只有两个： 、 白嫖内存，支持文献存储 、 可以实现多设备的文献贡献（Mac & Windows） 搜了一圈下来，主流的国产方法是通过坚果云+zotfile实现的，部分其他有通过阿里云盘基…"
---
{% raw %}
## 写在前面

之前写过一个类似的贴子，之前是通过老师给的nass实现共享的，最近发现登不上了。于是，重新上网找了其他方法。需求只有两个：

- 1、 白嫖内存，支持文献存储
- 2、 可以实现多设备的文献贡献（Mac & Windows）

搜了一圈下来，主流的国产方法是通过坚果云+zotfile实现的，部分其他有通过阿里云盘基于云服务器搭建的；基于百度网盘搭建；基于onedrive搭建。。。

最一劳永逸的是自己搭个nass然后做穿透，奈何居无定所，马上漂泊~~~已经开始考虑买云服务器了搭建云盘了。

第二种考虑是官网提供的可以进行WebDAV services的云盘：

- 除了第一个，其他存储空间都有点小。而且，试了第一个也没成功

- https://www.zotero.org/support/kb/webdav_services

![](https://files.mdnice.com/user/57394/b52eb1c2-2f4f-4a44-8834-6f8328dfd193.png)

后续，找到一个可以更大白嫖空间的网址。可以提供25Gb的内存空间，当然，这需要一点小技术进行注册。

## 基于infiniCloud文献同步 

### 用户注册

官网地址：

- https://infini-cloud.net/en/

![](https://files.mdnice.com/user/57394/b4ffb64b-24d7-4fcb-87c0-cd21abdd92d8.jpg)

我这已经注册完了，新用户需要先创建用户：

 - 1、create account
 
![](https://files.mdnice.com/user/57394/e628bace-5f70-498c-80ba-d24f0268c37d.png)

- 2、 注册信息填写
![image](https://files.mdnice.com/user/57394/3fa0be68-dff4-4f8b-b271-888731f3bf23.png)

- 3、 使用邮件，收到验证码进行注册

![](https://files.mdnice.com/user/57394/7c8c3470-e5e1-465c-a1de-15ed9554ebc9.png)

### 获取webDav用户信息 & 获取额外内存

- 登陆用户

![](https://files.mdnice.com/user/57394/e91e2b0d-bd54-4344-818f-a6ea26f022ef.png)

进入主页，点击**My Page**，打开apps connection

![](https://files.mdnice.com/user/57394/f6173673-8e29-4cd5-9b4d-2cecca2ed92e.png)

这样就得到了webDAV的地址和你的用户、密码。

- 注意，这里的密码需要保存，英文他只显示一次。下次在登陆如果不记住需要重置密码。

继续往下划拉，在红框处，可以输入**别人的分享码**，可以额外获得5GB存储容量。输入自己的是不行的hhh，问就是试过

![](https://files.mdnice.com/user/57394/3a20c934-5e1e-4b93-8fa7-b97ad9fa0a6f.png)

## zotero 同步

这里以我的是zotero7为例，先登录windows上的。

进入zotero-编辑-设置-同步-文件同步，同步方式选择WebDAV，输入刚刚获得的网址、用户名、和密码，点击验证服务器

![](https://files.mdnice.com/user/57394/898acf05-5c54-47f9-9496-78599e8f0db8.png)

正常来说，网络没有问题，密码和用户名输入正确就会显示设定成功。

![](https://files.mdnice.com/user/57394/4e779ace-2763-4282-a051-6af60ec86cc5.png)

一般来说，会开始自动同步你的文献，

![](https://files.mdnice.com/user/57394/75e260b1-ad5f-4df6-bfb8-d1f898ec0165.png)

也可以在网页主页查看同步的进展程度

![](https://files.mdnice.com/user/57394/4c5ad3d8-85f9-4f70-9467-a0fe6cf762d7.png)

总的来说，速度还可以。

- 在另外一台设备，只需要重复以上zotero登录，并设置同步方式即可。如果文献数量少的话，等一会应该就可以发现同步过来了。
{% endraw %}
