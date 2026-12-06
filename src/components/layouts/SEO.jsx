
import { useEffect } from "react";
import { useLocation } from "react-router";

const SITE_URL = "https://globalalliance.my";

const DEFAULT_IMAGE = `${SITE_URL}/logo.png`;

const SEO = ({
  title,
  description,
  image = DEFAULT_IMAGE,
  noindex = false,
  type = "website",
}) => {
  const { pathname } = useLocation();

  useEffect(() => {
    const canonicalUrl = `${SITE_URL}${pathname === "/" ? "" : pathname}`;

    // Page Title
    document.title = title;

    // Helper: Create or update meta tags
    const setMeta = (attribute, key, content) => {
      let element = document.querySelector(
        `meta[${attribute}="${key}"]`
      );

      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }

      element.setAttribute("content", content);
    };

    // Meta Description
    setMeta("name", "description", description);

    // Robots
    setMeta(
      "name",
      "robots",
      noindex ? "noindex, nofollow" : "index, follow"
    );

    // Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]');

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }

    canonical.setAttribute("href", canonicalUrl);

    // Open Graph
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:image", image);
    setMeta("property", "og:url", canonicalUrl);
    setMeta("property", "og:type", type);
    setMeta("property", "og:site_name", "Global Alliance");

    // Twitter Card
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", image);

  }, [title, description, image, noindex, type, pathname]);

  return null;
};

export default SEO;
