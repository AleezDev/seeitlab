# SeeIt Lab Website

SeeIt Lab 多产品网站。复用 LessPhoto Website 的 Astro 静态构建、Markdown 文档渲染和协议页布局，首期仅包含 Pill Counter 的隐私政策、用户协议和技术支持。由 GitHub Pages 托管，正式域名为 `seeitlab.com`。

## 开发与构建

```bash
npm ci
npm run dev
npm run build
```

需要 Node.js 24。构建结果位于 `dist/`，可交由支持目录路径的静态托管服务发布。无服务端、无数据库。

## GitHub Pages 部署与 Fork

仓库：`https://github.com/AleezDev/seeitlab`。推送到 `main` 后，`.github/workflows/deploy.yml` 自动安装依赖、构建并发布到 GitHub Pages；也可以在 Actions 中手动运行。

正式地址前缀：`https://seeitlab.com/`。访问下表页面时，在该前缀后拼接 `pillcounter/...`，例如：

`https://seeitlab.com/pillcounter/zh-hans/terms/`

GitHub Pages 默认地址为 `https://aleezdev.github.io/seeitlab/`，绑定自定义域名后请使用上述正式地址。

2026-12-05 已重新保存 `seeitlab.com` 自定义域名绑定，确认 TLS 证书激活并启用 Enforce HTTPS。英文和简体中文的隐私、用户协议及支持六个页面均通过 HTTPS 校验并返回 200；HTTP 与 `www` 入口跳转到正式 HTTPS 域名。

Fork 后：

1. 在新仓库的 Actions 页面启用工作流。
2. 在 Settings → Pages → Build and deployment 中，将 Source 设为 GitHub Actions。
3. 在 Actions 中手动运行 Deploy SeeIt Lab Website，或推送到 `main`。

工作流从 `actions/configure-pages` 自动读取当前仓库的域名和路径，适配不同账号、仓库名及 `<账号>.github.io` 根站点，无需手改导航、语言切换、Logo 或 canonical 链接。不需要个人访问令牌或额外 Secrets。

本地默认使用根路径。模拟项目路径构建可使用：

```bash
PUBLIC_SITE_URL=https://aleezdev.github.io PUBLIC_BASE_PATH=/seeitlab npm run build
```

## 自定义域名

2026-12-04 已在本仓库的 GitHub Pages 设置中绑定 `seeitlab.com`，阿里云 DNS 使用以下记录：

| 主机记录 | 类型 | 记录值 |
| --- | --- | --- |
| `@` | A | `185.199.108.153` |
| `@` | A | `185.199.109.153` |
| `@` | A | `185.199.110.153` |
| `@` | A | `185.199.111.153` |
| `www` | CNAME | `aleezdev.github.io` |

使用 GitHub Actions 发布时，域名配置保存在 GitHub Pages 设置，不需要 `public/CNAME`。工作流自动读取域名与根路径，Fork 不会继承该域名绑定。其他静态托管可通过 `PUBLIC_SITE_URL` 和 `PUBLIC_BASE_PATH` 指定部署地址。

## 页面

| 页面 | 英文（默认） | 简体中文 |
| --- | --- | --- |
| 隐私政策 | `/pillcounter/privacy/` | `/pillcounter/zh-hans/privacy/` |
| 用户协议 | `/pillcounter/terms/` | `/pillcounter/zh-hans/terms/` |
| 技术支持 | `/pillcounter/support/` | `/pillcounter/zh-hans/support/` |

仅维护英文、简体中文。语言切换保留当前文档类型，不自动跳转。暂不生成 `/` 或 `/pillcounter/` 首页，访问这两个地址由托管服务返回 404；请直接使用上表中的页面地址。

## 维护位置

- `docs/pillcounter/`：六份 Markdown 文档，按产品归档。
- 两份协议以 LessPhoto 的中英文原文为基准，保留相同栏目顺序与通用条款；仅替换产品功能、周／年订阅、相机及计数记录等实际差异。栏目下使用段落和分点，必要时加粗，不增加下一级标题。
- `src/data/site.ts`：品牌、域名、页面标签及两种语言的路径映射。
- `src/layouts/`、`src/components/`：直接复用 LessPhoto 的 BaseLayout、LegalLayout、Header、Footer、ContentFrame、SEOHead 和 AppStoreButton；仅适配本站品牌、路由、两种语言及未开放的功能入口。
- `src/pages/pillcounter/`：静态路由。
- `src/styles/global.css`：完整复用 LessPhoto 原始样式，保持布局、间距、字体及响应式规则一致。
- `src/styles/seeitlab.css`：导航品牌名使用默认系统字体、字重 800，并补充未配置下载链接的样式。
- `public/assets/app-icon.svg`：导航图标，来自用户提供的 `LaunchLogoLight.svg`，与 LessPhoto 一样通过 `<img>` 引用并复用原尺寸和样式。导航名称按页面语言显示「药片计数器」或「Pill Counter」。
- `.github/workflows/deploy.yml`：沿用 LessPhoto 的 GitHub Actions 构建与 Pages 发布流程，自动适配仓库路径。

以后增加其他产品时，按产品新增 `docs/<product>/` 和 `src/pages/<product>/`，共用布局。LessPhoto 现有站点与 `lessphoto.cc` 暂时保留。

## 发布前待办

- 文档当前为待审草稿；按实际发布版本复核功能、数据处理方式及更新日期。
- 确认公开的开发者主体信息；SeeIt Lab 目前仅作为品牌，不假设为已注册公司。
- 配置 `support@seeitlab.com` 并验证收发。页面已引用该拟用邮箱，但尚未验证其可用性。
- 在 `src/data/site.ts` 填写 Pill Counter 的 `APP_STORE_ID`，启用下载按钮；未填写时保留原按钮外观且不可跳转。
- 六个正式链接已于 2026-12-05 验证 HTTPS 访问；后续部署变更后复查。

隐私草稿参考当前 PillCount 代码中的本地识别、拍照记录、StoreKit、钥匙串及本地时间校验。未沿用 LessPhoto 的 TelemetryDeck、照片清理、永久会员等产品专属说明；后续如新增分析 SDK 或联网能力，应同步更新。
