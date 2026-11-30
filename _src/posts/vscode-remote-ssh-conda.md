+++
title = "避免重复踩坑：VS Code 与 Conda"
date = 2024-11-25
description = "一篇关于 VS Code Remote SSH 连接失败、Git Bash 找不到 Conda 的旧笔记。"
category = "notes"
tags = ["VS Code", "Conda"]
+++

这篇笔记记录了两次环境配置问题。一次是 VS Code 无法通过 Remote SSH 登录服务器，另一次是在 VS Code 的 Git Bash 终端里运行 `conda` 时，提示找不到命令。

当时的排查涉及清理缓存和检查扩展版本，也涉及在 Git Bash 启动时加载 Conda 的 Shell 初始化脚本。原文保留了处理过程和当时查阅的链接。

[在博客园阅读原文](https://www.cnblogs.com/coco02/p/18566669)
