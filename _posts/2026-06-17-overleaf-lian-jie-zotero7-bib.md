---
layout: post
title: "Overleaf ｜ 链接Zotero7 ｜ bib"
date: 2026-06-17
categories: [数据处理与工具]
tags: ["LaTeX"]
excerpt: "在overleaf中直接链接到zotero中，方便索引文献 访问您的Overleaf 帐户设置页面。 https://www.overleaf.com/user/settings 向下滚动帐户设置列表到参考文献管理器部分，然后选择Zotero 集成的链接。 如果尚未登录 Zotero 帐户，系统会提…"
---
{% raw %}
## 写在前面

在overleaf中直接链接到zotero中，方便索引文献

### 1、Zotero 集成

访问您的Overleaf 帐户设置页面。
- https://www.overleaf.com/user/settings

向下滚动帐户设置列表到参考文献管理器部分，然后选择Zotero 集成的链接。

如果尚未登录 Zotero 帐户，系统会提示您登录。如果您尚未登录Zotero，请继续登录。选择“接受默认值”以完成将 Zotero 与您的 Overleaf 帐户关联的过程。

成功关联 Zotero 后，您的 Overleaf 帐户设置将更新，以确认您的 Zotero 帐户已关联到您的 Overleaf 帐户。

![](https://files.mdnice.com/user/57394/bd6bf263-4a2b-4ec8-93a0-c9611b21ce2c.png)

## 2、使用 Zotero 向 Overleaf 项目添加参考文献

将 Zotero 与您的 Overleaf 帐户关联后，可以通过两种方式向您的项目添加参考文献。

- 1、导入 Zotero 的“我的图书馆”或各个群组图书馆，创建一个只读（不可编辑）.bib文件，并将其与您的 Zotero 帐户同步。如果您在 Zotero 中更新了参考文献数据，您可以指示 Overleaf 更新（刷新）该.bib文件，使其与 Zotero 中的更改同步。观看下方视频，了解如何从 Zotero 导入参考文献。

- 2、可以通过配置高级参考文献搜索功能，从 Zotero 帐户导入单个参考文献。在 Zotero 中找到的任何参考文献，以及随后被引用的任何参考文献，都会添加到您项目中的一个可编辑文件中 .bib

下面介绍第一种方法，即批量导入参考文献以创建不可编辑的 .bib文件。

第二种是一直在用的，来看看第一种会不会更高效一点。

首先，随便找个AGU的模版，zotero中直接自带可以搜索出来。

![](https://files.mdnice.com/user/57394/394b93bd-865f-4035-bd59-2ffbfbd56df0.png)

在tex中添加对应的文献脚本：*.bib

upload-from zotero

![](https://files.mdnice.com/user/57394/dfec25de-07db-425f-9438-3317d271b51b.png)

随便修改一下名称和格式，进行create

![](https://files.mdnice.com/user/57394/56d2b68a-555d-4bdd-b3d4-0bc4207d08a8.png)
{% endraw %}
