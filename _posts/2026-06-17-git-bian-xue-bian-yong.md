---
layout: post
title: "Git ｜ 边学边用"
date: 2026-06-17
categories: [数据处理与工具]
tags: ["Git"]
excerpt: "查看远程仓库，已有的git 查看当前目录下的文件状态，有多少是新的修改 查看主要的目录中所具体的修改 提交指定文件夹的修改"
---
{% raw %}
```python
git remote -v
```

- 查看远程仓库，已有的git

```python

git status
```

- 查看当前目录下的文件状态，有多少是新的修改

```python
git diff wave_tools/ | head -100
```

- 查看主要的目录中所具体的修改

```python
git add wave_tools/
```

- 提交指定文件夹的修改
{% endraw %}
