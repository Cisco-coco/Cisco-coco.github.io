+++
title = "Python制作进度条"
date = 2022-12-01
published = 2022-12-01T10:32:00+08:00
description = "用 tqdm 显示、配置和更新 Python 任务的进度。"
category = "notes"
tags = ["Python", "tqdm"]
+++

目录

- [tqdm进度条](#tqdm进度条)
  - [什么时候需要进度条？](#什么时候需要进度条)
  - [tqdm基本概念](#tqdm基本概念)
  - [基础用法](#基础用法)
  - [设置进度条信息](#设置进度条信息)
  - [自定义控制](#自定义控制)
  - [图形化进度条](#图形化进度条)

\
本博客主要参考为北京大学[陈斌](https://faculty.pku.edu.cn/chenbin)老师的[下一站Python](https://github.com/chbpku/pylearn)

## tqdm进度条 {#tqdm进度条}

### 什么时候需要进度条？ {#什么时候需要进度条}

- 长时间的循环，让等待变得更加友好；
- 统计运行时间和每次迭代平均时间；
- 给人印象深刻的动态输出画面。

### tqdm基本概念 {#tqdm基本概念}

- 包裹并替代原有的可迭代对象，自动显示进度条；
- 可以设定自定义信息；
- 也可以自行控制进度条进展。

### 基础用法 {#基础用法}

```python
# 准备测试数据
from time import sleep
from faker import Faker
f = Faker("en-us")
alist = [f.name() for _ in range(50)]

# 导入tqdm模块
from tqdm import tqdm, trange
```

用tqdm包裹range即可

```python
p = 1
for i in tqdm(range(50)):
    p *= (i + 1)
    sleep(0.05)
print(f"{p=:,}")
```

或者可以用`trange()`达到相同的效果

```python
p = 1
for i in trange(50):
    p *= (i + 1)
    sleep(0.05)
print(f"{p=:,}")
```

![Python制作进度条配图 2](/assets/cnblogs/16940665-02.png)\
对于其它可迭代对象，直接用tqdm包裹起来

```python
s = ""
for name in tqdm(alist):
    s += f"{name=} "  # 假装处理一下
    sleep(0.05)
print(s)
```

![Python制作进度条配图 3](/assets/cnblogs/16940665-03.png)

### 设置进度条信息 {#设置进度条信息}

```python
# 处理中的信息
proc_bar = tqdm(range(50))
p = 1
for i in proc_bar:
    proc_bar.set_description(f"正在计算{i=:02d}")  # 设定前导信息
    p *= (i + 1)
    sleep(0.05)
print(f"{p=:,}")
```

![Python制作进度条配图 4](/assets/cnblogs/16940665-04.png)\
或者把信息放在进度条后面

```python
# 显示信息
proc_bar = tqdm(alist)
s = ""
for name in proc_bar:
    proc_bar.set_postfix({"正在处理":f"{name}"})  # 加在后面
    s += f"{name=} "  # 假装处理一下
    sleep(0.05)
print(s)
```

![Python制作进度条配图 5](/assets/cnblogs/16940665-05.png)

### 自定义控制 {#自定义控制}

有时候我们不是直接用for循环迭代一个对象，例如使用opencv从视频中抽帧做处理。

```python
# 自定义进度条
proc_bar = tqdm(total=100)  # 进度条对象
p = 1
n = 40
for i in range(n):
    #proc_bar.set_description(f"正在计算{i=:02d}")
    proc_bar.update(100/n)  # 更新进度条显示
    p *= (i + 1)
    sleep(0.05)
proc_bar.close()  # 关闭进度条，释放资源
print(f"{p=:,}")
```

![Python制作进度条配图 6](/assets/cnblogs/16940665-06.png)

例子：

```python
cap = cv2.VideoCapture(path)
total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
with tqdm(total=total_frames) as pbar:
	pbar.set_description("Extracting all frames")
	while cap.isOpened():
		ret, frame = cap.read()
		pass # process(frame)
		cv2.imshow(frame, "frame")
		pbar.update(1)
		if cv2.waitKey(1)&0xFF == ord('q'):
                break
```

### 图形化进度条 {#图形化进度条}

```python
from tqdm.tk import tqdm
# from tqdm.gui import tqdm
# from tqdm.rich import tqdm
s = ""
for name in tqdm(alist):
    s += f"{name=} "  # 假装处理一下
    sleep(0.05)
print(s)
```

`tqdm.gui.tqdm`会调用matplotlib，会消耗一定资源：\
![Python制作进度条配图 7](/assets/cnblogs/16940665-07.png)

`tqdm.tk.tqdm`的

本文的部分代码摘自陈斌的 [pylearn](https://github.com/chbpku/pylearn)，包括旧笔记中的改动。上述代码采用 [GNU GPL 3.0](/assets/cnblogs/pylearn-gpl-3.0.txt) 授权。
