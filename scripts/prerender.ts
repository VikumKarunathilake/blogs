import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { createElement, type ComponentType } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";
import { fileURLToPath } from "node:url";
import type { BlogPost, SiteContent } from "../src/content-types.ts";
import { siteConfig } from "../src/site-config.ts";
import type { AppProps } from "../src/App.tsx";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const outputDirectory = path.join(root, "dist");
const contentFile = path.join(root, "src", "generated", "site-content.json");
const content = JSON.parse(await readFile(contentFile, "utf8")) as SiteContent;
const vite = await createServer({
  configFile: path.join(root, "vite.config.ts"),
  server: { middlewareMode: true },
  appType: "custom",
});

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function pageTitle(pathname: string, post?: BlogPost): string {
  if (post) {
    return `${post.title} | ${content.title}`;
  }
  if (pathname === "/about/") {
    return `${content.aboutTitle} | ${content.title}`;
  }
  if (pathname === "/404.html") {
    return `Page not found | ${content.title}`;
  }
  return content.title;
}

function pageDescription(pathname: string, post?: BlogPost): string {
  if (post) {
    return post.excerpt || content.description;
  }
  return pathname === "/about/"
    ? `${content.aboutTitle} — ${content.author}`
    : content.description;
}

function pageHtml(
  template: string,
  appMarkup: string,
  pathname: string,
  post?: BlogPost,
): string {
  const basePath = process.env.VITE_BASE_PATH ?? "/blogs/";
  const normalizedBase = `/${basePath.replace(/^\/+|\/+$/g, "")}/`;
  const canonicalPath = `${normalizedBase.replace(/\/$/, "")}${pathname}`;
  const canonicalUrl = `${siteConfig.origin}${canonicalPath}`;
  const title = escapeHtml(pageTitle(pathname, post));
  const description = escapeHtml(pageDescription(pathname, post));
  const canonical = `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`;

  return template
    .replace('<div id="root"></div>', `<div id="root">${appMarkup}</div>`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${description}" />`,
    )
    .replace("</head>", `${canonical}\n  </head>`);
}

function outputFile(pathname: string): string {
  if (pathname === "/") {
    return path.join(outputDirectory, "index.html");
  }
  const relativePath = pathname.replace(/^\/+|\/+$/g, "");
  if (relativePath.endsWith(".html")) {
    return path.join(outputDirectory, relativePath);
  }
  return path.join(outputDirectory, relativePath, "index.html");
}

function xmlEscape(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

async function writeFeed(): Promise<void> {
  const basePath = process.env.VITE_BASE_PATH ?? "/blogs/";
  const baseUrl = `${siteConfig.origin}${basePath.replace(/\/?$/, "/")}`;
  const items = content.posts.map((post) => {
    const url = `${siteConfig.origin}${basePath.replace(/\/?$/, "/")}${post.url.replace(/^\//, "")}`;
    return `    <item>
      <title>${xmlEscape(post.title)}</title>
      <link>${xmlEscape(url)}</link>
      <guid isPermaLink="true">${xmlEscape(url)}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <description>${xmlEscape(post.excerpt)}</description>
    </item>`;
  });
  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${xmlEscape(content.title)}</title>
    <link>${xmlEscape(baseUrl)}</link>
    <description>${xmlEscape(content.description)}</description>
${items.join("\n")}
  </channel>
</rss>
`;
  await writeFile(path.join(outputDirectory, "feed.xml"), feed, "utf8");
}

async function writeSitemap(): Promise<void> {
  const basePath = process.env.VITE_BASE_PATH ?? "/blogs/";
  const baseUrl = `${siteConfig.origin}${basePath.replace(/\/?$/, "/")}`;
  const paths = ["/", "/about/", ...content.posts.map((post) => post.url)];
  const locations = paths
    .map(
      (pathname) =>
        `  <url><loc>${xmlEscape(`${baseUrl}${pathname.replace(/^\//, "")}`)}</loc></url>`,
    )
    .join("\n");
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${locations}
</urlset>
`;
  await writeFile(path.join(outputDirectory, "sitemap.xml"), sitemap, "utf8");
}

try {
  const template = await readFile(
    path.join(outputDirectory, "index.html"),
    "utf8",
  );
  const appModule = await vite.ssrLoadModule("/src/App.tsx");
  const App = appModule.App as ComponentType<AppProps>;
  const routes: Array<{ pathname: string; post?: BlogPost }> = [
    { pathname: "/" },
    { pathname: "/about/" },
    ...content.posts.map((post) => ({ pathname: post.url, post })),
    { pathname: "/404.html" },
  ];

  for (const route of routes) {
    const markup = renderToString(
      createElement(App, { initialPath: route.pathname }),
    );
    const filePath = outputFile(route.pathname);
    await mkdir(path.dirname(filePath), { recursive: true });
    await writeFile(
      filePath,
      pageHtml(template, markup, route.pathname, route.post),
      "utf8",
    );
  }

  await writeFeed();
  await writeSitemap();
} finally {
  await vite.close();
}
