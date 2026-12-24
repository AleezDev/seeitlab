import { getCollection, type CollectionEntry } from "astro:content";
import type { Locale, Product } from "./site";

export type BlogArticle = CollectionEntry<"blog">;

export async function getBlogArticles(locale: Locale, product: Product) {
  const articles = await getCollection(
    "blog",
    ({ data }) => !data.draft && data.locale === locale && data.product === product,
  );

  return articles.sort((left, right) =>
    right.data.publishedAt.localeCompare(left.data.publishedAt)
    || left.data.order - right.data.order
    || left.data.title.localeCompare(right.data.title),
  );
}

export async function getBlogNavigation(locale: Locale, product: Product) {
  const articles = await getBlogArticles(locale, product);
  return articles.map((article) => ({
    path: `blog/${article.data.slug}`,
    label: article.data.title,
    publishedAt: article.data.publishedAt,
  }));
}
