# 全重实验室项目式学习

面向 K12 的项目式学习教学网站前端。

## 快速开始

直接用浏览器打开 `index.html`，或使用本地服务器：

```bash
# Python
cd web && python -m http.server 8080

# Node.js (npx)
cd web && npx serve .
```

访问 http://localhost:8080

## 页面结构

| 页面 | 文件 | 说明 |
|------|------|------|
| 首页 / 课程库 | `index.html` | 平台介绍与课程卡片列表 |
| 课程详情 | `course.html?id=xxx` | 概览、学生项目空间、教师资源区 |
| 留言板 | `message-board.html` | 师生留言（localStorage 持久化） |
| 关于 | `about.html` | 平台介绍与学习路径 |

## 复用导航

所有页面通过 `js/nav.js` 注入统一导航栏和页脚。页面 body 需设置 `data-page` 属性：

```html
<body data-page="home">
  <div id="site-nav"></div>
  ...
  <div id="site-footer"></div>
  <script src="js/nav.js"></script>
</body>
```

可选 `data-page` 值：`home` | `courses` | `course` | `message` | `about`

## 示例课程

- `moon-base` — 月球基地建设
- `drone-rescue` — 模拟导航无人机救援
- `smart-greenhouse` — 智能温室物联网

## 技术栈

纯 HTML + CSS + JavaScript，无构建依赖，可直接部署到任意静态托管。
