---
layout: post
title: "python ｜ 发布库"
date: 2026-06-17
categories: [数据处理与工具]
tags: ["Python"]
excerpt: "需要准备的py文件如下所示，还需要一个readme.md的说明 切换到该目录下，首先保证几个库都有，然后进行初步的打包、上传 上传网址有点不确定，上传之后会要求输入api-token，正常数据并上传成功后，完成。"
---
{% raw %}
## 教程

需要准备的py文件如下所示，还需要一个readme.md的说明

![](https://files.mdnice.com/user/57394/38c917ad-4d4c-4982-bb99-6dedad9395b8.png)

## 打开conda prompt

切换到该目录下，首先保证几个库都有，然后进行初步的打包、上传

```
# Install needed tools
pip install setuptools wheel twine build

# Build the package
python -m build

# Upload to PyPI test server first (recommended)
twine upload --repository-url https://test.pypi.org/legacy/ dist/*

```

上传网址有点不确定，上传之后会要求输入api-token，正常数据并上传成功后，完成。

![](https://files.mdnice.com/user/57394/f8bd7a2f-a899-4d22-8642-390302d219f7.png)

![](https://files.mdnice.com/user/57394/64eb97cc-9a22-4fc5-9da3-96a87948d099.png)

![](https://files.mdnice.com/user/57394/405530fb-688b-4448-8738-967ea7658544.png)

![](https://files.mdnice.com/user/57394/9533cf30-7cf9-4554-974f-53d1754fee50.png)
{% endraw %}
