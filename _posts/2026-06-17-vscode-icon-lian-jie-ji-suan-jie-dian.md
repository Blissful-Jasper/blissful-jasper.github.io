---
layout: post
title: "Vscode ｜ ICON ｜ 连接计算节点"
date: 2026-06-17
categories: [数据处理与工具]
tags: ["VS Code"]
excerpt: "现在本地终端上登陆levante： 然后使用salloc 命令，提交交互节点，等待分配一个项目号： 先排会队，等待排队成功后，会得到一个编号： 然后，从vscode的终端进去，连接这个计算节点就可以了："
---
{% raw %}
## 连接计算节点

现在本地终端上登陆levante：
![](https://files.mdnice.com/user/57394/3375406e-f78d-4d55-bac2-f49c9dd1444e.png)

然后使用salloc 命令，提交交互节点，等待分配一个项目号：

```python
salloc --partition=compute --nodes=-1 --time=08:00:00 --account mh1498
```

先排会队，等待排队成功后，会得到一个编号：

![](https://files.mdnice.com/user/57394/b3a8ed3a-3c8b-4b32-9e40-8304221582c4.png)

然后，从vscode的终端进去，连接这个计算节点就可以了：

```python
ssh -X 分配的编号名称
```

![](https://files.mdnice.com/user/57394/f2141ac9-5e0a-4481-9421-a4fbaeda2ef4.png)
{% endraw %}
