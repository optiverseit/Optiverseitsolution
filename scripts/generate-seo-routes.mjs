import fs from "node:fs";
import path from "node:path";

const BASE_URL = "https://optiverseits.com.np";
const DEFAULT_OG_IMAGE = `${BASE_URL}/og-image.jpg`;
const DIST_DIR = path.resolve("dist");
const TEMPLATE_PATH = path.join(DIST_DIR, "index.html");

if (!fs.existsSync(TEMPLATE_PATH)) {
  console.error("dist/index.html not found. Run vite build first.");
  process.exit(1);
}

const baseHtml = fs.readFileSync(TEMPLATE_PATH, "utf-8");

function escapeHtml(str = "") {
  return str
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function buildSemanticBody({ path: routePath, title, description, extraHtml = "" }) {
  const cleanHeading = title.split("|")[0].trim();
  return `<div id="root"></div>
  <noscript>
    <main>
      <article>
        <h1>${escapeHtml(cleanHeading)}</h1>
        <p>${escapeHtml(description)}</p>
        ${extraHtml}
        <p>Canonical URL: <a href="${escapeHtml(`${BASE_URL}${routePath}`)}">${escapeHtml(`${BASE_URL}${routePath}`)}</a></p>
      </article>
      <nav aria-label="Primary Navigation">
        <a href="/">Home</a>
        <a href="/about">About Optiverse IT Solution</a>
        <a href="/services/website-development">Website Development Packages</a>
        <a href="/services/digital-marketing">Digital Marketing &amp; Ads</a>
        <a href="/services/social-media-management">Social Media Management</a>
        <a href="/work-process">Work Process</a>
        <a href="/blogs">Blogs &amp; SEO Guides</a>
        <a href="/connect-with-us">Connect With Us</a>
      </nav>
    </main>
  </noscript>`;
}

function buildBreadcrumbSchema(routePath, title) {
  const parts = routePath.split("/").filter(Boolean);
  const itemListElement = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: `${BASE_URL}/`,
    },
  ];
  let acc = "";
  parts.forEach((seg, idx) => {
    acc += `/${seg}`;
    const isLast = idx === parts.length - 1;
    itemListElement.push({
      "@type": "ListItem",
      position: idx + 2,
      name: isLast ? title.split("|")[0].trim() : seg.replace(/-/g, " "),
      item: `${BASE_URL}${acc}`,
    });
  });
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement,
  });
}

function renderRouteHtml({
  path: routePath,
  title,
  description,
  keywords,
  ogType = "website",
  ogImage = DEFAULT_OG_IMAGE,
  extraHtml = "",
}) {
  const canonical = `${BASE_URL}${routePath}`;
  let html = baseHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
  html = html.replace(
    /<meta name="description" content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapeHtml(description)}" />`
  );
  if (keywords) {
    html = html.replace(
      /<meta name="keywords" content="[^"]*"\s*\/>/,
      `<meta name="keywords" content="${escapeHtml(keywords)}" />`
    );
  }
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`
  );
  html = html.replace(
    /<link rel="alternate" hreflang="en-NP" href="[^"]*"\s*\/>/,
    `<link rel="alternate" hreflang="en-NP" href="${escapeHtml(canonical)}" />`
  );
  html = html.replace(
    /<link rel="alternate" hreflang="en" href="[^"]*"\s*\/>/,
    `<link rel="alternate" hreflang="en" href="${escapeHtml(canonical)}" />`
  );
  html = html.replace(
    /<link rel="alternate" hreflang="x-default" href="[^"]*"\s*\/>/,
    `<link rel="alternate" hreflang="x-default" href="${escapeHtml(canonical)}" />`
  );
  html = html.replace(
    /<meta property="og:type" content="[^"]*"\s*\/>/,
    `<meta property="og:type" content="${escapeHtml(ogType)}" />`
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escapeHtml(title)}" />`
  );
  html = html.replace(
    /<meta property="og:description" content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<meta property="og:image" content="[^"]*"\s*\/>/,
    `<meta property="og:image" content="${escapeHtml(ogImage)}" />`
  );
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`
  );
  html = html.replace(
    /<meta name="twitter:description" content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<meta name="twitter:image" content="[^"]*"\s*\/>/,
    `<meta name="twitter:image" content="${escapeHtml(ogImage)}" />`
  );

  // Inject BreadcrumbList structured data into static HTML head
  const breadcrumbTag = `<script type="application/ld+json">${buildBreadcrumbSchema(routePath, title)}</script>`;
  html = html.replace("</head>", `    ${breadcrumbTag}\n  </head>`);

  // Inject semantic HTML fallback inside <div id="root"> so crawlers see real content pre-hydration
  html = html.replace(
    /<div id="root"><\/div>/,
    buildSemanticBody({ path: routePath, title, description, extraHtml })
  );

  const outDir = path.join(DIST_DIR, routePath.replace(/^\//, ""));
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "index.html"), html, "utf-8");
}

const staticRoutes = [
  {
    path: "/about",
    title: "About Optiverse IT Solution Pvt. Ltd. | Lalitpur, Kathmandu, Bhaktapur & Nepal",
    description:
      "Learn about Optiverse IT Solution Pvt. Ltd. — serving Lalitpur, Kathmandu, Bhaktapur & Nepal since 2020 with web development, SEO, digital marketing, video production, graphic design & IT support.",
    keywords:
      "about Optiverse IT Solution, IT company Lalitpur Kathmandu Nepal, IT company Kathmandu Nepal, IT company Bhaktapur Nepal, OptiverseIT team, Nepal software & digital agency",
  },
  {
    path: "/services/website-development",
    title: "Website Development Packages in Lalitpur, Kathmandu, Bhaktapur & Nepal | Optiverse",
    description:
      "Transparent SME website packages in Lalitpur, Kathmandu, Bhaktapur & across Nepal: Starter Website at 24,999/-, Growth + SEO Website at 44,999/-, and Custom Systems based on requirements. Mobile-responsive design, local SEO, GBP setup, API dynamic pages & eSewa/Khalti workflows.",
    keywords:
      "website development Lalitpur Kathmandu Nepal, website development Kathmandu, website development Bhaktapur, website price in Nepal, website packages Lalitpur, web design Kathmandu, travel website development Nepal, clinic website Nepal, ecommerce website eSewa Khalti Nepal",
  },
  {
    path: "/services/digital-marketing",
    title: "Digital Marketing, Social Media & GBP Packages in Lalitpur, Kathmandu, Bhaktapur & Nepal | Optiverse",
    description:
      "Complete Social Media Management, Meta & Google Paid Ads, and Google Business Profile (GBP) packages in Lalitpur, Kathmandu, Bhaktapur & Nepal. Engineered to outperform 15+ local agencies with real ROI & lead generation.",
    keywords:
      "digital marketing Nepal, social media management Lalitpur Kathmandu Bhaktapur, Meta ads agency Nepal, Google Business Profile optimization Nepal, Facebook Instagram marketing packages Nepal, Optiverse IT Solution",
  },
  {
    path: "/services/social-media-management",
    title: "Social Media Management & Optimization Packages in Lalitpur, Kathmandu, Bhaktapur & Nepal | Optiverse",
    description:
      "Professional Social Media Management & Profile Optimization packages (Starter Rs. 15,000, Standard Rs. 30,000, Premium Rs. 45,000 & Custom) for Facebook, Instagram, LinkedIn, TikTok & Google Business Profile in Nepal.",
    keywords:
      "social media management Nepal, social media optimization Lalitpur Kathmandu Bhaktapur, Facebook Instagram management packages Nepal, LinkedIn management Nepal, reels shooting editing Kathmandu",
  },
  {
    path: "/work-process",
    title: "Our Work Process | Web Development & IT Solutions in Lalitpur, Kathmandu, Bhaktapur & Nepal",
    description:
      "Explore Optiverse IT Solution's 6-step project delivery process for businesses in Lalitpur, Kathmandu, Bhaktapur & Nepal — from consultation and UI/UX design to full-stack development, SEO, QA testing, and launch.",
    keywords:
      "Optiverse work process, web development process Lalitpur Kathmandu Bhaktapur Nepal, IT project workflow Nepal, agile web development Kathmandu",
  },
  {
    path: "/connect-with-us",
    title: "Contact Optiverse IT Solution Pvt. Ltd. | Lalitpur, Kathmandu, Bhaktapur & Nepal",
    description:
      "Contact Optiverse IT Solution Pvt. Ltd. (OptiverseIT) at Pulchowk - Dhobighat Rd, Jawalakhel, Lalitpur, Nepal. Serving Lalitpur, Kathmandu, Bhaktapur & Nepal for web development, SEO, digital marketing, video production & IT solutions.",
    keywords:
      "contact Optiverse IT Solution, IT company Lalitpur Kathmandu Nepal, IT company Kathmandu Nepal, IT company Bhaktapur Nepal, Jawalakhel IT agency, web development SEO Lalitpur, optiverseit contact",
  },
  {
    path: "/blogs",
    title: "Digital Marketing, SEO & Tech Blogs | Lalitpur, Kathmandu, Bhaktapur & Nepal — Optiverse",
    description:
      "Actionable guides on custom web development pricing, Google first-page SEO rankings, Meta ads, video production, and branding in Lalitpur, Kathmandu, Bhaktapur & Nepal.",
    keywords:
      "tech blog Lalitpur Kathmandu Nepal, digital marketing blog Nepal, website development cost Kathmandu, SEO guide Lalitpur, social media marketing Bhaktapur Nepal",
  },
];

// Extract package routes from websitePackagesData.ts and domainPackagesData.ts
function extractPackages(filePath) {
  const src = fs.readFileSync(filePath, "utf-8").replace(/:\s*\r?\n\s*"/g, ': "');
  const results = [];
  const parts = src.split(/(?:^|\r?\n)\s*\{\s*\r?\n\s*id:\s*"/);
  for (let i = 1; i < parts.length; i++) {
    const chunk = parts[i];
    const id = chunk.slice(0, chunk.indexOf('"'));
    const nameMatch = chunk.match(/(?:^|\r?\n)\s*name:\s*"([^"]+)"/);
    const tierMatch = chunk.match(/(?:^|\r?\n)\s*tier:\s*"([^"]*)"/);
    const taglineMatch = chunk.match(/(?:^|\r?\n)\s*tagline:\s*"([^"]+)"/);
    const priceMatch = chunk.match(/(?:^|\r?\n)\s*startingPrice:\s*"([^"]+)"/);
    if (!nameMatch || !tierMatch || !taglineMatch || !priceMatch) continue;
    const name = nameMatch[1];
    const tier = tierMatch[1] || "Website Package";
    const tagline = taglineMatch[1];
    const startingPrice = priceMatch[1];
    results.push({
      path: `/services/website-development/${id}`,
      title: `${name} (${startingPrice}) | Lalitpur, Kathmandu, Bhaktapur & Nepal — Optiverse`,
      description: `${name}: ${tagline} Starting at ${startingPrice}. Serving businesses in Lalitpur, Kathmandu, Bhaktapur & Nepal by Optiverse IT Solution Pvt. Ltd.`,
      keywords: `${name}, ${tier}, website development Lalitpur, website development Kathmandu, website development Bhaktapur, website development Nepal, website price Kathmandu, ${id.replace(/-/g, " ")}, Optiverse IT Solution`,
    });
  }
  return results;
}

// Extract blog routes from blogsData.ts
function extractBlogs(filePath) {
  const src = fs.readFileSync(filePath, "utf-8");
  const results = [];
  const blogRegex = /slug:\s*"([^"]+)",\s*title:\s*"([^"]+)",\s*category:\s*"([^"]+)",\s*excerpt:\s*\n?\s*"([^"]+)",\s*image:\s*\n?\s*"([^"]+)"/g;
  let m;
  while ((m = blogRegex.exec(src)) !== null) {
    const [, slug, title, category, excerpt, image] = m;
    const seoTitle =
      title.length > 55
        ? `${title} | Optiverse IT Solution`
        : `${title} | Optiverse IT Solution Nepal Blog`;
    results.push({
      path: `/blogs/${slug}`,
      title: seoTitle,
      description: excerpt.length > 155 ? `${excerpt.slice(0, 152).trim()}...` : excerpt,
      keywords: `${category}, ${category} Lalitpur, ${category} Kathmandu, ${category} Bhaktapur, ${category} Nepal, IT company Lalitpur Kathmandu Nepal, Digital Marketing Nepal, Optiverse IT Solution Lalitpur`,
      ogType: "article",
      ogImage: image.startsWith("http") ? image : `${BASE_URL}${image}`,
    });
  }
  return results;
}

const corePackages = extractPackages(path.resolve("src/data/websitePackagesData.ts"));
const domainPackages = extractPackages(path.resolve("src/data/domainPackagesData.ts"));
const blogRoutes = extractBlogs(path.resolve("src/data/blogsData.ts"));

const packageDirectoryLinks = [...corePackages, ...domainPackages]
  .map((p) => `<a href="${escapeHtml(p.path)}">${escapeHtml(p.title.split("|")[0].trim())}</a>`)
  .join(" | ");

const blogDirectoryLinks = blogRoutes
  .map((b) => `<a href="${escapeHtml(b.path)}">${escapeHtml(b.title.split("|")[0].trim())}</a>`)
  .join(" | ");

const allRoutes = [...staticRoutes, ...corePackages, ...domainPackages, ...blogRoutes].map((route) => {
  if (route.path === "/services/website-development" || route.path.startsWith("/services/website-development/")) {
    return {
      ...route,
      extraHtml: `<section aria-label="Website Packages Directory"><h2>All Website Development Packages</h2><p>${packageDirectoryLinks}</p></section>`,
    };
  }
  if (route.path === "/blogs" || route.path.startsWith("/blogs/")) {
    return {
      ...route,
      extraHtml: `<section aria-label="All Blog Articles"><h2>Latest SEO &amp; Digital Growth Guides</h2><p>${blogDirectoryLinks}</p></section>`,
    };
  }
  return route;
});

allRoutes.forEach(renderRouteHtml);

console.log(
  `[SEO Generator] Generated static SEO HTML for ${allRoutes.length} routes (${staticRoutes.length} core, ${corePackages.length} core-pkgs + ${domainPackages.length} domain-pkgs, ${blogRoutes.length} blogs).`
);
