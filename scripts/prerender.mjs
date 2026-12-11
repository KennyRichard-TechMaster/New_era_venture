import { build } from "vite";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const serverDist = join(root, "dist-server");
const siteUrl = "https://new-eraventures.com";

const pages = {
  "/": ["New Era Ventures | Digital Growth Agency", "New Era Ventures builds websites, manages social media, produces video, and helps ambitious brands grow online."],
  "/about": ["About New Era Ventures | Digital Growth Team", "Meet New Era Ventures, a digital team helping people and businesses build stronger brands, systems, and online experiences."],
  "/contact": ["Contact New Era Ventures | Start Your Project", "Contact New Era Ventures for websites, social media management, account recovery support, videography, branding, and growth services."],
  "/services": ["Digital Services | New Era Ventures", "Explore web development, social media management, Instagram recovery support, videography, branding, and digital growth services."],
  "/services/web-development": ["Web Development Services | New Era Ventures", "Responsive websites, landing pages, e-commerce experiences, and custom web applications built around your business goals."],
  "/services/mobile-app-development": ["Mobile App Development | New Era Ventures", "Mobile product strategy, UX, and development support for startups and businesses building useful customer experiences."],
  "/services/ui-ux-design": ["UI/UX Design Services | New Era Ventures", "User research, wireframes, prototypes, and interface design that make digital products clearer and easier to use."],
  "/services/social-media-management": ["Social Media Management | New Era Ventures", "Consistent social media strategy, content planning, publishing, and community support for people and businesses."],
  "/services/instagram-account-recovery": ["Instagram Account Recovery | New Era Ventures", "Official appeal and recovery guidance for disabled, hacked, locked, or inaccessible Instagram accounts."],
  "/services/videography": ["Videography Services | New Era Ventures", "Event, interview, business, product, and social media videography shaped into content your audience can remember."],
  "/services/branding": ["Branding Services | New Era Ventures", "Practical brand identity, messaging, campaign visuals, and social assets that make your business recognisable."],
  "/services/digital-growth": ["Digital Growth Services | New Era Ventures", "SEO, content, analytics, and conversion improvements that help turn online attention into meaningful business growth."],
  "/services/tech-consulting": ["Tech Consulting | New Era Ventures", "Practical product, architecture, automation, and technology roadmaps for teams ready to launch or scale."],
  "/portfolio": ["Portfolio | New Era Ventures", "Explore selected website, product, branding, and digital growth projects by New Era Ventures."],
  "/products": ["Digital Project Packages | New Era Ventures", "Explore flexible website, growth, and custom digital project packages from New Era Ventures."],
  "/blog": ["Digital Growth Insights | New Era Ventures", "Practical digital advice, strategy notes, and growth thinking for businesses ready to scale."],
  "/learn": ["Learn Digital Skills | New Era Ventures", "Resources and training for founders, teams, and businesses building stronger digital experiences."],
};

await build({
  build: {
    ssr: "src/entry-server.tsx",
    outDir: "dist-server",
    emptyOutDir: true,
    rollupOptions: { output: { entryFileNames: "entry-server.js" } },
  },
});

const { render } = await import(pathToFileURL(join(serverDist, "entry-server.js")).href);
const template = await readFile(join(dist, "index.html"), "utf8");

function escapeHtml(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function pageHtml(pathname, body) {
  const [title, description] = pages[pathname];
  const canonical = `${siteUrl}${pathname === "/" ? "/" : pathname}`;
  const image = `${siteUrl}/og-image.svg`;
  let html = template.replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  html = html.replace(/<title>.*?<\/title>/s, `<title>${escapeHtml(title)}</title>`);
  html = html.replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${escapeHtml(description)}" />`);
  html = html.replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${canonical}" />`);
  html = html.replace(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${escapeHtml(title)}" />`);
  html = html.replace(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${escapeHtml(description)}" />`);
  html = html.replace(/<meta property="og:image"[^>]*>/, `<meta property="og:image" content="${image}" />`);
  html = html.replace(/<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${canonical}" />`);
  html = html.replace(/<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${escapeHtml(title)}" />`);
  html = html.replace(/<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${escapeHtml(description)}" />`);
  html = html.replace(/<meta name="twitter:image"[^>]*>/, `<meta name="twitter:image" content="${image}" />`);
  return `<!doctype html>${html.slice(html.indexOf("<html"))}`;
}

for (const [pathname] of Object.entries(pages)) {
  const outputDir = pathname === "/" ? dist : join(dist, pathname.slice(1));
  await mkdir(outputDir, { recursive: true });
  await writeFile(join(outputDir, "index.html"), pageHtml(pathname, render(pathname)), "utf8");
}

await rm(serverDist, { recursive: true, force: true });
