+++
title = "Hackergame2022"
date = 2022-10-26
published = 2022-10-26T10:26:00+08:00
description = "2022 年中国科大 Hackergame 参赛记录。"
category = "notes"
tags = ["Hackergame", "旧文"]
+++

这是 2022 年参加中国科大 Hackergame 时留下的笔记。原笔记记录了签到题、猫咪问答、HeiLang、旅行图片和家目录里的秘密等题目的解题思路。

## 猫咪问答

旧笔记用学校官网、软件版本历史和公开的活动材料查找线索。

## HeiLang

作为一个编程爱好者，我觉得实在是太酷了，很符合我对未来编程语言的想象，科技并带着趣味。

下载题目文件后发现代码文件中的数组元素赋值操作为

```python
a[1225 | 2381 | 2956 | 3380 | 3441 | 4073 | 4090 | 4439 | 5883 | 6253 | 7683 | 8231 | 9933] = 978
```

这不符合python语法，需要转换为

```python
a[1225] = 978;a[2381] = 978;a[2956] = 978;a[3380] = 978;a[3441] = 978;a[4073] = 978;a[4090] = 978;a[4439] = 978;a[5883] = 978;a[6253] = 978;a[7683] = 978;a[8231] = 978;a[9933] = 978
```

可以用正则表达式来实现。

```python
# some code

with open('getflag.hei.py', 'r') as f:
        for line in f:
            if line[0:2]=='a[':
                pattern1 = re.compile(r'a\[.*\]')
                str1 = pattern1.findall(line)[0][2:-1]
                numberlist = str1.split('|')
                pattern2 = re.compile(r'= [0-9]+')
                str2 = pattern2.findall(line)[0].replace('= ', '')

                all_exp = ''
                for number in numberlist:
                    if number == '':
                        continue
                    number = number.strip()
                    expression = "a[" + number + "] = " + str2 + ";"
                    all_exp += expression
                all_exp = all_exp[::-1].replace(';', '\n', 1)[::-1]
                print(all_exp)
                lines.append(all_exp)
            else:
                lines.append(line)
```

[中国科大 Hackergame](https://hack.lug.ustc.edu.cn/)
