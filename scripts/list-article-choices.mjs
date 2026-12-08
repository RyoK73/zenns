import { readSortedArticleRows } from "./articles.mjs";

const rows = await readSortedArticleRows();

for (const row of rows) {
  console.log(`${row.slug}\t${row.title}`);
}
