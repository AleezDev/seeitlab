import { marked } from "marked";
import markdown from "./faq.md?raw";
import type { Locale, Product } from "./site";

interface FaqEntry {
  question: string;
  answer: string;
  pages: string[];
}

function readFaqs(source: string) {
  const catalog = new Map<string, FaqEntry[]>();
  let product = "";
  let locale = "";
  let pages: string[] = [];
  let question = "";

  for (const token of marked.lexer(source)) {
    if (token.type === "space") continue;

    if (token.type === "heading") {
      if (question) throw new Error(`FAQ answer is missing for "${question}".`);
      const text = token.text.trim();

      switch (token.depth) {
        case 1:
          product = text;
          locale = "";
          pages = [];
          break;
        case 2:
          if (!product) throw new Error(`FAQ locale "${text}" needs a product heading.`);
          locale = text;
          pages = [];
          break;
        case 3:
          if (!locale) throw new Error(`FAQ page "${text}" needs a locale heading.`);
          pages = text.split(",").map((page: string) => page.trim());
          break;
        case 4:
          if (pages.length === 0) throw new Error(`FAQ question "${text}" needs a page heading.`);
          question = text;
          break;
        default:
          throw new Error(`Invalid heading level in FAQ: "${text}".`);
      }
      continue;
    }

    if (token.type !== "paragraph" || !question) {
      throw new Error(`Expected a question heading followed by a plain-text FAQ answer near "${token.raw.trim()}".`);
    }

    const key = `${product}/${locale}`;
    const entries = catalog.get(key) ?? [];
    if (entries.some((entry) => entry.question === question)) {
      throw new Error(`Duplicate FAQ question for ${key}: "${question}". Share it by listing page slugs together.`);
    }
    entries.push({ question, answer: token.text.trim(), pages });
    catalog.set(key, entries);
    question = "";
  }

  if (question) throw new Error(`FAQ answer is missing for "${question}".`);
  return catalog;
}

const catalog = readFaqs(markdown);

export function productFaqs(product: Product, locale: Locale, feature?: string) {
  const entries = catalog.get(`${product}/${locale}`);
  if (!entries?.length) throw new Error(`No FAQs defined for ${product}/${locale}.`);
  if (!feature) return entries;

  const featureEntries = entries.filter((entry) => entry.pages.includes(feature));
  if (featureEntries.length < 2 || featureEntries.length > 5) {
    throw new Error(`FAQ for ${product}/${locale}/${feature} must contain 2–5 questions. Found ${featureEntries.length}.`);
  }
  return featureEntries;
}
