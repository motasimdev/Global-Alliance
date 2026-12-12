import { useEffect } from "react";
import { useLocation } from "react-router";

const SITE_URL = "https://www.globalalliance.my";

const DEFAULT_IMAGE = `${SITE_URL}/logo.png`;

const SEO = ({
  title,
  description,
  image = DEFAULT_IMAGE,
  noindex = false,
  type = "website",
  schema,
}) => {
  const { pathname } = useLocation();

  useEffect(() => {
    const canonicalUrl = `${SITE_URL}${pathname === "/" ? "" : pathname}`;

    // Page Title
    document.title = title;

    // Helper: Create or update meta tags
    const setMeta = (attribute, key, content) => {
      let element = document.querySelector(`meta[${attribute}="${key}"]`);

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
    setMeta("name", "robots", noindex ? "noindex, nofollow" : "index, follow");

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

    // JSON-LD Structured Data
    const scriptId = "seo-json-ld";
    let scriptElement = document.getElementById(scriptId);

    const baseGraph = [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Global Alliance",
        url: SITE_URL,
        logo: `${SITE_URL}/logo.png`,
        // description: "YOUR_ORGANIZATION_DESCRIPTION",
        // sameAs: [
        //   "YOUR_FACEBOOK_URL",
        //   "YOUR_LINKEDIN_URL",
        //   "YOUR_INSTAGRAM_URL",
        // ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Global Alliance",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
    ];

    let finalSchema = null;
    if (schema) {
      finalSchema = {
        "@context": "https://schema.org",
        "@graph": [
          ...baseGraph,
          ...(Array.isArray(schema) ? schema : [schema]),
        ],
      };
    } else {
      finalSchema = {
        "@context": "https://schema.org",
        "@graph": baseGraph,
      };
    }

    if (finalSchema) {
      if (!scriptElement) {
        scriptElement = document.createElement("script");
        scriptElement.id = scriptId;
        scriptElement.type = "application/ld+json";
        document.head.appendChild(scriptElement);
      }
      scriptElement.textContent = JSON.stringify(finalSchema);
    } else if (scriptElement) {
      scriptElement.remove();
    }

    return () => {
      const el = document.getElementById(scriptId);
      if (el) {
        el.remove();
      }
    };
  }, [title, description, image, noindex, type, pathname, schema]);

  return null;
};

export default SEO;
