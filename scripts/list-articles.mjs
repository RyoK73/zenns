import Table from "cli-table3";
import wrapAnsi from "wrap-ansi";
import { readSortedArticleRows } from "./articles.mjs";

const DEFAULT_TERMINAL_WIDTH = 120;
const MINIMUM_WRAPPING_COLUMNS_TOTAL_WIDTH = 30;
const TITLE_SHARE_OF_WRAPPING_COLUMNS = 0.6;
const CELL_HORIZONTAL_PADDING_TOTAL = 2;

const NON_WRAPPING_COLUMN_WIDTHS_WITH_PADDING = {
  slug: 16,
  type: 8,
  published: 11,
  publishedAt: 18,
};
const TABLE_COLUMN_COUNT = 6;
const VERTICAL_BORDER_COUNT = TABLE_COLUMN_COUNT + 1;

function detectTerminalWidthEvenWhenPiped() {
  return (
    process.stderr.columns ?? process.stdout.columns ?? DEFAULT_TERMINAL_WIDTH
  );
}

function wrapTextByDisplayWidth(text, columnWidthWithPadding) {
  return wrapAnsi(
    text,
    columnWidthWithPadding - CELL_HORIZONTAL_PADDING_TOTAL,
    {
      hard: true,
      trim: false,
    },
  );
}

const rows = await readSortedArticleRows();

const NON_WRAPPING_COLUMNS_TOTAL_WIDTH = Object.values(
  NON_WRAPPING_COLUMN_WIDTHS_WITH_PADDING,
).reduce((sum, width) => sum + width);

const wrappingColumnsTotalWidth = Math.max(
  detectTerminalWidthEvenWhenPiped() -
    NON_WRAPPING_COLUMNS_TOTAL_WIDTH -
    VERTICAL_BORDER_COUNT,
  MINIMUM_WRAPPING_COLUMNS_TOTAL_WIDTH,
);

const titleWidth = Math.floor(
  wrappingColumnsTotalWidth * TITLE_SHARE_OF_WRAPPING_COLUMNS,
);

const topicsWidth = wrappingColumnsTotalWidth - titleWidth;

const table = new Table({
  head: ["slug", "title", "type", "topics", "published", "published_at"],
  colWidths: [
    NON_WRAPPING_COLUMN_WIDTHS_WITH_PADDING.slug,
    titleWidth,
    NON_WRAPPING_COLUMN_WIDTHS_WITH_PADDING.type,
    topicsWidth,
    NON_WRAPPING_COLUMN_WIDTHS_WITH_PADDING.published,
    NON_WRAPPING_COLUMN_WIDTHS_WITH_PADDING.publishedAt,
  ],
  style: { head: [], border: [] },
});

for (const row of rows) {
  table.push([
    row.slug,
    wrapTextByDisplayWidth(row.title, titleWidth),
    row.type,
    wrapTextByDisplayWidth(row.topics, topicsWidth),
    String(row.published),
    row.publishedAt,
  ]);
}
console.log(table.toString());
