+++
title = "Termius--一款跨平台的SSH client"
date = 2022-11-18
published = 2022-11-18T19:44:00+08:00
description = "2022 年试用跨平台 SSH 客户端 Termius 的笔记。"
category = "notes"
tags = ["SSH", "Termius"]
+++

之前申请了[GitHub Education](https://education.github.com/globalcampus/student)，解锁了Copilot，使用体验很好，这次发现了[Termius](https://www.termius.com/)，对比xshell等要好用不少，更为关键的是能很好地支持移动端，并且配置都是云同步的，不需要重复配置。（当然，这可能会带来隐私问题orz😳）

## 下载和登录 {#下载和登录}

Windows可以前往Microsoft Store下载，macOS或者IOS可以前往App Store下载，Linux(debian系)可以下载这个[deb包](https://www.termius.com/download/linux/Termius.deb?_gl=1*i4xdht*_ga*MzQ0ODY0MDczLjE2MTY2MjI5ODE.*_ga_ZPQLW2Q816*MTY1NjM4MDU2Mi44My4xLjE2NTYzODIyNzguMA..)，Android可以前往Google Play下载。

选择Apple账号或Google账号

![Termius--一款跨平台的SSH client配图 1](/assets/cnblogs/16904743-01.png)

认证后需要你输一次passphrase，可以理解为二次认证，记得妥善保管passphrase。

![Termius--一款跨平台的SSH client配图 2](/assets/cnblogs/16904743-02.png)

## 配置SSH免密登录 {#配置ssh免密登录}

选择New Host

![Termius--一款跨平台的SSH client配图 3](/assets/cnblogs/16904743-03.png)

Label随意取名，以后能认出来就行，Address是你的服务器的域名，Username是你登录的用户名，如果你要使用SSH秘钥登录，就不要填写Password。接下来配置Key，Set a Key -> +New -> 把你在服务器上的private key粘贴过来或者import现有的私钥文件。

![Termius--一款跨平台的SSH client配图 4](/assets/cnblogs/16904743-04.png)

这是termius的界面(xshell的界面我就不截了😆)\
![Termius--一款跨平台的SSH client配图 5](/assets/cnblogs/16904743-05.png)

## SFTP Snippets {#sftp-snippets}

termius 支持 SFTP 传输文件，十分方便。\
![Termius--一款跨平台的SSH client配图 6](/assets/cnblogs/16904743-06.png)

## Snippets {#snippets}

官方文档是这么说的：\
A [snippet](https://support.termius.com/hc/en-us/articles/4402057170457-Snippets) is a saved command that you can:

- run with a click or tap, when you are in the terminal,
- run through autocompletion,
- run on several servers at once,
- auto-run right after connecting to a server,
- add to a snippet package for categorization,
- share with your Termius team.

那我们就来试一试

![Termius--一款跨平台的SSH client配图 7](/assets/cnblogs/16904743-07.png)

切换到root用户，敲出snippet文件的前几个字母，停顿一下即可看到文件中的script。

Sinppet还支持Run upon connection，那我们也来试试。

![Termius--一款跨平台的SSH client配图 9](/assets/cnblogs/16904743-09.png)![Termius--一款跨平台的SSH client配图 10](/assets/cnblogs/16904743-10.png)

观察到多了一行

![Termius--一款跨平台的SSH client配图 11](/assets/cnblogs/16904743-11.png)

\
\

Thanks for [USTC vlab](https://vlab.ustc.edu.cn)
