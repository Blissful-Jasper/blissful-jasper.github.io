---
layout: post
title: "Webjs ｜ 表单 ｜ 列表 ｜ 标签 ｜ 基础知识点2"
date: 2026-06-17
categories: [数据处理与工具]
tags: ["Web 前端"]
excerpt: "通过命令a来创建超链接，以href=\"url\"为链接的属性。 通过锚点id名称，可以实现当前页面的链接跳转，示例： 还有列表标签，有序列表通过ol和li实现，无序列表通过ul和li实现，且可以相互嵌套： 此外，还可以进行自定义的列表标签，通过dl、dt、dd实现。 这里实现一个简单的博客的列表标签的…"
---
{% raw %}
## 超文本链接

通过命令`<a>`来创建超链接，以`href="url"`为链接的属性。

通过锚点id名称，可以实现当前页面的链接跳转，示例：

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>超链接</title>
    <style>     
     p{
         margin: 20px;
         padding: 0;
         height: 100px;
     }

    </style>
</head>
<body>
   
    <a href="#text4">跳转到文本4</a>
    <p id="text1">文本1</p>
    <p>文本2</p>
    <p>文本3</p>
    <p id="text4">文本4</p>
    <a href="#text1">跳转到文本1</a>

    <p>文本5</p>
    <a href="#">跳转到顶部</a>
</body>
</html>
```

![](https://files.mdnice.com/user/57394/515154a4-bad5-4812-97f2-0ba705aa07c3.png)

## 文本标签

![](https://files.mdnice.com/user/57394/a3a02f67-83ef-4554-8509-3197cf5e414e.png)

还有列表标签，有序列表通过`<ol>和<li>`实现，无序列表通过`<ul>和<li>`实现，且可以相互嵌套：

```html
<body>
    <em>定义着重文本 </em>
    <b> 定义粗体文本 </b>
    <i> 定义斜体文本 </i>
    <strong> 定义加强语气 </strong>
    <sub>定义上标 </sub>
    <sup> 定义下标</sup>
    <del>  定义删除 </del>
    <span>  元素没有特别含义</span>
    <ol>
        <li>list 1</li>
        <li>list 2</li>
        <li>list 3</li>

    </ol>
    <ol type="a">
        <li>list 1</li>
        <li>list 2</li>
        <li>list 3</li>

    </ol>
    <ol type="I">
        <li>list 1</li>
        <li>list 2</li>
        <li>list 3</li>

    </ol>

    <ul type="display">
        <li>list 1</li>
        <li>list 2</li>
        <li>list 3</li>

    </ul>
    

</body>
```

![](https://files.mdnice.com/user/57394/9f23fcd9-da8a-46a0-a99b-e9bf783ea5d0.png)

此外，还可以进行自定义的列表标签，通过`<dl>、<dt>、<dd>`实现。

#### 一个简单的博客列表标签实例：
这里实现一个简单的博客的列表标签的实例，并设置一些背景的颜色风格：

主体标签的代码为：

```html
<body>
    <ul class="blog-list">
        <li>
            <a href="https://example.com/blog1">
                <h2>博客标题 1</h2>
                <p>这是博客内容的简短描述。</p>
                <p> 作者:1 </p>
            </a>
        </li>
        <li>
            <a href="https://example.com/blog2">
                <h2>博客标题 2</h2>
                <p>这是博客内容的简短描述。</p>
                <p> 作者:2 </p>
            </a>
        </li>
        <li>
            <a href="https://example.com/blog3">
                <h2>博客标题 3</h2>
                <p>这是博客内容的简短描述。</p>
                <p> 作者:3 </p>
            </a>
        </li>
    </ul>
</body>
```

额外设置了一些颜色风格：

![](https://files.mdnice.com/user/57394/18c98bee-9b73-4d6b-8096-30aee95b68bd.png)

### 标签中的表格
通过命令`<table>`实现，其中`<tr>`为行，`<td>`为列。

快速生成表格的命令为：`table>tr*2>td{}`。其他的一些表格信息的命令：

- `<caption>`:表格名称
- `<thread>`:表格头
- `<th>`:特殊单元格
- `<tbody>`:表格身体
- `<tfoot>`:表格脚步

其中，水平合并和垂直合并的命令分别通过：`colspan`和`rowspan`，实现

一个简单的表格实例：

```html
<body>
    <table>
        <thead>
            <tr>
                <th>姓名</th>
                <th>年龄</th>
                <th colspan="2">城市</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td rowspan="2">张三</td>
                <td>25</td>
                <td>北京</td>
                <td>上海</td>
            </tr>
            <tr>
                <td>26</td>
                <td colspan="2">广州</td>
            </tr>
            <tr>
                <td>李四</td>
                <td>30</td>
                <td colspan="2">深圳</td>
            </tr>
            <tr>
                <td>王五</td>
                <td>28</td>
                <td>杭州</td>
                <td>南京</td>
            </tr>
        </tbody>
    </table>
</body>
```

![](https://files.mdnice.com/user/57394/ef24e002-c9e0-4f93-b775-9ceeaedf6105.png)

### 交互表单

表单，主要通过命令`<form> </form>`实现。一个完整的表单，包含三个部分：
- 表单标签
- 表单域
- 表单按钮

一个示例,这里只显示主体代码，没有样式的style：

```html
<body>
    <div class="form-container">
        <h2>联系表单</h2>
        <form action="/submit" method="post" enctype="multipart/form-data">
            <label for="name">姓名:</label>
            <input type="text" id="name" name="name" required>

            <label for="email">电子邮件:</label>
            <input type="email" id="email" name="email" required>
            <input type="radio" id="male" name="gender" value="male">
            <label for="male">男</label>
            <input type="radio" id="female" name="gender" value="female">
            <label for="female">女</label>

            <label for="hobbies">爱好:</label>
            <input type="checkbox" id="hobby1" name="hobbies" value="reading">
            <label for="hobby1">阅读</label>
            <input type="checkbox" id="hobby2" name="hobbies" value="traveling">
            <label for="hobby2">旅行</label>
            <input type="checkbox" id="hobby3" name="hobbies" value="sports">
            <label for="hobby3">运动</label>

            <label for="file">上传文件:</label>
            <input type="file" id="file" name="file">

            <label for="message">消息:</label>
            <textarea id="message" name="message" rows="4" required></textarea>

            <button type="submit">提交</button>
            <button type="reset">重置</button>
        </form>
    </div>
</body>
```

![](https://files.mdnice.com/user/57394/32e111cd-0a21-420c-bbdc-6d85a9831100.png)

去掉样式后，如下所示：

![](https://files.mdnice.com/user/57394/2fda4821-3381-446a-82ac-6998dd280155.png)

## 总结

以上，学习了超链接、文本标签、列表、表格、表单的主要命令。并写了几个小实例来帮助各命令的主要的功能。包括博客标题页面，以及日常常用的登陆页面。
{% endraw %}
