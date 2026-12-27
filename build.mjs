import {offerings} from "./src/editorial.js";
import React from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";
import fs from "node:fs";
import { pages, projects, contentDesk } from "./src/data.js";
// The repository stores this film in upload-sized pieces. Reassemble the
// original web-optimized MP4 byte-for-byte before generating video metadata.
const filmParts = ["00", "01", "02"].map(part =>
  fs.readFileSync("media-source/plan-for-2027.mp4.part-" + part)
);
fs.mkdirSync("dist/cases", { recursive: true });
fs.writeFileSync("dist/cases/plan-for-2027.mp4", Buffer.concat(filmParts));

const base = "https://mile1.co.in";
const site = await createServer({
  server: { middlewareMode: true, hmr: false },
  appType: "custom",
  optimizeDeps: { noDiscovery: true },
});
const { default: App } = await site.ssrLoadModule("/src/App.jsx");
const html = fs.readFileSync("dist/index.html", "utf8");
const esc = (v) => v.replaceAll("&", "&amp;").replaceAll('"', "&quot;");
const urls = [], videos = [];
const xml = v => String(v).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
const services = [["AI Video Production","AI ads, product films, avatar videos and explainers","/"],["AI Workflow Automation","AI agents and workflow integrations","/automation"],["AI Development","Custom applications, knowledge assistants and API integrations","/#services"]];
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
  const offer = offerings.find(o => path === "/"+o[0]);
  if (offer) data["@graph"].push({"@type":"Service",name:offer[1],serviceType:offer[1],description,url,provider:{"@id":base+"/#studio"}});
  if (path !== "/" && path !== "/404") {
    const crumbs = [["Home","/"]];
    if(path.startsWith("/work/")) crumbs.push(["Work","/work"]);
    if(path.startsWith("/insights/")) crumbs.push(["Insights","/insights"]);
    crumbs.push([name.split(" | ")[0],path]);
    data["@graph"].push({"@type":"BreadcrumbList",itemListElement:crumbs.map(([name,p],i)=>({"@type":"ListItem",position:i+1,name,item:base+p}))});
  }
  const isContentDesk = path === "/work/" + contentDesk.id;
  const project = isContentDesk
    ? [contentDesk.id, contentDesk.name, contentDesk.category, contentDesk.description, contentDesk.duration]
    : projects.find(p => path === "/work/" + p[0]);
  const thumbnail = project ? "/media/" + project[0] + ".webp" : offer ? "/media/"+offer[3]+".webp" : "/media/share.jpg";
  const socialImage = fs.existsSync("dist" + thumbnail) ? thumbnail : "/media/icon.webp";
  if (path === "/" || path === "/automation") {
    for (const [serviceName, serviceDescription, servicePath] of services.filter(s => path === "/" || s[2] === path)) {
      data["@graph"].push({"@type":"Service",name:serviceName,description:serviceDescription,url:base+servicePath,provider:{"@id":base+"/#studio"}});
    }
  }
  if (project) {
    const [id, projectName, category, copy, duration] = project;
    const videoPath = "/cases/" + id + ".mp4";
    if (fs.existsSync("dist" + thumbnail) && fs.existsSync("dist" + videoPath)) {
      const video = {"@type":"VideoObject","@id":url+"#video",name:projectName+" | "+category,description:copy,thumbnailUrl:base+thumbnail,contentUrl:base+videoPath,duration:"PT"+duration+"S",publisher:{"@id":base+"/#studio"},mainEntityOfPage:url};
      video.uploadDate = id === "plan-for-2027" ? "2026-12-26" : "2026-12-23";
      data["@graph"].push(video);
      data["@graph"][1].mainEntity = {"@id":video["@id"]};
      videos.push("<url><loc>"+xml(url)+"</loc><video:video><video:thumbnail_loc>"+xml(video.thumbnailUrl)+"</video:thumbnail_loc><video:title>"+xml(video.name)+"</video:title><video:description>"+xml(copy)+"</video:description><video:content_loc>"+xml(video.contentUrl)+"</video:content_loc><video:duration>"+duration+"</video:duration></video:video></url>");
    }
  }
  const tags = `<title>${title}</title><meta name="description" content="${desc}">
 <meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${url}"><meta property="og:image" content="${base}${socialImage}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${title}"><meta name="twitter:description" content="${desc}"><meta name="twitter:image" content="${base}${socialImage}">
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
fs.writeFileSync("dist/video-sitemap.xml",'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">'+videos.join("\n")+"</urlset>");
await site.close();
