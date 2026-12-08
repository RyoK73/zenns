import { readFile } from "node:fs/promises";

const HEADING_NAMES_TO_PRINT = ["書影の版権", "動画の引用", "Makefile"];
const HEADING_PREFIX_LENGTH = "## ".length;

function extractHeadingName(section) {
  return section.slice(HEADING_PREFIX_LENGTH, section.indexOf("\n"));
}

const readme = await readFile("README.md", "utf8");
const sectionsEachStartingWithHeading = readme.split(/^(?=## )/m);

const sectionsToPrint = sectionsEachStartingWithHeading.filter((section) =>
  HEADING_NAMES_TO_PRINT.includes(extractHeadingName(section)),
);

console.log(sectionsToPrint.join("\n"));
