# 项目交接说明（模型无关）

本文件面向**后续接手的人或任意 AI 模型**。本项目不依赖 WorkBuddy、特定模型或任何在线服务；只需标准浏览器 / 微信开发者工具即可运行。

## 1. 仓库与版本

- 仓库：`https://github.com/yizhipeiqi/qingbai-shuguang`（公开，任何人可查看 / 克隆 / Fork）
- 默认分支：`main`
- 稳定快照标签：`v0.1.0`（对应首批完整可运行版本）
- 克隆：

```bash
git clone https://github.com/yizhipeiqi/qingbai-shuguang.git
cd qingbai-shuguang
```

后续机器如果没有登录 GitHub，需要先配置凭据（HTTPS 方式）：

```bash
gh auth login                 # 或 git config --global credential.helper manager
git config user.name "你的名字"
git config user.email "你的邮箱"
```

Windows 上若推送报 schannel / TLS 错误：

```bash
git -c http.sslBackend=openssl push
```

## 2. 运行方式

### Web 主站

零依赖，任选其一：

- 直接双击打开 `web/index.html`
- 或启动本地服务器：

```bash
cd web
python -m http.server 8080
# 浏览器访问 http://localhost:8080
```

### 微信小程序

用微信开发者工具「导入项目」，目录选择 `miniprogram/`，AppID 可先用测试号（`touristappid`）。无需 npm install，无构建步骤。

## 3. 技术栈

| 端 | 技术 | 依赖 |
| --- | --- | --- |
| Web | 原生 HTML + CSS + ES5 JavaScript，hash 路由 | 无（图标为内联 SVG，无 CDN） |
| 小程序 | 微信原生小程序（WXML/WXSS/JS/JSON） | 无 |

代码刻意保持无框架、无构建工具，目的是让任何环境都能直接打开修改。

## 4. 文件地图与职责

```
web/
├── index.html              页面骨架，按顺序加载 css/js
├── css/
│   ├── style.css           设计变量、通用组件、工具类
│   └── pages.css           各页面专属样式
└── js/
    ├── data.js             唯一数据源：种子数据 + localStorage 读写 API（window.QBSG.DB）
    ├── core.js             工具函数、SVG 图标、弹窗、导航、收藏（window.QBSG）
    ├── app.js              路由解析、页头页脚、登录注册、模块事件绑定、启动入口
    ├── pages-home.js       Q.pages.home / Q.pages.opensource
    ├── pages-forum.js      Q.pages.forum（含帖子详情与评论交互）
    ├── pages-cypress.js    Q.pages.cypress（8 个 tab）
    └── pages-personal.js   Q.pages.personal（4 个 tab）
miniprogram/
├── app.js                  全局逻辑、种子数据初始化（qbsg_seed_v1）
├── app.json                页面清单与 tabBar
├── app.wxss                全局样式
├── project.config.json     微信开发者工具项目配置
├── manifest.json           项目元信息（无功能作用）
├── sitemap.json            小程序索引规则
└── pages/
    ├── index/              首页门户
    ├── cypress/            古柏平台列表
    ├── cypress-detail/     古柏详情（收藏）
    ├── forum/              论坛列表 + 发帖
    ├── post-detail/        帖子详情 + 点赞 + 评论
    └── profile/            个人中心
```

## 5. Web 路由与页面参数

路由格式为 `#/<页面>?<参数>`，由 `core.js` 的 `parseHash()` 解析，由 `app.js` 的 `Q.render()` 分发：

| 页面 | hash | 支持参数 |
| --- | --- | --- |
| 首页 | `#/home` | — |
| 开源共建 | `#/opensource` | — |
| 社区论坛 | `#/forum` | `post=<帖子ID>` 打开帖子详情 |
| 古柏平台 | `#/cypress` | `tab=archive|culture|audio|knowledge|scripts|courses|team|community` |
| 个人工作台 | `#/personal` | `tab=plans|tasks|favorites|contrib|settings` |

新增页面时：在 `pages-*.js` 中注册 `Q.pages.<name>`，并在 `app.js` 的 `titles` 映射中补标题即可。

## 6. 数据层

### Web 端

- localStorage 键：`qingbai_shuguang_v1`
- 全部数据由 `web/js/data.js` 的 `seed()` 生成；首次访问自动写入。
- 顶层字段：

| 字段 | 内容 |
| --- | --- |
| `user` / `auth` | 当前用户资料 / 登录态 |
| `stats` | 首页数据看板 |
| `boards` / `posts` / `comments` | 论坛板块、帖子、评论 |
| `repositories` / `contributors` | 开源项目与贡献者 |
| `cypresses` / `audioGuides` / `knowledge` / `scripts` | 古柏档案、语音导览、知识库、讲解词库 |
| `courses` / `activities` | 研学课程与团队活动档案 |
| `plans` / `tasks` / `favorites` | 个人计划、任务、收藏 |

- 读写 API（`window.QBSG.DB`）：`get(key)`、`all()`、`set(key, val)`、`push(key, item)`、`update(key, id, patch)`、`remove(key, id)`、`reset()`、`today()`。
- 需要恢复演示数据时调用 `DB.reset()`。

### 小程序端

- 存储键：`qbsg_seed_v1`（种子数据）、`qbsg_user`（用户资料）
- 结构：`user`、`stats`、`cypresses`、`boards`、`posts`、`favorites`，与 Web 端保持字段一致。
- 页面通过 `getApp().getSeed()` / `getApp().saveSeed(seed)` 读写。

> 当前所有古柏资料、文化介绍、讲解词均为演示示例数据。正式使用前必须由专业团队考证与授权。

## 7. 常见修改入口

| 需求 | 修改位置 |
| --- | --- |
| 改配色 / 字体 | `web/css/style.css` 顶部 CSS 变量、`miniprogram/app.wxss` |
| 增改古柏档案 | `web/js/data.js` 的 `cypresses`、`miniprogram/app.js` 的 `cypresses` |
| 增改论坛板块 | `web/js/data.js` 的 `boards`、`miniprogram/app.js` 的 `boards` |
| 调整页面结构 | 对应 `pages-*.js` 的 `Q.pages.<name>` 函数 |
| 新增小程序页面 | 在 `app.json` 的 `pages` 注册，并创建四件套文件 |

## 8. 后续升级路线

1. 接入云数据库与真实注册登录，替换 localStorage 持久化（论坛 UGC 跨设备保存）。
2. 补充小程序研学课程、语音导览、知识库等子页面，与 Web 端对齐。
3. 接入真实语音资源与经考证的古柏资料。
4. 增加自动化测试与 CI。

## 9. 交接检查清单

- [x] 代码可独立运行，无 WorkBuddy / 特定模型依赖
- [x] 无外部 CDN、无 npm 依赖、无构建步骤
- [x] 数据层与页面职责分离，新增数据只需改 `data.js` / `app.js`
- [x] 已创建 Git 仓库并推送全部源码（44 个文件）
- [x] 已打稳定版本标签 `v0.1.0`
