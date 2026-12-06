import { useEffect } from "react";
import { useLocation } from "react-router";

const SITE_URL = "https://globalalliance.my";

const SEO = ({ title, description }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Page title
    document.title = title;

    // Meta description
    let metaDescription = document.querySelector('meta[name="description"]');

    if (!metaDescription) {
      metaDescription = document.createElement("meta");
      metaDescription.setAttribute("name", "description");
      document.head.appendChild(metaDescription);
    }

    metaDescription.setAttribute("content", description);

    // Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]');

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }

    canonical.setAttribute(
      "href",
      `${SITE_URL}${pathname === "/" ? "" : pathname}`,
    );
  }, [title, description, pathname]);

  return null;
};

export default SEO;
