---
layout: post
title: "VScode ｜ SSH ｜ 远程连接免密码登录"
date: 2026-06-17
categories: [数据处理与工具]
tags: ["VS Code"]
excerpt: "记录一下通过本地终端连接远程服务器，并设置无需密码登录的过程。 一般在windows中连接远程服务器，可以通过MobaXterm软件，通过配置ip地址、密码、端口来进行远程服务器的连接。在mac中，我不太清楚有没有类似的方便软件。通常，我会通过termius平替使用一下。与通过终端使用ssh进行远程…"
---
{% raw %}
## 写在前面

记录一下通过本地终端连接远程服务器，并设置无需密码登录的过程。

一般在windows中连接远程服务器，可以通过MobaXterm软件，通过配置ip地址、密码、端口来进行远程服务器的连接。在mac中，我不太清楚有没有类似的方便软件。通常，我会通过termius平替使用一下。与通过终端使用ssh进行远程连接类似的道理。

当然，我一般会使用vscode的remote-ssh来进行连接，因为可以使用vscode中的copilot，这很方便进行编程。

![](https://files.mdnice.com/user/57394/abc3c1c1-ac02-41d5-9445-7b151cb343e2.png)

当然，如果你仅仅是通过这个插件进行连接，每次远程连接，都会让你输入密码。这会很麻烦。下面，记录一下可以实现免密码登录的过程。

## 本地终端

在**本地终端上（这里指的是你的mac）**，使用ssh-keygen生成密钥。**注意一定要说本地的终端上使用以下命令**，别傻傻的在vscode登陆之后的终端里面，然后把生成的公钥上传到DKRZ的平台上：
- https://luv.dkrz.de/pubkeys/

![](https://files.mdnice.com/user/57394/93494e90-90f7-4f23-8ef9-ebb871020723.png)

例如：

```
ssh-keygen -t ed25519 -f ~/.ssh/levante

```

一路回车，不要设置密码（除非你愿意每次输入密钥口令）。

生成后你应该会发现多了两个文件，

- `~/.ssh/levante`
- `~/.ssh/levante.pub`

![](https://files.mdnice.com/user/57394/21d7bec1-407d-4fbf-a827-20d7e2347d72.png)

## 上传公钥

公钥文件的信息存储在`~/.ssh/levante.pub`中，

复制公钥的文件内容，打开远程服务器并上传

![](https://files.mdnice.com/user/57394/d3e08956-d73a-42b6-8b68-50766cce4e41.png)

如果没有类似的的公钥上传网页，也可以将其复制到目标服务器的路径下，一般会有`~.ssh/known_hosts`

## 配置SSH文件

```
nano ~/.ssh/config
```

检查对应主机配置，比如：

```
Host jianpu
  HostName levante.dkrz.de
  ForwardAgent yes
  User m****
  IdentityFile ~/.ssh/levante
  IdentitiesOnly yes
  ForwardX11 yes
  ForwardX11Trusted yes
```

注意：`IdentityFile` 的路径要与你的实际密钥路径一致，就是你刚刚生成的那个。

## 测试连接

如果上述步骤都配置好的话，在终端中，可以直接

`ssh jianpu`

实现远程的连接，不需要输入密码。

同时，在vscode中，也是，直接进入到了服务器页面，无需输入密码了。

![](https://files.mdnice.com/user/57394/8b074910-2c23-4680-b369-ac0e1723321d.png)
{% endraw %}
