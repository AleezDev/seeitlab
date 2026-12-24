import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { marked } from "marked";
import { type LegalPage, type Locale, type Product } from "../data/site";

export async function renderLegalDocument(locale: Locale, page: LegalPage, product: Product = "pillcounter") {
  const sourcePath = resolve(process.cwd(), `docs/${product}/${page}-${locale}.md`);
  const source = await readFile(sourcePath, "utf8");
  return await marked.parse(source);
}
