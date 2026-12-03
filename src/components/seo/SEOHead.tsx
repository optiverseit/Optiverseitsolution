import { useEffect } from "react";

interface SEOHeadProps {
  title: string;
  description: string;
  keywords?: string;
  canonicalPath?: string;
  ogType?: "website" | "article";
  ogImage?: string;
  ogImageAlt?: string;
  noindex?: boolean;
  articlePublishedTime?: string;
  articleModifiedTime?: string;
  articleSection?: string;
  articleTags?: string[];
  structuredData?: object | object[];
}

const BASE_URL = "https://optiverseits.com.np";
const DEFAULT_OG_IMAGE = `${BASE_URL}/og-image.jpg`;
const DEFAULT_OG_ALT =
  "Optiverse IT Solution Pvt. Ltd. — Web Development, SEO & Digital Marketing Agency in Lalitpur, Nepal";

export default function SEOHead({
  title,
  description,
  keywords,
  canonicalPath = "/",
  ogType = "website",
  ogImage = DEFAULT_OG_IMAGE,
  ogImageAlt = DEFAULT_OG_ALT,
  noindex = false,
  articlePublishedTime,
  articleModifiedTime,
  articleSection,
  articleTags,
  structuredData,
}: SEOHeadProps) {
  const normalizedPath = canonicalPath.startsWith("/") ? canonicalPath : `/${canonicalPath}`;
  const canonical = `${BASE_URL}${normalizedPath}`;

  useEffect(() => {
    document.title = title;

    const setMeta = (attrType: "name" | "property", attrValue: string, content: string) => {
      let el = document.querySelector<HTMLMetaElement>(`meta[${attrType}="${attrValue}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attrType, attrValue);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    const setLink = (rel: string, href: string, hreflang?: string) => {
      const selector = hreflang
        ? `link[rel="${rel}"][hreflang="${hreflang}"]`
        : `link[rel="${rel}"]:not([hreflang])`;
      let el = document.querySelector<HTMLLinkElement>(selector);
      if (!el) {
        el = document.createElement("link");
        el.setAttribute("rel", rel);
        if (hreflang) el.setAttribute("hreflang", hreflang);
        document.head.appendChild(el);
      }
      el.setAttribute("href", href);
    };

    // Canonical & Hreflang
    setLink("canonical", canonical);
    setLink("alternate", canonical, "en-NP");
    setLink("alternate", canonical, "en");
    setLink("alternate", canonical, "x-default");

    // Standard meta
    setMeta("name", "description", description);
    if (keywords) setMeta("name", "keywords", keywords);

    const robotsValue = noindex
      ? "noindex, nofollow"
      : "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1";
    setMeta("name", "robots", robotsValue);
    setMeta("name", "googlebot", robotsValue);
    setMeta("name", "bingbot", robotsValue);
    setMeta("name", "author", "Optiverse IT Solution Pvt. Ltd.");

    // Open Graph
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:type", ogType);
    setMeta("property", "og:url", canonical);
    setMeta("property", "og:image", ogImage);
    setMeta("property", "og:image:alt", ogImageAlt);
    setMeta("property", "og:image:width", "1200");
    setMeta("property", "og:image:height", "630");
    setMeta("property", "og:site_name", "Optiverse IT Solution");
    setMeta("property", "og:locale", "en_US");
    setMeta("property", "og:locale:alternate", "en_NP");

    // Article-specific Open Graph meta
    document.querySelectorAll('meta[data-seo-article="true"]').forEach((el) => el.remove());
    if (ogType === "article") {
      const appendArticleMeta = (property: string, content: string) => {
        const el = document.createElement("meta");
        el.setAttribute("property", property);
        el.setAttribute("content", content);
        el.setAttribute("data-seo-article", "true");
        document.head.appendChild(el);
      };
      if (articlePublishedTime) appendArticleMeta("article:published_time", articlePublishedTime);
      if (articleModifiedTime) appendArticleMeta("article:modified_time", articleModifiedTime);
      if (articleSection) appendArticleMeta("article:section", articleSection);
      if (articleTags?.length) {
        articleTags.forEach((tag) => appendArticleMeta("article:tag", tag));
      }
    }

    // Twitter Card
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", ogImage);
    setMeta("name", "twitter:image:alt", ogImageAlt);
    setMeta("name", "twitter:site", "@OptiverseITS");

    // Geo / Local SEO
    setMeta("name", "geo.region", "NP-3");
    setMeta("name", "geo.placename", "Lalitpur, Kathmandu, Bhaktapur, Nepal");
    setMeta("name", "geo.position", "27.6758637;85.3077192");
    setMeta("name", "ICBM", "27.6758637, 85.3077192");

    // JSON-LD Structured Data
    if (structuredData) {
      const schemas = Array.isArray(structuredData) ? structuredData : [structuredData];
      document.querySelectorAll("script[data-seo-schema]").forEach((el) => el.remove());
      schemas.forEach((schema) => {
        const script = document.createElement("script");
        script.setAttribute("type", "application/ld+json");
        script.setAttribute("data-seo-schema", "true");
        script.textContent = JSON.stringify(schema);
        document.head.appendChild(script);
      });
    }

    return () => {
      document.querySelectorAll("script[data-seo-schema]").forEach((el) => el.remove());
      document.querySelectorAll('meta[data-seo-article="true"]').forEach((el) => el.remove());
    };
  }, [
    title,
    description,
    keywords,
    canonical,
    ogType,
    ogImage,
    ogImageAlt,
    noindex,
    articlePublishedTime,
    articleModifiedTime,
    articleSection,
    articleTags,
    structuredData,
  ]);

  return null;
}
