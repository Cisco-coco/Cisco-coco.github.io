+++
title = "algorithmicx(use algpseudocode as layout)学习记录"
date = 2023-03-24
published = 2023-03-24T13:31:00+08:00
description = "使用 algorithmicx 和 algpseudocode 排版算法。"
category = "notes"
tags = ["LaTeX", "算法"]
+++

这几天写算法作业，提供的tex文件中使用`algorithmicx`书写伪代码，虽然也会用`algorithm2e`，但技多不压身，现在就来学一学。

目录

- [概述](#概述)
- [Example](#example)
- [Details](#details)
  - [行号](#行号)
  - [行](#行)
  - [注释](#注释)
  - [引用](#引用)
- [Commands](#commands)
  - [if block](#if-block)
  - [for block](#for-block)
  - [while block](#while-block)
  - [repeat block](#repeat-block)
  - [procedure block](#procedure-block)
  - [function block](#function-block)

## 概述 {#概述}

相比`algorithm2e`的复杂命令(`If`,`eIf`,`uIf`,...)，`algorithmicx`真是十分的简单。要使用`algorithmicx`，可以使用`algpseudocode`作为layout，它会导入`algorithmicx`。（见文末注释）

关于`algorithm`, `algorithmic`, `algorithmicx`, `algorithm2e`, `algpseudocode`之间的关系，可以看看stackexchange上的回答。

```latex
\usepackage{algorithm}
\usepackage[noend]{algpseudocode} %end or noend
```

## Example {#example}

view code

```latex
\begin{algorithm}[H]
			\caption{Quick Sort algorithm}\label{alg:sampling1}
			\begin{algorithmic}[1]
				\Function {QSort} {$l,r$}
				\If{$l \geq r$}
				\State \textbf{exit}
				\EndIf

				\State pick a random element in $A[l], ..., A[r]$ as $pivot$
				\State $i=l, j=r$

				\While{$i\leq j$}
				\While{$A[i] < pivot$} $i=i+1$
				\EndWhile
				\While{$A[j] > pivot$} $j=j-1$
				\EndWhile

				\If{$i \leq j$}
				\State \textsc{SWAP}($A[i], A[j]$)
				\State $i=i+1$
				\State $j=j-1$
				\EndIf
				\EndWhile

				\State \textsc{QSort}($l, j$)
				\State \textsc{QSort}($i, r$)
				\EndFunction
			\end{algorithmic}
		\end{algorithm}
```

![algorithmicx(use algpseudocode as layout)学习记录配图 1](/assets/cnblogs/17250688-01.png)

## Details {#details}

### 行号 {#行号}

每个算法以`\begin{algorithmic}[lines]`命令开头。`lines`为0则不标行号；若为1则每行标记一次；若为n则每n行标记一次。

### 行 {#行}

用`\State`开启一个新行。

### 注释 {#注释}

用`\Comment`命令来添加注释，该命令和`algorithmic`不兼容。

### 引用 {#引用}

我们可以用`\label`来给算法或者算法的某一行来设置标签，并在随后用`\ref`来引用它。在用`\ref`引用某一行时，只会显示行号，有时我们想精确地表示它是具体哪个算法的哪一行，可以使用`\algref`，方法如下。

view code

```latex

\begin{algorithm}
	\caption{Euclid’s algorithm}\label{euclid}
	\begin{algorithmic}[1]
		\Procedure{Euclid}{$a,b$}\Comment{The g.c.d. of a and b}
		\State $r\gets a\bmod b$
		\While{$r\not=0$}\Comment{We have the answer if r is 0}
			\State $a\gets b$
			\State $b\gets r$
			\State $r\gets a\bmod b$
			\EndWhile\label{euclidendwhile}
		\State \textbf{return} $b$\Comment{The gcd is b}
	\EndProcedure
	\end{algorithmic}
\end{algorithm}
The \textbf{while} in algorithm \ref{euclid} ends in line \ref{euclidendwhile}, so \algref{euclid}{euclidendwhile} is the line we seek.
```

![algorithmicx(use algpseudocode as layout)学习记录配图 2](/assets/cnblogs/17250688-02.png)

## Commands {#commands}

### if block {#if-block}

`\If`, `\Else`, `\ElseIf`, `\EndIf`

### for block {#for-block}

`\For`, `\ForAll`, `\EndFor`

### while block {#while-block}

`\While`, `\EndWhile`

### repeat block {#repeat-block}

`\Repeat`, `\Until`

### procedure block {#procedure-block}

`\Procedure`, `\EndProcedure`

### function block {#function-block}

`\Function`, `\EndFunction`

---

1. [algorithmicx documentation page5](http://mirror.ox.ac.uk/sites/ctan.org/macros/latex/contrib/algorithmicx/algorithmicx.pdf#page=5)
