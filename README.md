# Cisco 的笔记

Cisco 的个人博客，收录技术笔记、课程项目、现代诗和随笔。站点由 GitHub Pages 发布。 [访问博客](https://cisco-coco.github.io/)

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

类别可填 `notes`（学习笔记）、`projects`（项目）、`poems`（现代诗）、`essays`（随笔杂谈）或 `reading`（阅读收藏）。诗作正文中的单换行会保留，空行用于分节。现代诗、随笔杂谈和阅读收藏会自动归入对应栏目。维护旧文时尽量保留文件名，以便旧链接继续可用。

旧文可用 `published` 为 RSS 保留原发布时间（例如 `2022-11-25T21:57:00+08:00`），`date` 保存站内排序日期。注明写作日期的诗作采用写作日期排序。旧文章内直接引用的图片和附件放在 `assets/cnblogs/`。标题末尾可用 `{#anchor}` 保留旧目录锚点。

《蜗牛集》诗作使用 `book_order` 按集内顺序呈现。原文只注明年份时，诗作 `date` 可填四位年份。有副题的诗可用 `subtitle`。隐藏的文章及配图保存在 `.github/drafts/`，其中的 README 说明了恢复发布的步骤。

## 文章讨论

留言、回复和点赞由 Giscus 保存到这个仓库的 GitHub Discussions，在 Announcements 分类管理。站点按文章路径匹配讨论，调整标题时可沿用原讨论。`giscus.json` 将嵌入来源限制在博客的正式网址。

编辑文章或 `_src/templates/` 中的模板后，运行 `python _src/build.py`，并将源码与生成文件一起提交到 `main`。GitHub Pages 从 `main` 根目录发布。RSS、搜索索引和站点地图也由同一命令重新生成。
