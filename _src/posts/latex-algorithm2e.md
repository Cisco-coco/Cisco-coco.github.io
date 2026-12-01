+++
title = "algorithm2e学习记录"
date = 2022-12-09
published = 2022-12-09T11:35:00+08:00
description = "用 algorithm2e 排版伪代码的语法和编译示例。"
category = "notes"
tags = ["LaTeX", "算法"]
+++

目录

- [Intro](#intro)
- [Basic usage](#basic-usage)
  - [use package](#use-package)
  - [assign value](#assign-value)
  - [if-else](#if-else)
  - [loop](#loop)
- [define function](#define-function)

## Intro {#intro}

reference: [algorithm2e – Floating algorithm environment with algorithmic keywords](https://www.ctan.org/pkg/algorithm2e)\
Algorithm2e 是一个用于编写算法的环境。使一个算法变成一个浮动对象（如图形、表格等）。该包提供了允许您创建不同关键字，并提供一组预定义的关键字;您可以更改关键字的排版。该软件包允许垂直线在算法中分隔指令块，并定义不同种类的算法，例如过程或功能；这些函数的名称可以在文本中重复使用，或者在其他算法中。\
文档：<http://mirrors.ctan.org/macros/latex/contrib/algorithm2e/doc/algorithm2e.pdf>

## Basic usage {#basic-usage}

### use package {#use-package}

linesnumbered 添加行号，ruled 排版更好看，longend 为每种语句使用不同的`end`，如`end if`, `end for`。

```latex
\usepackage[linesnumbered, ruled, longend]{algorithm2e}
```

### assign value {#assign-value}

伪代码中常用箭头赋值

view code

```latex
\begin{algorithm}
    \SetKwInOut{KwIn}{Input}\SetKwInOut{KwOut}{Output}

    \KwIn{520}
    \KwOut{250}

    $x \leftarrow 520 $;
    \caption{assign value}

\end{algorithm}
```

编译效果如下\
![algorithm2e学习记录配图 1](/assets/cnblogs/16968490-01.png)

### if-else {#if-else}

一个要注意的细节是，`if`要搭配`end if`使用。\
在algorithm2e中，`if-else`有多种命令。\
以下几种就能适用于日常的使用了。

- `\eIf{condition}{then block}{else block}`
- `\uIf{condition}{then block without end}`
- `\uElseIf{elseif block without end}`
- `\ElseIf(elseif comment){elseif block}`
- `\Else(else comment){else block}`

view code

```latex
\begin{algorithm}%{H}
    \SetKwInOut{KwIn}{Input}\SetKwInOut{KwOut}{Output}

    \KwIn{score}
    \KwOut{grade}
    \BlankLine

    \tcp{a simple version}
    \eIf(\tcp*[h]{pass of fail}){$score \geq 60$}
        {Pass}{Fail}

    \BlankLine
    \tcc{A complex version, more if-else}

    \eIf(\tcp*[h]{pass of fail}){$score \geq 60$}
        {
            \uIf{$score \geq 85$}
                {$grade \leftarrow A$}
            \uElseIf {$score \geq 75$}
                {$grade \leftarrow B$}
            \uElseIf {$score \geq 65$}
                {$grade \leftarrow C$}
            \ElseIf {$score \geq 60$}
                {$grade \leftarrow D$}
        }{$grade \leftarrow F$}
    \KwRet{grade}
    \caption{if-else}
\end{algorithm}
```

编译效果如下

![algorithm2e学习记录配图 2](/assets/cnblogs/16968490-02.png)

### loop {#loop}

这里给出几个常用的loop命令，所有的`end condition test`都在开头。

- `\For{condition}{text loop}`
- `\ForEach{condition}{text loop}`
- `\ForAll{condition}{text loop}`
- `\While{condition}{text loop}`

view code

```latex
\begin{algorithm}%{H}
    \SetKwData{Left}{left}\SetKwData{This}{this}\SetKwData{Up}{up}
    \SetKwFunction{IsOdd}{IsOdd}
    \SetKwInOut{KwIn}{Input}\SetKwInOut{KwOut}{Output}

    \KwIn{$a_i$, $0 \leq i \leq n-1$}
    \KwOut{sum of odd numbers minus that of even}
    \BlankLine
    $ sum \leftarrow 0 $

    \For{$i \leftarrow 0$ \KwTo $n-1$}{
        \eIf{$\IsOdd(a_i)$}{
            $sum \leftarrow sum +  a_i $
        }{
            $sum \leftarrow sum - a_i$
        }
    }

    \KwRet{sum}

    \caption{for loop}
\end{algorithm}
```

![algorithm2e学习记录配图 3](/assets/cnblogs/16968490-03.png)

view code

```latex

\begin{algorithm}
  \SetAlgoLined
  \KwData{this text}
  \KwResult{how to write algorithm with \LaTeX2e }

  initialization\;
  \While{not at end of this document}{
    read current\;
    \eIf{understand}{
      go to next section\;
      current section becomes this one\;
      }{
      go back to the beginning of current section\;
      }
    }
  \caption{while loop}
\end{algorithm}
```

![algorithm2e学习记录配图 4](/assets/cnblogs/16968490-04.png)

## define function {#define-function}

可以用`\SetKwFunction{Fn}{Function}`来定义函数，并且用命令`\Fn`来调用`Function`。

view code

```latex

\begin{algorithm}
    \SetKwData{Left}{left}\SetKwData{This}{this}\SetKwData{Up}{up}
    \SetKwFunction{quicksort}{quicksort}
    \SetKwFunction{partition}{partition}
    \SetKwFunction{swap}{swap}
    \SetKwInOut{KwIn}{Input}\SetKwInOut{KwOut}{Output}

    \KwIn{$arr_i$, $0 \leq i \leq n-1$ - array to be sorted}
    \KwOut{$arr_i$, $0 \leq i \leq n-1$ - sorted array}
    \BlankLine

    \SetKwProg{fn}{Function}{:}{}
    \fn{\quicksort{arr, low, high}}{
        \If{low < high}{
            pivot\_idx $\leftarrow$ partition(arr, low, high)

            \quicksort(arr, low, pivot\_idx-1)

            \quicksort(arr, pivot\_idx+1, high)
        }
    }
    \textbf{End Function}

    \BlankLine
    \fn{\partition{arr, low, high}}{
        $pivot$ $\leftarrow$ arr[high]

        $i$ $\leftarrow$ low - 1

        \For{$j$ $\leftarrow$ low to high-1}{
            \If{arr[$j$] $\leq$ $pivot$}{
                $i$ $\leftarrow$ $i$ + 1

                \swap(arr[$i$], arr[$j$])
            }
        }

        swap(arr[$i$+1], arr[high])

        \Return $i$
    }
    \textbf{End Function}
    \BlankLine

    \quicksort(arr, 0, n-1)

    \caption{QuickSort}
\end{algorithm}
```

编译效果如下

![algorithm2e学习记录配图 5](/assets/cnblogs/16968490-05.png)
