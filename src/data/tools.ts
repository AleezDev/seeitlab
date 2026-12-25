import { withBase, type Locale } from "./site";

export const imageConverterName = {
  en: "Pico Image Converter",
  "zh-hans": "Pico 图片格式转换",
} satisfies Record<Locale, string>;
export const imageConverterIcon = withBase("assets/tools/image-converter/icon-square.svg");
export const imageConverterFavicon = withBase("assets/tools/image-converter/icon.svg");

export const imageConverterCopy: Record<Locale, {
  seoTitle: string;
  seoDescription: string;
  description: string;
  dropTitle: string;
  dropHint: string;
  manualUpload: string;
  continueAdding: string;
  formatSupportShort: string;
  outputFormat: string;
  quality: string;
  qualityReset: string;
  scale: string;
  scaleReset: string;
  scaleMinLabel: string;
  dimensionsLabel: string;
  reconvert: string;
  qualityLossless: string;
  convert: string;
  clearList: string;
  taskList: string;
  download: string;
  downloadAll: string;
  completed: string;
  failed: string;
  inputFormats: string;
  inputFormatsDescription: string;
  privacyTitle: string;
  privacyDescription: string;
  messages: {
    filesAdded: string;
    unsupportedFile: string;
    noFiles: string;
    processing: string;
    processingShort: string;
    waiting: string;
    converted: string;
    failed: string;
    maxFilesReached: string;
    summary: string;
    packaging: string;
    downloaded: string;
    packaged: string;
    packageFailed: string;
    outputUnavailable: string;
  };
}> = {
  en: {
    seoTitle: "Image Converter & Compressor | HEIC, WebP, JPG & PNG | SeeIt Lab",
    seoDescription: "Convert and compress images in batches. Resize HEIC, WebP, JPG, PNG, AVIF and BMP files locally in your browser.",
    description: "Convert, resize, and compress images in your browser.",
    dropTitle: "Drop images here",
    dropHint: "HEIC, HEIF, WebP, JPG, PNG, AVIF and BMP",
    manualUpload: "Choose files",
    continueAdding: "Drop images here",
    formatSupportShort: "HEIC, HEIF, WebP, JPG, PNG, AVIF and BMP",
    outputFormat: "Output format",
    quality: "Quality",
    qualityReset: "Reset",
    scale: "Scale",
    scaleReset: "Reset",
    scaleMinLabel: "(min)",
    dimensionsLabel: "Output size",
    reconvert: "Reconvert",
    qualityLossless: "Lossless",
    convert: "Convert images",
    clearList: "Clear list",
    taskList: "Tasks",
    download: "Download",
    downloadAll: "Download all",
    completed: "Ready to download",
    failed: "Could not convert",
    inputFormats: "Supported formats",
    inputFormatsDescription: "Open HEIC, HEIF, WebP, JPG, PNG, AVIF and BMP. HEIC output depends on browser support.",
    privacyTitle: "Private by design",
    privacyDescription: "Your images are processed locally in this browser without uploading them.",
    messages: {
      filesAdded: "{count} files ready",
      unsupportedFile: "{name} is not supported. GIF and other formats were skipped.",
      noFiles: "Choose at least one supported image.",
      processing: "Converting {current} of {total}…",
      processingShort: "Processing…",
      waiting: "Waiting",
      converted: "{count} files converted.",
      failed: "{name} could not be converted.",
      maxFilesReached: "You can process up to {count} images per batch. No images from this selection were added.",
      summary: "{completed}/{total} completed · {saved}",
      packaging: "Packaging files…",
      downloaded: "Downloaded {count} file.",
      packaged: "{count} files packaged.",
      packageFailed: "Could not create the ZIP file.",
      outputUnavailable: "{name} output is not available in this browser.",
    },
  },
  "zh-hans": {
    seoTitle: "图片转换与压缩 | HEIC、WebP、JPG、PNG | SeeIt Lab",
    seoDescription: "在浏览器本地批量转换、压缩和缩放 HEIC、WebP、JPG、PNG、AVIF 和 BMP 图片。",
    description: "在浏览器里批量转换、缩放和压缩图片。",
    dropTitle: "把图片拖到这里",
    dropHint: "支持 HEIC、HEIF、WebP、JPG、PNG、AVIF 和 BMP",
    manualUpload: "手动上传",
    continueAdding: "把图片拖到这里",
    formatSupportShort: "HEIC、HEIF、WebP、JPG、PNG、AVIF 和 BMP",
    outputFormat: "输出格式",
    quality: "图片质量",
    qualityReset: "重置",
    scale: "缩放比例",
    scaleReset: "重置",
    scaleMinLabel: "（最小）",
    dimensionsLabel: "输出尺寸",
    reconvert: "重新转换",
    qualityLossless: "无损",
    convert: "开始转换",
    clearList: "清空列表",
    taskList: "任务列表",
    download: "下载",
    downloadAll: "全部下载",
    completed: "可以下载",
    failed: "转换失败",
    inputFormats: "支持的格式",
    inputFormatsDescription: "支持 HEIC、HEIF、WebP、JPG、PNG、AVIF 和 BMP。能否输出 HEIC 取决于浏览器。",
    privacyTitle: "图片只在本地处理",
    privacyDescription: "图片在当前浏览器内处理，无需上传。",
    messages: {
      filesAdded: "已准备 {count} 张图片",
      unsupportedFile: "不支持 {name}，GIF 和其他格式已跳过。",
      noFiles: "请至少选择一张支持的图片。",
      processing: "正在转换第 {current} / {total} 张……",
      processingShort: "处理中……",
      waiting: "等待中",
      converted: "已转换 {count} 张图片。",
      failed: "{name} 转换失败。",
      maxFilesReached: "每批最多处理 {count} 张图片。本次选择的图片均未添加。",
      summary: "{completed}/{total} 已完成 · {saved}",
      packaging: "正在打包文件……",
      downloaded: "已下载 {count} 张图片。",
      packaged: "已将 {count} 张图片打包。",
      packageFailed: "无法创建压缩包。",
      outputUnavailable: "当前浏览器无法输出{name}。",
    },
  },
};
export const imageInputExtensions = ["heic", "heif", "webp", "jpg", "jpeg", "png", "avif", "bmp"];
export const imageOutputFormats = [
  { value: "webp", label: "WebP" },
  { value: "jpeg", label: "JPG" },
  { value: "png", label: "PNG" },
  { value: "avif", label: "AVIF" },
  { value: "bmp", label: "BMP" },
  { value: "heic", label: "HEIC" },
];
