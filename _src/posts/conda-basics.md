+++
title = "conda基础"
date = 2022-11-02
published = 2022-11-02T00:06:00+08:00
description = "记录 Conda 环境、包管理和 Jupyter、VS Code 的设置。"
category = "notes"
tags = ["Conda", "Python"]
+++

目录

- [Anaconda简介](#anaconda简介)
- [Anaconda下载](#anaconda下载)
- [Anaconda Prompt](#anaconda-prompt)
  - [虚拟环境](#虚拟环境)
- [包管理](#包管理)
  - [下载packages](#下载packages)
  - [查看包](#查看包)
  - [帮帮我](#帮帮我)
- [适配jupyter](#适配jupyter)
- [vscode设置默认环境](#vscode设置默认环境)
- [启动虚拟环境](#启动虚拟环境)

## Anaconda简介 {#anaconda简介}

## Anaconda下载 {#anaconda下载}

## Anaconda Prompt {#anaconda-prompt}

> 以下基于Win10环境

### 虚拟环境 {#虚拟环境}

- 下载anaconda自带base环境，也可以创建一个

```shell
# conda create --name env-name python=version
conda create --name torch-1.10 python=3.10
```

- 删除一个环境

```shell
# conda remove -n env-name --all
conda remove -n torch --all
```

- 查看自己的环境

```shell
conda env list
```

- 进入某个环境

```shell
# conda activate env-name
conda activae torch-1.10
```

- 给环境“重命名”

```shell
conda rename -n old_name new_name
```

## 包管理 {#包管理}

### 下载packages {#下载packages}

这里记录我下的几个包，尽量只使用`conda`或只使用`pip`\
[torch installation](https://pytorch.org/get-started/previous-versions/)

```shell
conda install pytorch==1.12.0 torchvision==0.13.0 torchaudio==0.12.0 cudatoolkit=11.6 -c pytorch -c conda-forge
conda install matplotlib
conda install tensorboard
pip install opencv-python==4.6.0.66
pip install opencv-contrib-python==4.6.0.66
conda install -c conda-forge torchinfo
conda install requests
conda install tqdm
conda install sicpy
```

### 查看包 {#查看包}

```shell
conda list
# or
pip list
```

### 帮帮我 {#帮帮我}

配置好环境后很少使用`conda`，于是需要查看文档，文档还有对应的例子可以学习

```shell
conda --help
conda search -h
conda rename -h
```

## 适配jupyter {#适配jupyter}

reference:[Jupyter notebook中添加虚拟环境](https://zhuanlan.zhihu.com/p/409063952)\
首先你得有一个jupyter notebook

1. 激活虚拟环境，安装`ipykernel`,`ipython`

```shell
# conda activate env-name
conda activate torch-1.10
pip install ipykernel ipython
```

2. 安装环境到kernel

```shell
# ipython kernel install --user --name env-name
ipython kernel install --user --name torch-1.10
```

3. 删除环境

```shell
# jupyter kernelspec remove env-name
jupyter kernelspec remove torch-1.10
```

## vscode设置默认环境 {#vscode设置默认环境}

法一：\
Ctrl+Shift+P打开`settings.json`文件，修改

```json
"python.defaultInterpreterPath": "C:\\***\\anaconda3\\envs\\torch-1.10\\python.exe",
```

法二：\
打开设置，搜索Python Default Interpreter Path 进行修改

## 启动虚拟环境 {#启动虚拟环境}

```shell
# list all discorverable enviroments
conda info --envs
# windows cmd
activate torch-1.10
# bash
source activate torch-1.10
# Anaconda powershell
conda activate torch-1.10
```
