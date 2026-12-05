---
layout: post
title: "Webjs ｜ vscode快捷键 ｜ 基础知识点"
date: 2026-06-17
categories: [数据处理与工具]
tags: ["Web 前端"]
excerpt: "html:5 使用tab键后得到： 在body中输入信息：我的第一个网页，ctrl + s保存，通过open in browser插件可以直接右击在浏览器中打开： 通过在vscode中勾选以下两个选项， 可以直接实现，通过!+tab快速创建文件 option+shift+f option + 箭头上…"
---
{% raw %}
## 快捷键
### 快速生成html
英文输入:
**html:5**

![](https://files.mdnice.com/user/57394/cd64bc6c-3cdd-4c4f-8bdb-355bfdbc5e80.png)
使用tab键后得到：

![](https://files.mdnice.com/user/57394/17645fbc-6c30-4039-bcfa-007a9b62ad09.png)

在body中输入信息：我的第一个网页，ctrl + s保存，通过open in browser插件可以直接右击在浏览器中打开：

![](https://files.mdnice.com/user/57394/5950ca52-6310-47c1-b2d6-52d6d544d78f.png)

通过在vscode中勾选以下两个选项，
![](https://files.mdnice.com/user/57394/29264eb1-6c38-45ed-984f-c2c340f37343.png)
可以直接实现，通过!+tab快速创建文件

## 快速格式化代码

option+shift+f

## 快速移动指定行内容
option + 箭头上键（up）

## 快速复制一行代码
option + shift + 箭头上键（up）

## 快速保存
ctrl+s
## 快速查找
ctrl+f

## 快速替换
ctrl+h

## 主要标签

### html

```html
<html>
  ....
</html>
```

### body

定义文档的主体：
  - 超链接
  - 图片
  - 文本
  - 表格
### head

定义文档的头部，一般不可见

### title
写在head中，显示在标题栏或者状态栏
### meta （单标签）
描述文档的属性和关键词，比如编码格式

## 注释
ctrl+/

```html
<!-- zhushi   -->
```

## 标题

h1-h6，快速生成以上标题：

```h$*6```

*表示通配符，这里后面的数字表示要生成的标题数量，5就是五个标题数量

![](https://files.mdnice.com/user/57394/3722b8af-abf4-451b-982d-e807ced8c17e.png)

![](https://files.mdnice.com/user/57394/a384f66f-9f19-4854-812a-7cc0f90f1bb8.png)

并且可以通过aligh='left'|'center'|'right'进行标题位置的设置。

命令为：

```html
<h1 align='center'>一级标题</h1>
<h2 align='right'>二级标题</h2>
<h3 align='left'>三级标题</h3>
```

但是不建议这样使用，后续通过css更方便

## 段落

通过` <p> `进行定义,通过` <br> `进行换行

```
<p> 这是一个段落    </p>
<p> 这是另一个段落    </p>
<p> 床前明月光，<br/>疑是地上霜。    </p>
```

![](https://files.mdnice.com/user/57394/b153ee56-64ff-4d9d-a4f3-307d34e1e74e.png)

通过`<hr/> `创建水平线

```html
<hr color="red" height="10px" width="100px" size="10px" align="center" noshade="noshade" />
```

![](https://files.mdnice.com/user/57394/4e799adf-a53a-4c4a-8217-15fa0fcdb17b.png)

## 图片

单标签，命令为： `<img> `,

```html
<img src="1.jpg" alt="美女啊" width="200" title="喜欢呀">
```

参数分别表示：
- 路径
- 文本
- 图片宽度
- 图片信息（用的较少

![](https://files.mdnice.com/user/57394/43c21cd0-1a09-488e-b573-0ef6751d8541.png)

### 图片路径
- 绝对路径
  - 完整带有盘符的路径（`src='E:/1.jpg'`）
- 相对路径
  - 处于同一个文件夹下的文件名称
    - 子级（`src='./img/1.jpg'`）
    - 父级（`src='../img/1.jpg'`）
    - 同级（`src='./1.jpg'`）
- 网络路径
  - 网络链接（`src='https:**1.jpg'`）
  
  
### 简单使用

```html
    <div style="text-align:center;"></divstyle>
        <img src="./1.jpg" width="50">
        <h3> 理想型 </h3>
        <p> 美女与野兽></p>
        <p> 喜欢,2000元起</p>
    </div>
```

  
![](https://files.mdnice.com/user/57394/2d5fcf1d-af98-4fb2-bd47-d08bb2b0ebdd.png)

## 总结

以上学习了html中的基本知识点以及快捷键，包括一些常用的标签的使用。
{% endraw %}
