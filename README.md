# Cisco 的笔记

许嘉诚的个人博客，收录技术笔记、课程项目、现代诗和随笔。站点由 GitHub Pages 发布。 [访问博客](https://cisco-coco.github.io/)

## 本地构建与预览

安装 Python 3.11 或更新版本。在仓库根目录运行以下命令。

```sh
python -m pip install -r requirements.txt
python _src/build.py
python -m http.server 8000
```

浏览器打开 `http://localhost:8000/`。提交前可运行 `python _src/build.py --check` 检查生成文件是否与源码一致。

## 发布文章

在 `_src/posts/` 新建 Markdown 文件。文件名使用小写字母、数字和连字符，会成为文章地址。以下是一篇文章的结构示例。

```markdown
+++
title = "文章标题"
date = 2026-12-01
description = "供列表和 RSS 显示的一句话摘要。"
category = "notes"
tags = ["示例"]
+++

正文从这里开始。文章页会自动显示标题，正文可从二级标题开始。
```

类别可填 `notes`（学习笔记）、`projects`（项目）、`poems`（现代诗）或 `essays`（随笔杂谈）。诗作正文中的单换行会保留，空行用于分节。现代诗和随笔杂谈在对应栏目自动收录。维护旧文时尽量保留文件名，以便旧链接继续可用。两份课程资料采用 PDF 首次提交到旧站的日期，课程项目采用项目说明首次补全的日期，诗作使用原文标注的写作日期。

编辑文章或 `_src/templates/` 中的模板后，运行 `python _src/build.py`，并将源码与生成文件一起提交到 `main`。GitHub Pages 从 `main` 根目录发布。RSS、搜索索引和站点地图也由同一命令重新生成。
