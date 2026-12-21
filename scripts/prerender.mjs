import { readFile, writeFile, mkdir } from "node:fs/promises";
import { createElement } from "react";
import { dirname } from "node:path";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const origin = "https://runatlas.tech";
const template = await readFile("dist/index.html", "utf8");
const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: "custom" });

const pages = [
  {
    path: "/",
    output: "dist/index.html",
    component: "/src/pages/Index.tsx",
    title: "GitHub Actions Container Hosting on AWS ARM64 | runatlas",
    description: "Deploy Docker containers from GitHub Actions and GHCR to AWS Graviton in Mumbai. Start free with health checks, custom domains, and automatic HTTPS.",
    schema: { "@type": "WebSite", name: "runatlas", url: origin },
  },
  {
    path: "/docs/",
    output: "dist/docs/index.html",
    component: "/src/pages/HostedGuide.tsx",
    title: "Deploy Docker Images from GitHub Actions and GHCR | runatlas Docs",
    description: "Learn to build an ARM64 Docker image with GitHub Actions, publish it to GHCR, and deploy on AWS in Mumbai with a custom domain and automatic HTTPS.",
    schema: { "@type": "TechArticle", headline: "Deploy Docker images from GitHub Actions and GHCR", author: { "@type": "Organization", name: "runatlas", url: origin } },
  },
];

const escape = (value) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

try {
  for (const page of pages) {
    const { default: Page } = await server.ssrLoadModule(page.component);
    const url = origin + page.path;
    const tags = [
      `<title>${escape(page.title)}</title>`,
      `<meta name="description" content="${escape(page.description)}">`,
      `<link rel="canonical" href="${url}">`,
      '<meta property="og:site_name" content="runatlas">',
      '<meta property="og:type" content="website">',
      `<meta property="og:url" content="${url}">`,
      `<meta property="og:title" content="${escape(page.title)}">`,
      `<meta property="og:description" content="${escape(page.description)}">`,
      `<meta property="og:image" content="${origin}/runatlas-social.png">`,
      '<meta property="og:image:alt" content="runatlas wordmark on black">',
      '<meta name="twitter:card" content="summary_large_image">',
      `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", url, ...page.schema })}</script>`,
    ].map((tag) => tag.replace(/^<(\w+)/, "<$1 data-public-seo")).join("\n    ");
    const markup = renderToString(createElement(Page));
    const html = template
      .replace(/<meta name="description"[^>]*>\s*/, "")
      .replace(/<title>[^<]+<\/title>/, () => tags)
      .replace('<div id="root"></div>', () => `<div id="root">${markup}</div>`);
    await mkdir(dirname(page.output), { recursive: true });
    await writeFile(page.output, html);
  }
} finally {
  await server.close();
}
