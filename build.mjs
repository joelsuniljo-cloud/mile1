import React from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";
import fs from "node:fs";
import { pages } from "./src/data.js";
const base = "https://mile1.co.in";
const site = await createServer({
  server: { middlewareMode: true, hmr: false },
  appType: "custom",
  optimizeDeps: { noDiscovery: true },
});
const { default: App } = await site.ssrLoadModule("/src/App.jsx");
const html = fs.readFileSync("dist/index.html", "utf8");
const esc = (v) => v.replaceAll("&", "&amp;").replaceAll('"', "&quot;");
const urls = [];
for (const [path, [name, description]] of Object.entries({
  ...pages,
  "/404": ["Page unavailable | Mile 1", "Explore Mile 1."],
})) {
  const url = base + path,
    title = esc(name),
    desc = esc(description);
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": base + "/#studio",
        name: "Mile 1",
        url: base + "/",
        email: "hello@mile1.co.in",
        logo: base + "/media/stack.webp",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bengaluru",
          addressCountry: "IN",
        },
      },
      {
        "@type":
          path === "/contact"
            ? "ContactPage"
            : path === "/studio"
              ? "AboutPage"
              : path === "/work"
                ? "CollectionPage"
                : "WebPage",
        name,
        description,
        url,
        publisher: { "@id": base + "/#studio" },
      },
    ],
  };
  const tags = `<title>${title}</title><meta name="description" content="${desc}">
 <meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${url}"><meta property="og:image" content="${base}/media/share.jpg"><meta name="twitter:card" content="summary_large_image">
 ${path === "/404" ? '<meta name="robots" content="noindex">' : '<link rel="canonical" href="' + url + '">'}
 <script type="application/ld+json">${JSON.stringify(data)}</script>`;
  const out =
    path === "/404"
      ? "dist/404.html"
      : "dist" + (path === "/" ? "" : path) + "/index.html";
  fs.mkdirSync(out.slice(0, out.lastIndexOf("/")), { recursive: true });
  fs.writeFileSync(
    out,
    html
      .replace("<!--meta-->", () => tags)
      .replace("<!--app-->", () =>
        renderToString(React.createElement(App, { path })),
      ),
  );
  if (path != "/404") urls.push("<url><loc>" + url + "</loc></url>");
}
fs.writeFileSync(
  "dist/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    urls.join("\n") +
    "</urlset>",
);
await site.close();
