import { readdir, readFile } from "node:fs/promises";
import { basename } from "node:path";
import matter from "gray-matter";

const ARTICLES_DIR = "articles";

async function readArticleTableRow(fileName) {
  const text = await readFile(`${ARTICLES_DIR}/${fileName}`, "utf8");
  const { data } = matter(text);
  return {
    slug: basename(fileName, ".md"),
    title: data.title || "-",
    type: data.type ?? "-",
    topics: (data.topics ?? []).join(", ") || "-",
    published: data.published ?? "-",
    publishedAt: data.published_at ?? "-",
  };
}

function compareDescending(left, right) {
  return Number(left < right) - Number(left > right);
}

function compareRowsForDisplay(leftRow, rightRow) {
  return (
    compareDescending(leftRow.published === true, rightRow.published === true) ||
    compareDescending(leftRow.type === "tech", rightRow.type === "tech") ||
    compareDescending(leftRow.publishedAt, rightRow.publishedAt)
  );
}

// readSortedArticleRows reads every article in ARTICLES_DIR and returns its rows in display order.
// make list and make edit use it to show articles in the same order.
export async function readSortedArticleRows() {
  const fileNames = (await readdir(ARTICLES_DIR)).filter((name) =>
    name.endsWith(".md"),
  );
  const rows = await Promise.all(fileNames.map(readArticleTableRow));
  return rows.sort(compareRowsForDisplay);
}
