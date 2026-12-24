import type { Locale } from "./site";

export type FeatureSlug =
  | "duplicate-photo-cleaner"
  | "similar-photo-cleaner"
  | "swipe-photo-cleaner"
  | "photo-compressor"
  | "screenshot-cleaner";

export type FeatureVariant = "duplicates" | "similar" | "swipe" | "compression" | "screenshots" | "pill-live" | "pill-photo" | "pill-records";

export interface FeatureLandingContent {
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  title: string;
  titleAccent: string;
  description: string;
  variant: FeatureVariant;
  stepsTitle: string;
  steps: Array<[string, string, string]>;
  detailsTitle: string;
  detailsImage?: { src: string; width: number; height: number; alt: string };
  details: Array<{ title: string; description: string }>;
  companion?: {
    slug: "duplicate-photo-cleaner" | "similar-photo-cleaner";
    title: string;
    description: string;
    linkLabel: string;
  };
  faqTitle: string;
  finalTitle: string;
  finalDescription: string;
}

export const featureSlugs: FeatureSlug[] = [
  "duplicate-photo-cleaner",
  "similar-photo-cleaner",
  "swipe-photo-cleaner",
  "photo-compressor",
  "screenshot-cleaner",
];

export const featureSlugByKey: Partial<Record<FeatureVariant, FeatureSlug>> = {
  similar: "duplicate-photo-cleaner",
  swipe: "swipe-photo-cleaner",
  compression: "photo-compressor",
  screenshots: "screenshot-cleaner",
};

export const featureLandingUi: Record<Locale, {
  download: string;
  relatedTitle: string;
}> = {
  en: {
    download: "Get the app",
    relatedTitle: "More from LessPhoto",
  },
  "zh-hans": {
    download: "下载 App",
    relatedTitle: "LessPhoto 更多功能",
  },
};

export const featurePages: Record<Locale, Record<FeatureSlug, FeatureLandingContent>> = {
  en: {
    "duplicate-photo-cleaner": {
      seoTitle: "iPhone Duplicate Photo Cleaner | LessPhoto",
      seoDescription: "Find and merge duplicate photos on iPhone. Keep the best copy while Smart Album Inheritance preserves albums and favorites.",
      eyebrow: "Duplicate photo cleaner for iPhone",
      title: "Clean Up Duplicate Photos on iPhone.",
      titleAccent: "Duplicate Photos",
      description: "Review duplicate groups or merge them all at once. LessPhoto keeps the best copy and carries over its albums and favorite status.",
      variant: "duplicates",
      stepsTitle: "How It Works",
      steps: [
        ["1", "Review duplicate groups", "See matching photos grouped together."],
        ["2", "Choose how to merge", "Merge one group or every group at once."],
        ["3", "Confirm cleanup", "Keep the better photo with its albums and favorite status."],
      ],
      detailsTitle: "Key Features",
      details: [
        { title: "Smart Album Inheritance", description: "Pioneered by LessPhoto, it moves albums and favorite status to the photo you keep." },
        { title: "Free forever", description: "Duplicate-photo cleanup is free forever." },
      ],
      companion: {
        slug: "similar-photo-cleaner",
        title: "Duplicate vs. Similar Photos",
        description: "Duplicate photos are nearly identical copies and can usually be merged directly. Similar photos are separate shots of the same scene, with differences in framing, expression, focus, or clarity, so they should be compared before cleanup.",
        linkLabel: "Learn about similar photos",
      },
      faqTitle: "Duplicate Photo Cleaner FAQ",
      finalTitle: "Clear duplicate photos first.",
      finalDescription: "Merge matching copies, recover space, then move on to the photos that need a closer look.",
    },
    "similar-photo-cleaner": {
      seoTitle: "iPhone Similar Photo Cleaner | LessPhoto",
      seoDescription: "Find and delete similar photos on iPhone. Keep the best shots, review LessPhoto’s suggestions, and confirm every cleanup.",
      eyebrow: "Similar photo cleaner for iPhone",
      title: "Find and Delete Similar Photos on iPhone",
      titleAccent: "Similar Photos",
      description: "Find similar shots, keep the best photos, and delete the rest after reviewing LessPhoto’s suggestions.",
      variant: "similar",
      stepsTitle: "How It Works",
      steps: [
        ["1", "Review similar groups", "See bursts, retakes, and look-alike shots together."],
        ["2", "Compare suggestions", "View the full frame and compare photos marked Best or Featured first. They are usually worth a closer look."],
        ["3", "Adjust and clean", "Change any selection, then confirm the current batch."],
      ],
      detailsTitle: "Key Features",
      details: [
        { title: "Best photos and featured perspectives", description: "These labels usually point to stronger shots worth reviewing first. Compare the full frame before deciding what to keep." },
        { title: "Original aspect ratios", description: "Portrait, landscape, and square photos stay visually distinct while you compare them." },
        { title: "Switch batches or view all", description: "Review a fresh batch, open every similar group, or start filtering from a chosen point in time." },
        { title: "Processed groups stay out of the way", description: "Kept photos are marked after cleanup so the same group does not keep reappearing." },
      ],
      companion: {
        slug: "duplicate-photo-cleaner",
        title: "Duplicate vs. Similar Photos",
        description: "Duplicate photos are nearly identical copies and can usually be merged directly. Similar photos are separate shots of the same scene, with differences in framing, expression, focus, or clarity, so they should be compared before cleanup.",
        linkLabel: "Learn about duplicate photos",
      },
      faqTitle: "Similar Photo Cleaner FAQ",
      finalTitle: "Compare the whole photo before deleting.",
      finalDescription: "See the framing, keep the right shot, and stay in control of every deletion.",
    },
    "swipe-photo-cleaner": {
      seoTitle: "Swipe Photo Cleaner for iPhone | LessPhoto",
      seoDescription: "Review iPhone photos by month or at random. Swipe unwanted shots to the trash, check the batch, then delete.",
      eyebrow: "Swipe photo cleaner for iPhone",
      title: "Swipe to Clean Up Photos on iPhone.",
      titleAccent: "Swipe to Clean Up",
      description: "Review photos by month or at random. Swipe unwanted shots to the trash, check the batch, then delete when you are ready.",
      variant: "swipe",
      stepsTitle: "How It Works",
      steps: [
        ["1", "Choose a month or random review", "Continue a month you were organizing or rediscover photos in a random batch."],
        ["2", "Swipe unwanted photos up", "Review one photo at a time and move unwanted shots into the trash."],
        ["3", "Check the trash and confirm", "Review the pending deletions, then approve the batch when you are ready."],
      ],
      detailsTitle: "Key Features",
      details: [
        { title: "Continue where you stopped", description: "Monthly cleanup keeps your latest progress ready on the home screen." },
        { title: "Random rediscovery", description: "Unexpected memories make cleanup feel less like a chore." },
        { title: "Organize while you review", description: "Add a photo to an album without leaving the swipe flow." },
      ],
      faqTitle: "Swipe Photo Cleaner FAQ",
      finalTitle: "Turn a crowded camera roll into a few easy decisions.",
      finalDescription: "Swipe a little now, continue later, and only delete when you are ready.",
    },
    "photo-compressor": {
      seoTitle: "iPhone Photo Compressor for Large Photos | LessPhoto",
      seoDescription: "Compress large iPhone photos to HEIC. Choose more detail or a smaller size, then compare the result with the original.",
      eyebrow: "HEIC photo compressor for iPhone",
      title: "Compress Large Photos on iPhone.",
      titleAccent: "Compress Large Photos",
      description: "Create smaller HEIC copies with More Detail or Smaller Size. Compare each result with the original before deciding what to keep.",
      variant: "compression",
      stepsTitle: "How It Works",
      steps: [
        ["1", "Choose large photos", "Open Large Photo Compression in the toolbox and select the photos you want to compress."],
        ["2", "Choose a compression mode", "Select More Detail or Smaller Size."],
        ["3", "Create and compare", "Generate the compressed copies, compare them with the originals, then decide what to keep."],
      ],
      detailsTitle: "Key Features",
      details: [
        { title: "Native HEIC format", description: "Balance visible detail and file size with the high-efficiency format supported by iOS." },
        { title: "Original and compressed side by side", description: "Compare both versions directly instead of searching for the original again." },
      ],
      faqTitle: "Photo Compression FAQ",
      finalTitle: "Keep the photo. Use less space.",
      finalDescription: "Find large photos, preview the savings, and create smaller HEIC copies on your iPhone.",
    },
    "screenshot-cleaner": {
      seoTitle: "iPhone Screenshot Cleaner by Date | LessPhoto",
      seoDescription: "Filter old iPhone screenshots by date. Review screenshots older than three days, one week, or one month, then delete them in batches.",
      eyebrow: "Screenshot cleaner for iPhone",
      title: "Clean Up Old Screenshots on iPhone.",
      titleAccent: "Old Screenshots",
      description: "Filter screenshots older than three days, one week, or one month. Review the results, then delete what you no longer need.",
      variant: "screenshots",
      stepsTitle: "How It Works",
      steps: [
        ["1", "Open Screenshot Cleanup", "See your screenshots together without searching through the whole photo library."],
        ["2", "Choose a date range", "Filter screenshots from three days ago, one week ago, one month ago, or another period."],
        ["3", "Select and delete in batches", "Choose the screenshots you no longer need, then confirm deletion."],
      ],
      detailsTitle: "Key Features",
      details: [
        { title: "Everyday date ranges", description: "Quickly narrow the list to screenshots that are more likely to have expired." },
        { title: "Album Protection", description: "Photos added to a user album or Favorites stay out of the selection and deletion flow when protection is enabled." },
        { title: "Free forever", description: "Screenshot cleanup is free forever." },
      ],
      faqTitle: "Screenshot Cleaner FAQ",
      finalTitle: "Clear the screenshots you no longer need.",
      finalDescription: "Filter by age, review in batches, and keep the screenshots that still matter.",
    },
  },
  "zh-hans": {
    "duplicate-photo-cleaner": {
      seoTitle: "iPhone 重复照片清理：一键合并｜LessPhoto",
      seoDescription: "在 iPhone 本机查找内容高度一致的重复照片，逐组合并或一键清理全部重复项，并通过相簿智能继承保留用户相簿和收藏状态。",
      eyebrow: "iPhone 重复照片清理",
      title: "清理 iPhone 重复照片，一键合并。",
      titleAccent: "重复照片",
      description: "LessPhoto 在 iPhone 本机查找内容高度一致的重复照片。你可以逐组合并，也可以一键清理全部重复项。保留照片会自动继承被删除照片所在的用户相簿和收藏状态。",
      variant: "duplicates",
      stepsTitle: "使用步骤",
      steps: [
        ["1", "查看重复照片分组", "进入重复照片功能，查看内容高度一致的照片分组。"],
        ["2", "选择合并方式", "逐组合并，或一键合并全部重复项。"],
        ["3", "确认清理", "LessPhoto 保留质量更好的照片，并完成相簿智能继承。"],
      ],
      detailsTitle: "功能亮点",
      details: [
        { title: "首创相簿智能继承", description: "被删除照片所在的用户相簿和收藏状态，会自动转移给质量更好的保留照片。" },
        { title: "永久免费", description: "重复照片清理功能永久免费。" },
      ],
      companion: {
        slug: "similar-photo-cleaner",
        title: "重复照片与相似照片有什么不同？",
        description: "重复照片是内容几乎一致的副本，通常可以直接合并。相似照片是同一场景下的不同拍摄，构图、表情、焦点或清晰度可能不同，需要对比后再选择。",
        linkLabel: "了解相似照片",
      },
      faqTitle: "重复照片清理 FAQ",
      finalTitle: "先清理重复照片。",
      finalDescription: "合并相同副本，释放空间，再处理需要仔细比较的相似照片。",
    },
    "similar-photo-cleaner": {
      seoTitle: "iPhone 相似照片清理：查找、对比与删除｜LessPhoto",
      seoDescription: "在 iPhone 本机查找连拍、重拍和构图接近的照片，标记通常更值得关注的最佳照片与特色视角，重点比较后再清理当前批次。",
      eyebrow: "iPhone 相似照片清理",
      title: "查找 iPhone 相似照片，只留更好的。",
      titleAccent: "iPhone 相似照片",
      description: "LessPhoto 在 iPhone 本机找出连拍、重拍或构图接近的照片。智能选择会默认保留一张最佳照片和部分特色视角。这些标签通常代表更值得关注的照片，建议重点比较后，再调整并清理其余冗余照片。",
      variant: "similar",
      stepsTitle: "使用步骤",
      steps: [
        ["1", "查看相似照片分组", "进入相似照片功能，查看连拍、重拍和构图接近的照片。"],
        ["2", "重点比较智能建议", "查看完整画面，重点比较带有“最佳照片”和“特色视角”标签的照片。它们通常更值得优先查看。"],
        ["3", "调整并确认清理", "修改保留项和待删除项，然后清理当前批次。"],
      ],
      detailsTitle: "功能亮点",
      details: [
        { title: "最佳照片与特色视角", description: "这些标签通常代表更值得关注的照片。重点比较完整画面后，再决定保留哪些照片。" },
        { title: "按原始画幅展示", description: "横图、竖图和方图保持原始比例，照片方向一眼可见。" },
        { title: "换一批或查看全部", description: "可以换一批、查看全部相似照片，也可以从任意时间点开始筛选。" },
        { title: "避免重复出现", description: "完成清理后会标记保留照片，避免相同分组下次再次出现。" },
      ],
      companion: {
        slug: "duplicate-photo-cleaner",
        title: "重复照片与相似照片有什么不同？",
        description: "重复照片是内容几乎一致的副本，通常可以直接合并。相似照片是同一场景下的不同拍摄，构图、表情、焦点或清晰度可能不同，需要对比后再选择。",
        linkLabel: "了解重复照片",
      },
      faqTitle: "相似照片清理 FAQ",
      finalTitle: "看完整照片，再决定删除。",
      finalDescription: "看清构图，留下合适的照片，每一次删除都由你决定。",
    },
    "swipe-photo-cleaner": {
      seoTitle: "iPhone 滑动删除照片：按月份或随机回顾｜LessPhoto",
      seoDescription: "按月份或随机回顾 iPhone 照片，上滑将不需要的照片加入回收站，集中检查后再确认一键删除。",
      eyebrow: "iPhone 滑动照片清理",
      title: "在 iPhone 上滑动删除照片。",
      titleAccent: "滑动删除",
      description: "按月份或随机回顾照片，轻轻上滑，将不需要的照片加入回收站。完成一批后，可以集中检查并一键删除。",
      variant: "swipe",
      stepsTitle: "使用步骤",
      steps: [
        ["1", "选择月份或随机回顾", "继续整理某个月份，或随机回顾一批照片。"],
        ["2", "上滑不需要的照片", "逐张回顾，将不需要的照片上滑至回收站。"],
        ["3", "检查回收站并确认", "查看待删除照片，准备好后再一键删除。"],
      ],
      detailsTitle: "功能亮点",
      details: [
        { title: "保留整理进度", description: "按月份整理时，首页会保留上次进度，方便继续。" },
        { title: "随机回顾", description: "随机遇见旧照片，让整理过程多一点发现感。" },
        { title: "随时分类到相簿", description: "回顾照片时，可以直接将照片加入相簿。" },
      ],
      faqTitle: "滑动照片清理 FAQ",
      finalTitle: "把拥挤的照片库，变成几个简单决定。",
      finalDescription: "今天滑一点，下次再继续，准备好时才删除。",
    },
    "photo-compressor": {
      seoTitle: "iPhone 照片压缩：HEIC 大图压缩与对比｜LessPhoto",
      seoDescription: "自动找出 iPhone 中占空间的大图，选择保持高清细节或更省空间，生成 HEIC 副本并与原图直接对比。",
      eyebrow: "iPhone HEIC 照片压缩",
      title: "在 iPhone 上压缩大照片。",
      titleAccent: "压缩大照片",
      description: "LessPhoto 自动找出 iPhone 中占用空间较大的照片，并将其压缩为 iOS 原生的 HEIC 格式。压缩完成后，可以直接对比原图与压缩图，再决定是否删除原图。",
      variant: "compression",
      stepsTitle: "使用步骤",
      steps: [
        ["1", "选择需要压缩的大图", "进入「工具箱－大照片压缩」，选择需要处理的照片。"],
        ["2", "选择压缩模式", "选择「保持高清细节」或「更省空间」。"],
        ["3", "生成并对比", "生成压缩副本，与原图对比后再决定保留哪个版本。"],
      ],
      detailsTitle: "功能亮点",
      details: [
        { title: "iOS 原生 HEIC", description: "使用 iOS 原生支持的高效格式，在画面细节与文件体积之间取得更好的平衡。" },
        { title: "原图与压缩图直接对比", description: "压缩后无需重新查找原图，可以直接比较两个版本。" },
      ],
      faqTitle: "照片压缩 FAQ",
      finalTitle: "保留照片，少占空间。",
      finalDescription: "找出大图，预估节省容量，在 iPhone 本机生成更小的 HEIC 副本。",
    },
    "screenshot-cleaner": {
      seoTitle: "iPhone 截图清理：按日期筛选并批量删除｜LessPhoto",
      seoDescription: "筛选 iPhone 中 3 天前、1 周前或 1 个月前的截图，批量选择不再需要的内容，再统一确认删除。",
      eyebrow: "iPhone 截图清理",
      title: "在 iPhone 上按日期清理旧截图。",
      titleAccent: "按日期清理旧截图",
      description: "LessPhoto 提供 3 天前、1 周前、1 个月前等日期范围，帮助你快速筛选较早的截图。批量选择不再需要的内容后，再统一确认删除。",
      variant: "screenshots",
      stepsTitle: "使用步骤",
      steps: [
        ["1", "进入截图清理", "集中查看截图，无需在整个照片库中翻找。"],
        ["2", "选择日期范围", "筛选 3 天前、1 周前、1 个月前或其他时间范围的截图。"],
        ["3", "批量选择并删除", "选择不再需要的截图，然后统一确认删除。"],
      ],
      detailsTitle: "功能亮点",
      details: [
        { title: "贴近日常的日期范围", description: "快速定位更可能已经失去用途的旧截图。" },
        { title: "相簿保护", description: "开启后，加入用户相簿或个人收藏的照片不会被选中或删除。" },
        { title: "永久免费", description: "截图清理功能永久免费。" },
      ],
      faqTitle: "截图清理 FAQ",
      finalTitle: "清掉已经不再需要的截图。",
      finalDescription: "按时间筛选，批量检查，留下仍然有用的截图。",
    },
  },
};
