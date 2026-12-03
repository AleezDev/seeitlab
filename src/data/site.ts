export const SITE_URL = import.meta.env.SITE;
export const withBase = (path: string) =>
  `${import.meta.env.BASE_URL.replace(/\/$/, "")}/${path.replace(/^\/+/, "")}`;
export const BRAND = "SeeIt Lab";
export const PRODUCT = "Pill Counter";
// Fill in Pill Counter's real ASC Apple ID when available.
export const APP_STORE_ID: string = "";
export const APP_STORE_CAMPAIGNS = { product: "web-product", blog: "web-blog", tool: "web-tool" } as const;
export type AppStoreCampaign = typeof APP_STORE_CAMPAIGNS[keyof typeof APP_STORE_CAMPAIGNS];
export const appStoreCampaignUrl = (_campaign: AppStoreCampaign): string | undefined =>
  APP_STORE_ID ? `https://apps.apple.com/app/id${APP_STORE_ID}` : undefined;
export const locales = ["en", "zh-hans"] as const;
export type Locale = typeof locales[number];
export const productNames: Record<Locale, string> = { en: PRODUCT, "zh-hans": "药片计数器" };
export const legalPages = ["terms", "privacy", "support"] as const;
export type LegalPage = typeof legalPages[number];

export const localeMeta = {
  en: { label: "English", htmlLang: "en" },
  "zh-hans": { label: "简体中文", htmlLang: "zh-Hans" },
} satisfies Record<Locale, { label: string; htmlLang: string }>;

export const localePath = (locale: Locale, path = "") => {
  const page = path.replace(/^\/+|\/+$/g, "");
  return withBase(`pillcounter/${locale === "en" ? "" : `${locale}/`}${page ? `${page}/` : ""}`);
};
export const localeShortLabel = { en: "EN", "zh-hans": "简体" };
export const languageSuggestionCopy = {
  "zh-hans": { ariaLabel: "语言建议", prompt: "切换到你的常用语言？", switchLabel: "简体中文", closeLabel: "继续使用 English" },
};

export const legalLabels = {
  en: { terms: "User Agreement", privacy: "Privacy Policy", support: "Support" },
  "zh-hans": { terms: "用户协议", privacy: "隐私政策", support: "技术支持" },
} satisfies Record<Locale, Record<LegalPage, string>>;

export const legalDescriptions = {
  en: {
    terms: "Read the Pill Counter terms of use and subscription information.",
    privacy: "Learn how Pill Counter handles camera images, counting records, and purchase information.",
    support: "Get help with Pill Counter and contact SeeIt Lab.",
  },
  "zh-hans": {
    terms: "阅读药片计数器用户协议与订阅说明。",
    privacy: "了解药片计数器如何处理相机画面、计数记录和购买信息。",
    support: "获取药片计数器使用帮助，联系 SeeIt Lab。",
  },
} satisfies Record<Locale, Record<LegalPage, string>>;

export const legalDocuments = Object.fromEntries(locales.map((locale) => [
  locale,
  Object.fromEntries(legalPages.map((page) => [page, `docs/pillcounter/${page}-${locale}.md`])),
])) as Record<Locale, Record<LegalPage, string>>;

export const copy = {
  en: {
    skipToContent: "Skip to content", relatedInformationLabel: "Related information", languageLabel: "Language",
    primaryNavAria: "Primary navigation", resourceNavLabel: "Resources", navAbout: "About", navGet: "Get the app",
    menuLabel: "Menu", footerNavAria: "Footer navigation", footerExplore: "Explore",
    emptyBlogDirectoryLabel: "", downloadPending: "Download link coming soon",
  },
  "zh-hans": {
    skipToContent: "跳至正文", relatedInformationLabel: "相关信息", languageLabel: "语言",
    primaryNavAria: "主导航", resourceNavLabel: "相关资源", navAbout: "关于", navGet: "下载 App",
    menuLabel: "菜单", footerNavAria: "页脚导航", footerExplore: "探索",
    emptyBlogDirectoryLabel: "", downloadPending: "下载链接待配置",
  },
};
