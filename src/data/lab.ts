import { localePath, productIcon, productName, withBase, type Locale, type Product } from "./site";
import { imageConverterIcon, imageConverterName } from "./tools";

export const labWordmark = {
  onDark: withBase("assets/shared/seeit-wordmark-on-dark.svg"),
  onLight: withBase("assets/shared/seeit-wordmark-on-light.svg"),
};

const apps = [
  {
    product: "lessphoto",
    description: {
      en: "Find duplicate and similar photos.",
      "zh-hans": "整理 iPhone 上的重复与相似照片。",
    },
  },
  {
    product: "pillcounter",
    description: {
      en: "Count tablets and capsules with your camera.",
      "zh-hans": "用相机清点药片和胶囊。",
    },
  },
] satisfies Array<{ product: Product; description: Record<Locale, string> }>;

export function labApps(locale: Locale) {
  return apps.map(({ product, description }) => ({
    name: productName(product, locale),
    href: localePath(locale, "", product),
    icon: productIcon(product, "square"),
    description: description[locale],
  }));
}

export function labTools(locale: Locale) {
  return [
    {
      name: imageConverterName[locale],
      href: localePath(locale, "image-converter", "tools"),
      icon: imageConverterIcon,
      description: locale === "en"
        ? "Convert, resize, and compress in your browser."
        : "在浏览器里转换、缩放和压缩图片。",
    },
  ];
}

export function labProducts(locale: Locale) {
  return [...labApps(locale), ...labTools(locale)];
}
