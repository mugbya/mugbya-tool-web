# mugbya 工具箱

mugbya 软件与工具的统一入口页。纯静态、无构建步骤，任何静态托管（Nginx、COS 静态网站、GitHub Pages 等）把目录原样上传即可使用。

- 入口页：`index.html`（线上地址：https://mugbya.com）
- 数据：`assets/tools.js`（**唯一的维护入口**）
- 样式与渲染：`assets/styles.css` / `assets/app.js`
- 部署配置：`deploy/nginx.conf`、`.github/workflows/deploy.yml`

## 页面能力

- 首屏标题、项目统计，以及「查看全部工具 / GitHub」两个入口
- 单一「全部工具」区，所有项目用大卡片展示
- 每张卡片带官网 / GitHub / Releases 入口
- 深色 / 浅色主题切换（记住本机选择）
- 响应式布局，手机、平板、桌面都能用
- 分享到微信 / Slack / X 时带预览图（`assets/og-cover.png`，1200×630）
- 无外部 CDN、无第三方脚本，页面不托管任何安装包

## 本地预览

```bash
cd mugbya-tool-web
python3 -m http.server 8080
# 打开 http://127.0.0.1:8080
```

也可以直接双击 `index.html` 预览（所有数据都在本地 JS 文件里，不依赖 fetch）。

## 维护工具列表

所有产品信息都在 [`assets/tools.js`](assets/tools.js) 的 `window.MUGBYA` 里。新增一个工具，只需要在 `tools` 数组里加一项：

```js
{
  id: "my-tool",                 // 唯一标识
  name: "MyTool",
  subtitle: "一句话定位",
  tagline: "卡片上的主标语",
  description: "2~3 句介绍",
  category: "desktop",           // categories 里的 id
  status: "live",                // live / oss / infra
  icon: "download",              // app.js 里的图标 key
  accent: "#8b5cf6",             // 卡片强调色
  tags: ["Tauri", "工具"],        // 最多显示 5 个
  links: [                       // 可选，第一项为主按钮
    { label: "官网", href: "https://example.com", type: "website" },
    { label: "GitHub", href: "https://github.com/mugbya/xxx", type: "github" }
  ],
  note: "可选的一行补充说明"
}
```

### 状态

| 字段 | 值 | 含义 |
|---|---|---|
| `status` | `live` | 已上线（绿色） |
| `status` | `oss` | 开源（蓝色） |
| `status` | `infra` | 基础设施（紫色） |

### 一个产品，多个入口

RTP Stream Analyzer 的 Web 版与桌面版（RTPShark）合并为一张卡片，通过不同链接分别指向 Web 站、桌面版 Releases 和 GitHub。以后新增「同一产品的多个形态」时，同样用 `links` 区分即可，不需要新增卡片。

## 当前收录

> 下表是整理时的快照；页面实际以 `assets/tools.js` 为准。

| 项目 | 方向 | 状态 | 入口 |
|---|---|---|---|
| RustyTube | 桌面工具 | 已上线 | [官网](https://rustytube.mugbya.com/) · [GitHub](https://github.com/mugbya/RustyTube) |
| FSLogAnalyzer | VoIP 通信 | 已上线 | [官网](https://fsloganalyzer.mugbya.com/) · [GitHub](https://github.com/mugbya/FSLogAnalyzer) |
| RTP Stream Analyzer | VoIP 通信 | 已上线 | [Web 版](https://rtp-analyzer.com/) · [桌面版](https://github.com/mugbya/rtpshark/releases/latest) · [GitHub](https://github.com/mugbya/rtp-stream-analyzer) |
| License Server | 基础设施 | 基础设施 | [GitHub](https://github.com/mugbya/license-server) |

## 部署

### 1. 服务器准备

先把 `mugbya.com` 和 `www.mugbya.com` 的 A 记录都指向这台服务器，然后：

```bash
sudo mkdir -p /opt/mugbya-tool-web /etc/nginx/ssl
sudo chown $(whoami) /opt/mugbya-tool-web
```

站点域名是 `mugbya.com`，`www.mugbya.com` 会 301 跳转到主域。先只启用 80 的 server 块，复制到 `/etc/nginx/conf.d/`：

```bash
sudo cp deploy/nginx.conf /etc/nginx/conf.d/mugbya-tool-web.conf
sudo nginx -t && sudo systemctl reload nginx
```

### 2. 签证书

```bash
acme.sh --issue -d mugbya.com -d www.mugbya.com -w /opt/mugbya-tool-web
acme.sh --install-cert -d mugbya.com \
  --fullchain-file /etc/nginx/ssl/mugbya.com.pem \
  --key-file       /etc/nginx/ssl/mugbya.com.key \
  --reloadcmd      "nginx -s reload"
```

证书签好后，取消 `deploy/nginx.conf` 里 443 块的注释，再 `nginx -t && systemctl reload nginx`。

### 3. GitHub Actions 自动部署

推送到 `main` 后自动 rsync 到服务器。在仓库 **Settings → Secrets and variables → Actions** 配置（命名与 RustyTube-web / FSLogAnalyzer-web 一致）：

| Secret | 说明 |
|---|---|
| `SERVER_HOST` | 服务器地址 |
| `SERVER_USER` | SSH 登录用户（需要对 `/opt/mugbya-tool-web` 有写权限） |
| `SSH_PRIVATE_KEY` | 部署私钥 |
| `SSH_PORT` | 可选，默认 22 |

也可以在 Actions 页面手动触发 `workflow_dispatch`。

## 文件结构

```
mugbya-tool-web/
├── index.html                 # 页面结构 + SEO / OG 标签
├── assets/
│   ├── tools.js               # 工具数据（唯一维护入口）
│   ├── app.js                 # 渲染、主题切换
│   ├── styles.css             # 样式（深/浅主题、响应式）
│   ├── og-cover.png           # 社交分享封面图（1200×630）
│   ├── theme-init.js          # 首屏恢复主题，避免闪烁
│   └── favicon.svg
├── deploy/
│   └── nginx.conf             # Nginx + acme.sh 配置
├── .github/workflows/deploy.yml
└── README.md
```

> `index.html` 里的 CSS / JS 带了 `?v=20261215g` 版本号。修改 `styles.css` 或 `app.js` 后，把这些版本号（含 `og:image` 上的 `?v=`）一起改掉，避免浏览器和社交平台继续使用旧缓存。`tools.js` 在 Nginx 配置里单独设为 `no-cache`，改工具数据不需要动版本号。
>
> 换了标题 / 文案导致分享卡需要重做时，重新生成 1200×630 的 `assets/og-cover.png`，并同步改上面那组版本号。

## 说明

- 本站不是下载站，安装包由各产品官网或 GitHub Releases 分发。
- 各产品遵循各自仓库的许可证；页面本身仅用于入口展示。
- 页面只收录对外分享的项目；新增或下架只需改 `assets/tools.js`。
