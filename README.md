# 青柏蜀光 · 数字平台

> 守护千年绿荫，传承中华文脉。青柏蜀光，与青春同行。

一个围绕**蜀道古柏保护与文化传承**的开源共建平台，以「讲解队 · 研学课程 · 数字平台」三位一体为内核，面向青少年、志愿者、研究者与公众开放。

## 项目定位

| 模块 | 说明 |
| --- | --- |
| 🏛️ 开源共建 | 代码公开、共同开发、功能建议与持续迭代 |
| 💬 社区论坛 | 公开浏览、注册发帖、图文发布、评论回复点赞、板块管理 |
| 🌲 古柏数字平台 | 档案分类、文化介绍、语音导览、知识库、讲解词库、研学课程、团队档案、保护交流 |
| 📋 个人拓展 | 个人工作台，支持计划管理、任务管理等后续扩展 |

> 当前版本为**可运行原型**：数据保存在浏览器 / 小程序的本地存储中，无需后端服务，后续可平滑接入云数据库与账号体系。

## 快速开始

> 仓库地址：https://github.com/yizhipeiqi/qingbai-shuguang （私有仓库，仅账号持有者及被邀请的协作者可见）

克隆仓库：

```bash
git clone https://github.com/yizhipeiqi/qingbai-shuguang.git
cd qingbai-shuguang
```

### Web 主站

直接用浏览器打开 `web/index.html` 即可体验；或启动本地服务器：

```bash
cd web
python -m http.server 8080
# 打开 http://localhost:8080
```

### 微信小程序

用微信开发者工具导入 `miniprogram/` 目录，编译后即可在模拟器或真机中预览。

## 目录结构

```
.
├── web/                        # Web 主站（零依赖单页应用）
│   ├── index.html              # 单页应用入口
│   ├── css/
│   │   ├── style.css           # 设计变量、组件与通用样式
│   │   └── pages.css           # 页面级样式
│   └── js/
│       ├── data.js             # 种子数据 + localStorage 数据层
│       ├── core.js             # 工具函数、图标、组件 helpers
│       ├── app.js              # 路由、导航、账号与全局事件
│       ├── pages-home.js       # 首页门户 + 开源共建
│       ├── pages-forum.js      # 社区论坛
│       ├── pages-cypress.js    # 古柏数字平台（8 个子模块）
│       └── pages-personal.js   # 个人工作台
├── miniprogram/                # 微信小程序配套前端
│   ├── app.js / app.json / app.wxss
│   ├── project.config.json
│   └── pages/
│       ├── index/              # 首页
│       ├── cypress/            # 古柏平台
│       ├── cypress-detail/     # 古柏详情
│       ├── forum/              # 社区论坛
│       ├── post-detail/        # 帖子详情
│       └── profile/            # 个人中心
├── CONTRIBUTING.md             # 共建指南
├── LICENSE                     # MIT 开源协议
└── README.md
```

## 技术说明

- Web 主站：原生 HTML / CSS / JavaScript，hash 路由，localStorage 持久化，无第三方依赖。
- 小程序：微信原生小程序框架，页面四件套（`.wxml` / `.js` / `.wxss` / `.json`），数据层与 Web 端结构对齐。
- 设计语言：古柏深绿 + 蜀光金 + 宣纸米，国风与现代结合。

## 开源共建

欢迎任何形式的贡献：

1. **提功能建议** — 在社区论坛「功能建议」板块发帖，或在 GitHub 提交 Issue。
2. **改代码** — Fork 项目，修改后提交 Pull Request。
3. **补内容** — 古柏档案、讲解词、研学课程等内容欢迎补充校对。
4. **做传播** — 分享平台，让更多人参与护柏行动。

参与前请阅读 [CONTRIBUTING.md](./CONTRIBUTING.md)。

后续接手、换模型或换开发环境时，请先阅读 [docs/HANDOFF.md](./docs/HANDOFF.md)，其中说明了文件职责、路由、数据结构与修改入口。

## 数据说明

当前所有古柏资料、文化介绍、讲解词等内容均为**演示示例数据**，仅用于展示平台功能；正式使用前需由专业团队考证与授权。

## 后续规划

- 接入云数据库与真实注册登录，使论坛 UGC 数据可跨设备持久保存。
- 补充小程序研学课程、语音导览等子页面。
- 接入真实语音资源与古柏专业资料。
- 完善自动化测试与协作流程。

## License

本项目采用 [MIT License](./LICENSE) 开源。
