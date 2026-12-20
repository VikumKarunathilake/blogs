import { readdir, readFile, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";
import hljs from "highlight.js/lib/common";
import MarkdownIt from "markdown-it";
import type { BlogPost, SiteContent } from "../src/content-types.ts";
import { siteConfig } from "../src/site-config.ts";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const markdown = new MarkdownIt({
  html: false,
  linkify: true,
  typographer: true,
  highlight(code, language) {
    if (!language || !hljs.getLanguage(language)) {
      return "";
    }
    return hljs.highlight(code, { language }).value;
  },
});

markdown.renderer.rules.table_open = () =>
  '<div class="table-scroll" role="region" aria-label="Scrollable table" tabindex="0"><table>';
markdown.renderer.rules.table_close = () => "</table></div>";

function requiredString(
  value: unknown,
  fieldName: string,
  fileName: string,
): string {
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`Missing ${fieldName} in ${fileName}`);
  }
  return value.trim();
}

function getCategories(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.filter(
      (category): category is string => typeof category === "string",
    );
  }
  return typeof value === "string" ? [value] : [];
}

function htmlToText(html: string): string {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function makeExcerpt(html: string): string {
  const firstParagraph = html.match(/<p>([\s\S]*?)<\/p>/)?.[1] ?? html;
  const text = htmlToText(firstParagraph);
  return text.length > 145 ? `${text.slice(0, 142).trimEnd()}...` : text;
}

function postUrl(fileName: string, date: Date, permalink?: unknown): string {
  if (typeof permalink === "string" && permalink.trim() !== "") {
    const path = permalink.startsWith("/") ? permalink : `/${permalink}`;
    return path.endsWith("/") ? path : `${path}/`;
  }

  const slug = fileName.replace(/^\d{4}-\d{2}-\d{2}-/, "").replace(/\.md$/, "");
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");
  return `/${year}/${month}/${day}/${slug}/`;
}

async function loadPost(fileName: string): Promise<BlogPost> {
  const source = await readFile(path.join(root, "_posts", fileName), "utf8");
  const parsed = matter(source);
  const title = requiredString(parsed.data.title, "title", fileName);
  const sourceDate = parsed.data.date;
  const date =
    sourceDate instanceof Date
      ? sourceDate
      : new Date(String(sourceDate ?? ""));

  if (Number.isNaN(date.getTime())) {
    throw new Error(`Invalid date in ${fileName}`);
  }

  const contentHtml = markdown.render(parsed.content);
  return {
    title,
    date: date.toISOString(),
    url: postUrl(fileName, date, parsed.data.permalink),
    categories: getCategories(parsed.data.categories),
    excerpt: makeExcerpt(contentHtml),
    contentHtml,
  };
}

async function loadMarkdown(fileName: string): Promise<{
  title: string;
  date: string;
  content: string;
}> {
  const parsed = matter(await readFile(path.join(root, fileName), "utf8"));
  const sourceDate = parsed.data.date;
  const date =
    sourceDate instanceof Date
      ? sourceDate
      : new Date(String(sourceDate ?? ""));

  if (fileName === "about.md" && Number.isNaN(date.getTime())) {
    throw new Error(`Invalid date in ${fileName}`);
  }

  return {
    title: typeof parsed.data.title === "string" ? parsed.data.title : "",
    date: Number.isNaN(date.getTime()) ? "" : date.toISOString(),
    content: parsed.content.trim(),
  };
}

async function main(): Promise<void> {
  const postFiles = (await readdir(path.join(root, "_posts")))
    .filter((fileName) => fileName.endsWith(".md"))
    .sort();
  const posts = await Promise.all(postFiles.map(loadPost));
  posts.sort((left, right) => right.date.localeCompare(left.date));

  const home = await loadMarkdown("index.md");
  const about = await loadMarkdown("about.md");
  const content: SiteContent = {
    ...siteConfig,
    year: new Date().getFullYear(),
    homeIntro: htmlToText(markdown.render(home.content)),
    aboutTitle: about.title || "About",
    aboutDate: about.date,
    aboutHtml: markdown.render(about.content),
    posts,
  };

  const generatedDirectory = path.join(root, "src", "generated");
  await mkdir(generatedDirectory, { recursive: true });
  await writeFile(
    path.join(generatedDirectory, "site-content.json"),
    `${JSON.stringify(content, null, 2)}\n`,
    "utf8",
  );
}

await main();
