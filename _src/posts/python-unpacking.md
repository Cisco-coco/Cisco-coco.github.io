+++
title = "Python语法糖之解包运算符"
date = 2022-12-19
published = 2022-12-19T19:16:00+08:00
description = "Python 可迭代对象与字典的解包用法。"
category = "notes"
tags = ["Python", "语法"]
+++

目录

- [解包运算符 \* 和 \*\*](#解包运算符--和-)
  - [一个尴尬的场景](#一个尴尬的场景)
  - [可选解决方法](#可选解决方法)
  - [可迭代对象解包（`*`运算符）](#可迭代对象解包运算符)
  - [例子](#例子)
  - [字典解包（`**`运算符）](#字典解包运算符)

\
本博客主要参考为北京大学[陈斌](https://faculty.pku.edu.cn/chenbin)老师的[下一站Python](https://github.com/chbpku/pylearn)

## 解包运算符 \* 和 \*\* {#解包运算符--和-}

- 解包（unpacking）可以将序列或者字典的数据项展开为多个**语法**单位；
- `*alist`解包可迭代对象；
- `**adict`解包字典。

### 一个尴尬的场景 {#一个尴尬的场景}

- 需要打印整数列表，但不需要**方括号**和**逗号**；

```python
alist = [12, 23, 34, 45]
print(alist)
```

### 可选解决方法 {#可选解决方法}

```python
# 用迭代循环
for n in alist:
    print(n, "", end="")

# 其实行末多了一个空格
```

```python
# 用join
print(" ".join(str(n) for n in alist))
```

### 可迭代对象解包（`*`运算符） {#可迭代对象解包运算符}

```python
# *解包完美解决这个问题
# 将alist解包，把其中每个整数变为1个参数
print(*alist)

# 无论可迭代对象中包含了多少个整数
print(*range(3, 53, 3))
```

### 例子 {#例子}

```python
# 坐标计算距离
pos1 = (10, 10)
pos2 = (12, 15)
# 利用复数complex来计算距离
# 略显尴尬
distance = abs(complex(pos1[0], pos1[1]) - complex(pos2[0], pos2[1]))

# 用解包就很好看
distance = abs(complex(*pos1) - complex(*pos2))

print(distance)
```

```python
# 还可以这么用
alist = [10023, 34, 56, 78, 90, 23, 45, 67, 89]
# 只要第1个（学号）和最后两个数（期中和期末成绩）
id, mid, final = alist[0], alist[-2], alist[-1]

# 用解包就更优雅
id, *_, mid, final = alist

# 还可以提取中间的数据项
id, *others, mid, final = alist

print(id, mid, final)
print(f"{others=}")
```

### 字典解包（`**`运算符） {#字典解包运算符}

```python
# print有命名参数
print(1, 2, 3, 4, sep=",", end="#")
print("END.")

# 用字典解包来对应命名参数
config = {"sep": ",", "end": "#"}
print(1, 2, 3, 4, **config)
print("END.")
```

```python
# 自定义函数
def f(x, y, z):
    k = x*x + y*y + z*z
    return k


print(f"{f(1, 2, 3)=}")

alist = [1, 2, 3]
print(f"{f(*alist)=}")

adict = {"x": 1, "y": 2, "z": 3}
print(f"{f(**adict)=}")
```

本文的部分代码摘自陈斌的 [pylearn](https://github.com/chbpku/pylearn)，包括旧笔记中的改动。上述代码采用 [GNU GPL 3.0](/assets/cnblogs/pylearn-gpl-3.0.txt) 授权。
