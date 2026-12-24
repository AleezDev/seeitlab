import type { FeatureLandingContent } from "./featurePages";
import type { Locale } from "./site";

export const pillFeatureSlugs = ["live-pill-counting", "photo-pill-counting", "counting-records"] as const;
export type PillFeatureSlug = typeof pillFeatureSlugs[number];

export const pillCoverImage = "assets/pillcounter/medical-cover.webp";
export const pillFeatureCovers = {
  "live-pill-counting": "assets/pillcounter/covers/live-pill-counting.webp",
  "photo-pill-counting": "assets/pillcounter/covers/photo-pill-counting.webp",
  "counting-records": "assets/pillcounter/covers/counting-records.webp",
} as const satisfies Record<PillFeatureSlug, string>;

const liveStandGuide = { src: "assets/pillcounter/live-stand-guide.jpg", width: 960, height: 720 };

export const pillFeatureScreens = {
  "live-pill-counting": [
    "assets/pillcounter/screenshots/live-1.webp",
    "assets/pillcounter/screenshots/live-2.webp",
  ],
  "photo-pill-counting": [
    "assets/pillcounter/screenshots/accumulation-1.webp",
    "assets/pillcounter/screenshots/accumulation-2.webp",
  ],
  "counting-records": [
    "assets/pillcounter/screenshots/records-list.webp",
    "assets/pillcounter/screenshots/record-detail.webp",
  ],
} as const satisfies Record<PillFeatureSlug, readonly [string, string]>;

export const pillDemoClips = {
  live: {
    src: "assets/pillcounter/demos/live.mp4",
    poster: pillFeatureScreens["live-pill-counting"][0],
  },
  accumulation: {
    src: "assets/pillcounter/demos/accumulation.mp4",
    poster: pillFeatureScreens["photo-pill-counting"][0],
  },
} as const;
export type PillDemoClip = keyof typeof pillDemoClips;

export const pillHome = {
  en: {
    seoTitle: "Pill Counter for iPhone and iPad | SeeIt Lab",
    seoDescription: "Count pills live or from photos, add up multiple trays in either mode, and review saved photos and counts on your device.",
    heroTitle: "Count Pills With Your Camera.",
    heroTitleAccent: "With Your Camera",
    heroDescription: "Count pills live or from photos, add up multiple trays, and review saved counts on your iPhone or iPad.",
    privacyTitle: "Counting Stays on Your Device.",
    privacyTitleAccent: "on Your Device",
    privacyDescription: "Pill counting runs on your device. Camera images and counting photos are processed locally.",
    finalTitle: "Pill Counter for iPhone and iPad",
    finalDescription: "Live and photo counting, multi-tray totals, and saved count records.",
    relatedTitle: "More Pill Counter features",
  },
  "zh-hans": {
    seoTitle: "药片计数器：iPhone 与 iPad 自动数药 | SeeIt Lab",
    seoDescription: "用相机清点药片和胶囊。实时计数和拍照计数都支持多盘累加，还可以在设备上回看照片和数量。",
    heroTitle: "用相机清点药片和胶囊",
    heroTitleAccent: "清点药片和胶囊",
    heroDescription: "用 iPhone 或 iPad 实时或拍照计数，多盘可累加，结果随时可回看。",
    privacyTitle: "在设备上完成计数",
    privacyTitleAccent: "在设备上",
    privacyDescription: "识别和计数在设备本地完成，相机画面和计数照片无需上传。",
    finalTitle: "适用于 iPhone 和 iPad 的药片计数器",
    finalDescription: "实时和拍照计数都能多盘累加，也能随时回看记录。",
    relatedTitle: "药片计数器的更多功能",
  },
};

export const pillFeaturePages: Record<Locale, Record<PillFeatureSlug, FeatureLandingContent>> = {
  en: {
    "live-pill-counting": {
      seoTitle: "Live Pill Counting With Your Camera | Pill Counter",
      seoDescription: "Count tablets and capsules in real time on iPhone or iPad, with a spoken count when the result stabilizes.",
      eyebrow: "Live counting",
      title: "Live Pill Counter With Spoken Counts",
      titleAccent: "With Spoken Counts",
      description: "Hold the camera over a tray or mount your device on a stand. The frame turns green once the count stabilizes. With voice announcements on, the app reads the count aloud.",
      variant: "pill-live",
      stepsTitle: "How live counting works",
      steps: [
        ["01", "Set up the camera", "Hold your device over the tray or place it on a stand."],
        ["02", "Spread out the pills", "Keep the tablets or capsules visible and minimize overlap."],
        ["03", "Review the count", "Wait for the green frame and confirm the result."],
      ],
      detailsTitle: "Set up the way you work",
      detailsImage: { ...liveStandGuide, alt: "An iPhone mounted on a stand and aimed at a tray of pills during live counting" },
      details: [
        { title: "Handheld or on a stand", description: "Scan by hand or leave the device pointed at your counting surface." },
        { title: "Spoken counts", description: "Hear the count when the result stabilizes." },
      ],
      faqTitle: "Live counting FAQ",
      finalTitle: "Try live counting",
      finalDescription: "Available for iPhone and iPad.",
    },
    "photo-pill-counting": {
      seoTitle: "Count Pills From Photos and Add Up Trays | Pill Counter",
      seoDescription: "Count pills from photos and add up multiple trays. Cumulative counting works in both live and photo modes.",
      eyebrow: "Photo counting and multi-tray totals",
      title: "Count From Photos and Add Up Trays.",
      titleAccent: "Add Up Trays",
      description: "Take a photo and check the marks. With cumulative counting, you can add up multiple trays in either live or photo mode.",
      variant: "pill-photo",
      stepsTitle: "How photo counting works",
      steps: [
        ["01", "Take a photo", "Keep the entire tray in view and spread out the pills."],
        ["02", "Check the marks", "Review the detected pills and confirm the result."],
        ["03", "Add the next tray", "Use cumulative counting to add each tray, then check the combined total on the result screen."],
      ],
      detailsTitle: "Add up multiple trays",
      details: [
        { title: "Review each photo", description: "Check the detected pills against the photo before adding that tray." },
        { title: "Totals in both modes", description: "Add tray counts in live mode or photo mode and review the combined total." },
      ],
      faqTitle: "Photo counting FAQ",
      finalTitle: "Try photo counting",
      finalDescription: "Available for iPhone and iPad.",
    },
    "counting-records": {
      seoTitle: "Review Saved Pill Counting Records | Pill Counter",
      seoDescription: "Browse pill counting records by date, reopen saved photos and counts to verify the results, and delete records you no longer need.",
      eyebrow: "Counting records",
      title: "Review Your Counting Records.",
      titleAccent: "Counting Records",
      description: "Keep photos and their counts together on your device. Open a record to verify the result or delete it when you no longer need it.",
      variant: "pill-records",
      stepsTitle: "How to review a record",
      steps: [
        ["01", "Count from a photo", "Once the count is ready, the app saves the photo and its count on your device."],
        ["02", "Find the record", "Open Records and browse past counts by date."],
        ["03", "Verify the count", "Open the saved photo and compare it with the recorded total."],
      ],
      detailsTitle: "Keep the details you need",
      details: [
        { title: "Photo and count together", description: "Reopen the saved image to see what was counted." },
        { title: "Manage your records", description: "Delete a record from your history whenever you no longer need it." },
      ],
      faqTitle: "Counting records FAQ",
      finalTitle: "Review saved counts",
      finalDescription: "Available for iPhone and iPad.",
    },
  },
  "zh-hans": {
    "live-pill-counting": {
      seoTitle: "用相机实时清点药片和胶囊 | 药片计数器",
      seoDescription: "用 iPhone 或 iPad 实时数药片和胶囊，结果稳定后自动语音播报。",
      eyebrow: "实时计数",
      title: "实时清点药片，稳定后自动报数",
      titleAccent: "稳定后自动报数",
      description: "手持设备对准药盘，也可以用支架固定设备。计数稳定后，取景框会变绿。开启语音播报后，应用会读出数量。",
      variant: "pill-live",
      stepsTitle: "如何使用实时计数",
      steps: [
        ["01", "对准台面", "手持设备对准药盘，或用支架固定设备。"],
        ["02", "分散摆放", "让药片或胶囊完整出现在画面里，尽量减少重叠。"],
        ["03", "确认结果", "等计数框变绿后，确认最终数量。"],
      ],
      detailsTitle: "按自己的方式清点",
      detailsImage: { ...liveStandGuide, alt: "固定在支架上的 iPhone 对准药盘，屏幕显示实时计数结果" },
      details: [
        { title: "手持或支架", description: "可以拿起设备随手扫描，也可以固定设备后在台面上清点。" },
        { title: "语音播报", description: "结果稳定后，应用会读出数量。" },
      ],
      faqTitle: "实时计数常见问题",
      finalTitle: "试试实时计数",
      finalDescription: "适用于 iPhone 和 iPad。",
    },
    "photo-pill-counting": {
      seoTitle: "拍照数药与多盘累加 | 药片计数器",
      seoDescription: "拍照清点药片，逐盘核对并累加总数。实时计数和拍照计数都支持多盘累加。",
      eyebrow: "拍照计数与多盘累加",
      title: "拍照计数，多盘累加",
      titleAccent: "多盘累加",
      description: "拍照后查看识别标记。实时计数和拍照计数都能逐盘累加，在结果页查看总数。",
      variant: "pill-photo",
      stepsTitle: "如何使用拍照计数",
      steps: [
        ["01", "拍摄药盘", "让整盘出现在画面里，尽量把药片分散。"],
        ["02", "核对标记", "查看识别标记并确认数量。"],
        ["03", "加入下一盘", "用累加计数逐盘加入数量，在结果页查看合计。"],
      ],
      detailsTitle: "多盘合计，一次核对",
      details: [
        { title: "逐盘核对照片", description: "先对照照片确认识别标记，再把这盘数量计入总数。" },
        { title: "两种模式都能累加", description: "实时计数和拍照计数都可以逐盘加入数量，再查看总数。" },
      ],
      faqTitle: "拍照计数常见问题",
      finalTitle: "试试拍照计数",
      finalDescription: "适用于 iPhone 和 iPad。",
    },
    "counting-records": {
      seoTitle: "回看药片计数记录与照片 | 药片计数器",
      seoDescription: "按日期浏览药片计数记录，回看保存的照片和数量，重新核对结果或删除不再需要的记录。",
      eyebrow: "计数记录",
      title: "随时回看计数记录",
      titleAccent: "计数记录",
      description: "在设备上保存照片和计数结果。需要时打开记录核对，之后也可以删除。",
      variant: "pill-records",
      stepsTitle: "如何回看计数记录",
      steps: [
        ["01", "完成拍照计数", "计数完成后，应用会把照片和数量保存在设备上。"],
        ["02", "按日期查找", "打开记录页，按日期浏览之前的计数。"],
        ["03", "回看并核对", "打开保存的照片，对照记录中的数量。"],
      ],
      detailsTitle: "保留需要的计数结果",
      details: [
        { title: "照片和数量一起保存", description: "再次打开原先保存的照片，查看当时清点了哪些药片。" },
        { title: "管理记录", description: "不再需要的记录可以从历史列表中删除。" },
      ],
      faqTitle: "计数记录常见问题",
      finalTitle: "随时回看保存的计数",
      finalDescription: "适用于 iPhone 和 iPad。",
    },
  },
};
