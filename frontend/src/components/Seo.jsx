import { useEffect } from "react";

// Dependency-free per-route head management. react-helmet-async was avoided
// deliberately: its published versions have React 19 peer-dependency friction.
// Same mechanism as Helmet (head mutation in an effect) with full restore on
// unmount, so pages without Seo fall back to the static head in index.html.

const SITE = "The Harvest Theory";
const BASE_URL = "https://theharvesttheory.com";
const DEFAULT_IMAGE = `${BASE_URL}/images/editorial/preloader-ingredients.jpg`;

function setMeta(key, attr, content, restore) {
  let el = document.head.querySelector(`meta[${key}="${attr}"]`);
  const existed = !!el;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(key, attr);
    document.head.appendChild(el);
  }
  const prev = el.getAttribute("content");
  el.setAttribute("content", content);
  restore.push({ el, existed, prev });
}

function setLink(rel, href, restore) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  const existed = !!el;
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  const prev = el.getAttribute("href");
  el.setAttribute("href", href);
  restore.push({ el, existed, prev, isLink: true });
}

export default function Seo({
  title,
  description,
  type = "website",
  image,
  canonical,
  publishedTime,
  section,
  jsonLd,
}) {
  const ogImage = image || DEFAULT_IMAGE;
  const jsonLdStr = jsonLd ? JSON.stringify(jsonLd) : null;

  useEffect(() => {
    const prevTitle = document.title;
    const restore = [];

    document.title = title;
    if (process.env.REACT_APP_NOINDEX === "true") {
      setMeta("name", "robots", "noindex, nofollow", restore);
    }
    setMeta("name", "description", description, restore);
    setMeta("property", "og:title", title, restore);
    setMeta("property", "og:description", description, restore);
    setMeta("property", "og:type", type, restore);
    setMeta("property", "og:site_name", SITE, restore);
    setMeta("property", "og:image", ogImage, restore);
    setMeta("property", "og:url", canonical || `${BASE_URL}${window.location.pathname}`, restore);
    setMeta("name", "twitter:card", "summary_large_image", restore);
    setMeta("name", "twitter:title", title, restore);
    setMeta("name", "twitter:description", description, restore);
    setMeta("name", "twitter:image", ogImage, restore);
    if (publishedTime) setMeta("property", "article:published_time", publishedTime, restore);
    if (section) setMeta("property", "article:section", section, restore);
    if (canonical) setLink("canonical", canonical, restore);

    let script = null;
    if (jsonLdStr) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-seo", "true");
      script.textContent = jsonLdStr;
      document.head.appendChild(script);
    }

    return () => {
      document.title = prevTitle;
      for (const { el, existed, prev, isLink } of restore) {
        if (existed) el.setAttribute(isLink ? "href" : "content", prev);
        else el.remove();
      }
      if (script) script.remove();
    };
  }, [title, description, type, ogImage, canonical, publishedTime, section, jsonLdStr]);

  return null;
}
