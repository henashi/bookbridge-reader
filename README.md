# BookBridge Reader 书桥阅读器

BookBridge Reader 是一个面向 EPUB、TXT、PDF 的跨平台桌面电子书阅读器，提供书签、笔记、阅读进度同步、主题切换、全文检索、快捷键和最近阅读库等能力。

## 项目配置摘要

- 英文项目名：BookBridge Reader
- 中文项目名：书桥阅读器
- 项目定位：面向知识工作者与重度阅读用户的轻量级桌面阅读工作台
- 一句话描述：A desktop reading workspace that unifies EPUB, TXT, and PDF reading with notes, bookmarks, and persistent progress.
- 开发角色：Electron 桌面应用资深工程师
- 技术栈：Electron 30.5.1、Vite 5.4.10、原生 ES Modules、epubjs 0.3.93、pdfjs-dist 4.4.168、Node Test Runner
- 架构模式：事件驱动的分层 MVC + 服务编排架构

## 核心功能

1. 支持导入 EPUB、TXT、PDF 三种格式
2. 最近阅读书库与书籍元数据展示
3. EPUB 章节目录导航
4. PDF/TXT 分段阅读与快速跳转
5. 书签新增、定位与删除
6. 阅读笔记记录与上下文绑定
7. 阅读进度自动保存与恢复
8. 深色、浅色、护眼三主题切换
9. 字号与行高调节
10. 关键字全文搜索与高亮
11. 键盘快捷键操作
12. HUD 状态提示与阅读统计

## 目录结构

```text
repo/
├─ config/
├─ core/
├─ models/
├─ resources/
├─ services/
├─ tests/
├─ ui/
├─ utils/
├─ index.html
├─ main.js
├─ package.json
└─ styles.css
```

## 运行方式

```bash
npm install
npm run dev
```

开发模式会启动 Vite 并自动打开 Electron 窗口。

## 生产模式

```bash
npm run build
npm start
```

## 测试与检查

```bash
npm test
npm run lint
```

## 使用说明

- 点击“打开书籍”导入本地 EPUB、TXT 或 PDF 文件
- 在右侧面板中录入笔记、查看书签和切换阅读主题
- EPUB 会在中央阅读区内以内嵌方式渲染，并自动记录 CFI 位置
- TXT/PDF 会以分段文本方式展示，支持检索和章节/页块跳转
- 使用 `Ctrl/Cmd + O` 打开文件，`Ctrl/Cmd + B` 添加书签，`Ctrl/Cmd + F` 聚焦搜索

## 常见问题

### 为什么首次启动较慢？

首次需要安装依赖并由 Vite 构建模块图，完成后会明显加快。

### PDF 为什么展示为文本？

当前版本优先保证跨格式统一检索和笔记能力，因此 PDF 使用结构化文本抽取视图。

### 数据保存到哪里？

阅读进度、书签、笔记和主题偏好默认保存在浏览器本地存储中，不会上传到外部服务。
