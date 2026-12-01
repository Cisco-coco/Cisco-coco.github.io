+++
title = "GDB入门"
date = 2022-10-31
published = 2022-10-31T17:52:00+08:00
description = "以 C 程序为例，记录 GDB 的断点、单步执行和变量查看。"
category = "notes"
tags = ["GDB", "C"]
+++

reference:[GDB使用详解](https://zhuanlan.zhihu.com/p/297925056)

目录

- [What is it?](#what-is-it)
- [An Example](#an-example)
  - [生成可执行文件供调试](#生成可执行文件供调试)
  - [启动gdb](#启动gdb)
  - [查看源文件](#查看源文件)
  - [添加断点并查看](#添加断点并查看)
  - [运行程序](#运行程序)
  - [单步调试](#单步调试)
  - [查看变量](#查看变量)
  - [继续执行](#继续执行)
- [详细内容](#详细内容)

## What is it? {#what-is-it}

gdb是Linux下常用的debugger，主要用于c/c++。我们可以在shell中输入gdb来查看它。\
![GDB入门配图 1](/assets/cnblogs/16845217-01.png)

## An Example {#an-example}

reference:[Linux下C语言的调试](https://blog.csdn.net/herostarone/article/details/7326722)

### 生成可执行文件供调试 {#生成可执行文件供调试}

```c
// demo.c
#include <stdio.h>

int sum(int a, int b) {
    return a + b;
}

int main() {
    int a = 1;
    int b = 2;
    int c = sum(a, b);
    for(int i=0;i<c;i++)
        printf("Hello, World!");
}
```

在shell中执行命令(-g生成调试信息，这对于使用gdb是必要的)

```shell
gcc -o demo -g demo.c
```

### 启动gdb {#启动gdb}

```shell
gdb demo
```

![GDB入门配图 2](/assets/cnblogs/16845217-02.png)

### 查看源文件 {#查看源文件}

```shell
l # list
```

![GDB入门配图 3](/assets/cnblogs/16845217-03.png)

### 添加断点并查看 {#添加断点并查看}

```shell
b 4 # break line number
b main # function name
info b
```

![GDB入门配图 4](/assets/cnblogs/16845217-04.png)

### 运行程序 {#运行程序}

此时会停在遇到的第一个断点处

```shell
r # run
```

![GDB入门配图 5](/assets/cnblogs/16845217-05.png)

### 单步调试 {#单步调试}

这里可以使用`n`(next)或者`s`(step)，区别在于后者会进入函数调用中。\
![GDB入门配图 6](/assets/cnblogs/16845217-06.png)

### 查看变量 {#查看变量}

```
p sum
p a
p a+b
```

![GDB入门配图 7](/assets/cnblogs/16845217-07.png)

### 继续执行 {#继续执行}

```shell
c # continue
```

## 详细内容 {#详细内容}

这篇[博客](https://zhuanlan.zhihu.com/p/297925056)已经很全面了。
