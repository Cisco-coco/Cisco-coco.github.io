# 已隐藏的学习笔记

这里保留已从网站下架的早期学习笔记和专属配图。GitHub Pages 不发布 `.github/`，源码仍可在公开仓库中查看。

## 恢复发布

1. 将所选的 Markdown 文件从 `posts/` 移回仓库根目录下的 `_src/posts/`，保留文件名以恢复原文章网址。
2. 如果文章引用了 `assets/cnblogs/` 下的配图，将这里对应的文件移回仓库根目录下的 `assets/cnblogs/`。
3. 在仓库根目录运行 `python _src/build.py`，再用 `python _src/build.py --check` 验证生成文件。提交并推送源码和生成文件后，文章会随网站一起发布。
