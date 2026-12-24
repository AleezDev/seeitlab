export const APP_STORE_ID = "6772085946";
export const APP_STORE_URL = `https://apps.apple.com/app/id${APP_STORE_ID}`;
export const APP_STORE_PROVIDER_TOKEN = "128874359";
export const APP_STORE_CAMPAIGNS = {
  product: "web-product",
  blog: "web-blog",
} as const;
export type AppStoreCampaign = typeof APP_STORE_CAMPAIGNS[keyof typeof APP_STORE_CAMPAIGNS];

export const appStoreCampaignUrl = (campaign: AppStoreCampaign, product: Product = "lessphoto") =>
  product === "pillcounter" ? PILL_COUNTER_STORE_URL :
  `https://apps.apple.com/app/apple-store/id${APP_STORE_ID}?pt=${APP_STORE_PROVIDER_TOKEN}&ct=${encodeURIComponent(campaign)}&mt=8`;
export const SITE_URL = import.meta.env.SITE;
export const BRAND = "SeeIt Lab";
export const withBase = (path: string) =>
  `${import.meta.env.BASE_URL.replace(/\/$/, "")}/${path.replace(/^\/+/, "")}`;
export type Product = "lessphoto" | "pillcounter";
export type SiteArea = Product | "lab" | "tools";

export const productName = (product: Product, locale: Locale) =>
  product === "lessphoto" ? "LessPhoto" : locale === "en" ? "Pill Counter" : "药片计数器";
export function productIcon(product: Product, corners: "rounded" | "square" = "rounded") {
  const filename = corners === "square" ? "icon-square.svg" : "icon.svg";
  return withBase(`assets/${product}/${filename}`);
}

export const PILL_COUNTER_STORE_URL = import.meta.env.PUBLIC_PILL_COUNTER_STORE_URL || undefined;
export const LESSPHOTO_INDEXABLE = import.meta.env.PUBLIC_LESSPHOTO_INDEXABLE === "true";

export type Locale = "en" | "zh-hans";
export const legalPages = ["terms", "privacy", "support"] as const;
export type LegalPage = typeof legalPages[number];

export const locales: Locale[] = ["en", "zh-hans"];

export const localeMeta: Record<Locale, { label: string; htmlLang: string }> = {
  en: { label: "English", htmlLang: "en" },
  "zh-hans": { label: "简体中文", htmlLang: "zh-Hans" },
};

export const localeShortLabel: Record<Locale, string> = {
  en: "EN",
  "zh-hans": "简体",
};

export const languageSuggestionCopy = {
  "zh-hans": {
    ariaLabel: "语言建议",
    prompt: "切换到你的常用语言？",
    switchLabel: "简体中文",
    closeLabel: "继续使用 English",
  },
} satisfies Record<Exclude<Locale, "en">, {
  ariaLabel: string;
  prompt: string;
  switchLabel: string;
  closeLabel: string;
}>;

export const localePath = (locale: Locale, path = "", area: SiteArea = "lessphoto") => {
  const segments = [
    area === "lab" ? "" : area,
    locale === "en" ? "" : locale,
    path.replace(/^\/+|\/+$/g, ""),
  ].filter(Boolean);
  return withBase(segments.length ? segments.join("/") + "/" : "");
};

export const copy = {
  en: {
    seoTitle: "iPhone Photo Cleaner: Duplicate & Similar Photos | LessPhoto",
    seoDescription:
      "Clean duplicate and similar photos, review by month or at random, compress large photos, and clear old screenshots—privately on your iPhone.",
    navHome: "Home",
    navFeatures: "Features",
    navBlog: "Blog",
    navAbout: "About",
    relatedInformationLabel: "Related information",
    navPrivacy: "Privacy Policy",
    navGet: "Get the app",
    menuLabel: "Menu",
    resourceNavLabel: "Resources",
    blogDirectoryLabel: "Recommended articles",
    blogReadingLabel: "Reading now",
    blogArticleBreadcrumb: "Article",
    blogCtaDescription: "Clean up iPhone photos, free up more space.",
    emptyBlogDirectoryLabel: "Published blog articles will appear here.",
    skipToContent: "Skip to content",
    homeAria: "LessPhoto home",
    primaryNavAria: "Primary navigation",
    footerNavAria: "Footer navigation",
    heroTitle: "Clean Up Photos. Free Up iPhone Space.",
    heroTitleAccent: "Free Up iPhone Space",
    heroDescription:
      "Clean duplicates and similar shots, swipe through old photos, compress large images, and clear screenshots. All photo processing stays on your iPhone.",
    heroPrimary: "Get the app",
    featureLearnMore: "Learn more",
    featureDuplicateLink: "Clean duplicate photos",
    featureSimilarLink: "Clean similar photos",
    features: [
      {
        key: "similar",
        title: "Clean Up Duplicate & Similar Photos.",
        titleAccent: "Duplicate & Similar Photos",
        description:
          "Merge duplicates without losing albums or favorites. For similar photos, keep the best shots and unique perspectives, then review what LessPhoto preselects.",
      },
      {
        key: "swipe",
        title: "Swipe to Clean Up iPhone Photos.",
        titleAccent: "Swipe to Clean Up",
        description:
          "Review by month or at random. Swipe unwanted photos to the trash, check the batch, then delete.",
      },
      {
        key: "compression",
        title: "Compress Large iPhone Photos.",
        titleAccent: "Compress Large",
        description:
          "Choose More Detail or Smaller Size. Create a HEIC copy and compare it with the original.",
      },
      {
        key: "screenshots",
        title: "Clear Old iPhone Screenshots.",
        titleAccent: "Clear Old",
        description:
          "Filter screenshots by age, review them together, and delete what you no longer need.",
      },
    ],
    privacyTitle: "Private by Design. Processed on iPhone.",
    privacyTitleAccent: "Processed on iPhone",
    privacyDescription:
      "LessPhoto analyzes, compares, and processes photos on your device. Your photo library is not uploaded, and no account is required for core tools.",
    faqTitle: "FAQ",
    finalTitle: "Start cleaning your photo library.",
    finalDescription: "Keep the photos you love and clear the ones you no longer need.",
    languageLabel: "Language",
    artworkLabel: "Artwork placeholder",
    artworkHint: "Final product artwork will be added here.",
  },
  "zh-hans": {
    seoTitle: "LessPhoto：iPhone 照片清理｜重复照片、相似照片与大图压缩",
    seoDescription: "清理 iPhone 中的重复与相似照片，按月份或随机回顾照片，压缩占空间的大图，并按日期批量清理旧截图。",
    navHome: "首页",
    navFeatures: "功能介绍",
    navBlog: "博客",
    navAbout: "关于",
    relatedInformationLabel: "相关信息",
    navPrivacy: "隐私政策",
    navGet: "下载 App",
    menuLabel: "菜单",
    resourceNavLabel: "资源与帮助",
    blogDirectoryLabel: "文章推荐",
    blogReadingLabel: "正在阅读",
    blogArticleBreadcrumb: "正文",
    blogCtaDescription: "清理 iPhone 照片，释放更多空间。",
    emptyBlogDirectoryLabel: "博客文章发布后会显示在这里。",
    skipToContent: "跳到主要内容",
    homeAria: "LessPhoto 首页",
    primaryNavAria: "主导航",
    footerNavAria: "页尾导航",
    heroTitle: "清理 iPhone 照片，释放更多空间。",
    heroTitleAccent: "释放更多空间",
    heroDescription: "扫描重复与相似照片，一键清理重复项；按月份或随机回顾照片，压缩占空间的大图，并按日期清理旧截图。所有处理均在 iPhone 本机完成。",
    heroPrimary: "下载 App",
    featureLearnMore: "了解更多",
    featureDuplicateLink: "清理重复照片",
    featureSimilarLink: "对比相似照片",
    features: [
      { key: "similar", title: "清理重复照片与相似照片。", titleAccent: "相似照片", description: "合并重复照片时，自动保留用户相簿与收藏状态。整理相似照片时，标记通常更值得关注的最佳照片与特色视角，方便你重点比较后确认。" },
      { key: "swipe", title: "滑动删除与整理照片。", titleAccent: "滑动删除", description: "按月份或随机回顾照片，上滑将不需要的照片加入回收站，完成后集中检查并一键删除。" },
      { key: "compression", title: "压缩占空间的大图。", titleAccent: "压缩", description: "选择「保持高清细节」或「更省空间」，生成 HEIC 压缩副本后直接与原图对比。" },
      { key: "screenshots", title: "按日期清理旧截图。", titleAccent: "清理旧截图", description: "筛选 3 天前、1 周前或 1 个月前的截图，集中检查并批量删除。" },
    ],
    privacyTitle: "照片只在 iPhone 本机处理。",
    privacyTitleAccent: "iPhone 本机",
    privacyDescription: "照片的分析、对比和整理都在设备本机完成。LessPhoto 不会上传照片库内容，核心功能也无需注册账号。",
    faqTitle: "常见问题",
    finalTitle: "开始整理你的 iPhone 照片。",
    finalDescription: "保留喜欢的照片，清理不再需要的内容。",
    languageLabel: "语言",
    artworkLabel: "功能图占位",
    artworkHint: "后续将在这里替换最终产品视觉。",
  },
} as const satisfies Record<Locale, Record<string, unknown>>;

export const legalLabels: Record<Locale, Record<LegalPage, string>> = {
  en: { terms: "User Agreement", privacy: "Privacy Policy", support: "Support" },
  "zh-hans": { terms: "用户协议", privacy: "隐私政策", support: "技术支持" },
};

export const legalDescriptions: Record<Locale, Record<LegalPage, string>> = {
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
};

export const blogIndexCopy: Record<Locale, {
  seoTitle: string;
  seoDescription: string;
}> = {
  en: {
    seoTitle: "LessPhoto Blog – iPhone Photo Organization",
    seoDescription: "Practical guidance for organizing iPhone photos, reviewing similar shots, managing screenshots, and understanding iCloud deletion behavior.",
  },
  "zh-hans": {
    seoTitle: "LessPhoto 博客：iPhone 照片整理",
    seoDescription: "了解如何整理 iPhone 照片、对比相似照片、清理截屏，以及理解 iCloud 照片删除规则。",
  },
};
