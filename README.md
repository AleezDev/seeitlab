# SeeIt Lab

SeeIt Lab 的双语 Astro 静态站。正式域名为 `seeitlab.com`，由 GitHub Pages 托管。

| 页面 | 英文 | 简体中文 |
| --- | --- | --- |
| SeeIt Lab 首页 | `/` | `/zh-hans/` |
| LessPhoto | `/lessphoto/` | `/lessphoto/zh-hans/` |
| Pill Counter | `/pillcounter/` | `/pillcounter/zh-hans/` |
| 图片转换器 | `/tools/image-converter/` | `/tools/zh-hans/image-converter/` |

Pill Counter 的隐私政策、用户协议与技术支持继续使用 `/pillcounter/{privacy,terms,support}/` 和 `/pillcounter/zh-hans/{privacy,terms,support}/`。对应正文位于 `docs/pillcounter/`。

## 开发与构建

需要 Node.js 24。

```sh
npm ci
npm run dev
npm run build
```

`main` 的推送通过 GitHub Actions 构建至 `dist/` 并发布。工作流从 GitHub Pages 获取站点域名及基础路径。可用 `PUBLIC_SITE_URL` 和 `PUBLIC_BASE_PATH` 模拟部署环境。

## App 的 FAQ

所有应用的中英文问答统一维护在 [src/data/faq.md](src/data/faq.md)。层级依次是 `# 应用标识`、`## 语言`、`### 页面标识`、`#### 问题`，问题下方写一段答案。页面标识使用 `home` 或功能页路径中 `features/` 后面的名称。多个功能页共用同一条问答时，在同一行用逗号列出页面标识。

- App 首页按 Markdown 顺序汇总当前语言的全部问答，默认只显示前 12 个问题。超过 12 条时，用户可以点「显示全部」在原地展开，刷新页面后恢复默认显示。优先把通用和常见问题放在前面。
- 功能落地页仅显示分配给该页的问答，每种语言保留 2–5 条。共用问答计入每个关联页面的条数，首页只显示一次。
- 新增应用或功能页时，在同一文件补齐中英文问答。沿用首页与功能页模板即可自动读取。构建会检查缺失和数量不合规的 FAQ。

## 静态资源

- `public/assets/shared/` 存放 SeeIt 品牌素材和多个产品共用的设备样机。
- `public/assets/<应用名>/` 存放该应用的图标、封面、截图和演示视频。专供文章使用的图片放在应用目录下的 `blog/`。
- `public/assets/tools/<工具名>/` 存放独立网页工具的资源。

Pill Counter 的封面与样机资源放在 `public/assets/pillcounter/`，其中演示视频和视频预览图放在 `demos/`，截图放在 `screenshots/`。资源路径在 `src/data/pillcounter.ts` 中维护，均相对于 `public/`。需要启用下载按钮时，将已验证的公开 App Store 链接填入 GitHub Actions 变量 `PUBLIC_PILL_COUNTER_STORE_URL`。

## LessPhoto 并行迁移

新站的 LessPhoto 页面在并行期默认使用 `noindex`，并且不进入 sitemap。切换时将 GitHub Actions 变量 `PUBLIC_LESSPHOTO_INDEXABLE` 设为 `true`，构建会同时开放索引并纳入 sitemap。旧域名的 HTTP 重定向在旧域名侧配置。

| 旧域名路径示例 | 新站目标 |
| --- | --- |
| `/` | `/lessphoto/` |
| `/features/photo-compressor/` | `/lessphoto/features/photo-compressor/` |
| `/zh-hans/blog/iphone-photo-cleaner-apps/` | `/lessphoto/zh-hans/blog/iphone-photo-cleaner-apps/` |
| `/zh-hant/blog/iphone-photo-cleaner-apps/` | `/lessphoto/zh-hans/blog/iphone-photo-cleaner-apps/` |
| `/tools/webp-converter/` | `/tools/image-converter/?format=webp` |
| `/tools/heic-converter/` | `/tools/image-converter/?format=jpeg` |
| `/zh-hans/tools/heic-converter/` | `/tools/zh-hans/image-converter/?format=jpeg` |

`lessphoto.cc/config/telemetry.json` 和 `lessphoto.cc/config/share-campaign.json` 继续由旧站提供。旧版 LessPhoto 仍会访问旧域名的协议入口，切换时保留这些入口的可访问性。
