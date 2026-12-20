/**
 * Prerender script for Global Alliance
 * Generates static index.html files for all 83 indexable public URLs and static pages
 * with route-specific title, description, canonical, Open Graph, Twitter cards, and JSON-LD structured data.
 */

import fs from "fs";
import path from "path";

const SITE_URL = "https://www.globalalliance.my";
const DEFAULT_IMAGE = `${SITE_URL}/logo.png`;

// HTML escaping utility
function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Safely serialize JSON-LD
function escapeJsonLd(obj) {
  return JSON.stringify(obj)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026");
}

// Date parser matching BlogDetails.jsx logic
function parseBlogDate(dateStr) {
  if (!dateStr) return null;
  const months = {
    Jan: "01",
    Feb: "02",
    Mar: "03",
    Apr: "04",
    May: "05",
    Jun: "06",
    Jul: "07",
    Aug: "08",
    Sep: "09",
    Oct: "10",
    Nov: "11",
    Dec: "12",
  };
  const match = dateStr.trim().match(/^(\d{1,2})\s+([A-Za-z]{3})\s+(\d{4})$/);
  if (!match) return null;
  const [, day, month, year] = match;
  const monthNumber = months[month];
  if (!monthNumber) return null;
  return `${year}-${monthNumber}-${day.padStart(2, "0")}`;
}

async function runPrerender() {
  const distDir = path.resolve("dist");
  const indexPath = path.join(distDir, "index.html");

  if (!fs.existsSync(indexPath)) {
    console.error("Error: dist/index.html not found. Run vite build first.");
    process.exit(1);
  }

  const baseTemplate = fs.readFileSync(indexPath, "utf8");

  // Load datasets
  const destinationsData = JSON.parse(
    fs.readFileSync(path.resolve("src/data/destinations.json"), "utf8"),
  );
  const universitiesData = JSON.parse(
    fs.readFileSync(path.resolve("src/data/universities.json"), "utf8"),
  );
  const blogData = JSON.parse(
    fs.readFileSync(path.resolve("src/data/blog.json"), "utf8"),
  );

  const universities = universitiesData.universities || [];
  const destinations = destinationsData || [];
  const blogs = blogData || [];

  // Build routes list
  const routes = [];

  // 1. Static Pages (8 core indexable public pages + contact, recruiter, etc.)
  const staticPages = [
    {
      path: "/",
      title: "Your Gateway to Higher Education | Global Alliance",
      description:
        "Global Alliance is one of the best and most trusted study abroad consultancy agencies in Bangladesh, helping students find the right universities and study abroad opportunities through expert guidance.",
      type: "website",
    },
    {
      path: "/about-us",
      title: "About Us | Global Alliance – International Education",
      description:
        "Learn about Global Alliance, our mission and vision, and how we connect students, universities and international education recruitment partners worldwide.",
      type: "website",
    },
    {
      path: "/university",
      title: "Explore Universities Worldwide | Global Alliance",
      description:
        "Explore international universities, compare study options and find courses across multiple countries with Global Alliance. Discover university details and opportunities for international students.",
      type: "website",
    },
    {
      path: "/destination",
      title: "Study Abroad Destinations | Explore Countries | Global Alliance",
      description:
        "Explore international study destinations with Global Alliance. Compare countries, discover universities, tuition fees, scholarships, work opportunities and admission options for studying abroad.",
      type: "website",
    },
    {
      path: "/recruiter",
      title: "Partner With Us | Global Alliance Recruitment Partner Network",
      description:
        "Join the Global Alliance recruitment partner network. Expand your student recruitment portfolio with global universities and streamlined application workflows.",
      type: "website",
    },
    {
      path: "/blogs",
      title: "Education Blogs & Study Abroad Guides | Global Alliance",
      description:
        "Read the latest articles and guides from Global Alliance on studying abroad, international universities, admission requirements, scholarships, student visas and global education opportunities.",
      type: "website",
    },
    {
      path: "/contact",
      title: "Contact Us | Global Alliance – Get in Touch",
      description:
        "Get in touch with Global Alliance for international education, university admissions and recruitment partnership enquiries. Our team is ready to help you explore global opportunities.",
      type: "website",
    },
    {
      path: "/become-a-partner",
      title: "Become a Partner | Global Alliance – Education Recruitment",
      description:
        "Join Global Alliance as an international education recruitment partner. Submit your agency details and explore opportunities to collaborate with universities and expand your student recruitment network.",
      type: "website",
    },
  ];

  staticPages.forEach((p) => routes.push(p));

  // 2. Destination Details (9 destinations)
  destinations.forEach((dest) => {
    if (!dest.slug) {
      console.warn("Warning: Destination missing slug:", dest);
      return;
    }
    const breadcrumbSchema = {
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": `${SITE_URL}/`,
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Destinations",
      "item": `${SITE_URL}/destination`,
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": dest.name,
    },
  ],
};
    routes.push({
      path: `/destination/${dest.slug}`,
      title: `Study in ${dest.name} | Tuition Fees, Visa & Work Rights | Global Alliance`,
      description: `Explore study opportunities in ${dest.name} with Global Alliance. Discover tuition fees, universities, admission requirements, scholarships, student visa options, work rights and post-study opportunities.`,
      image: dest.image || dest.banner || DEFAULT_IMAGE,
      type: "website",
      schema: breadcrumbSchema,
    });
  });

  // 3. University Details (60 universities)
  universities.forEach((uni) => {
    if (!uni.slug) {
      console.warn("Warning: University missing slug:", uni);
      return;
    }
    const uniSchema = {
      "@type": "CollegeOrUniversity",
      "@id": `${SITE_URL}/university-details/${uni.slug}#university`,
      ...(uni.name && { name: uni.name }),
      ...(uni.website && { url: uni.website }),
      ...(uni.description && { description: uni.description }),
      ...(uni.logo && { logo: uni.logo }),
      ...(uni.image && { image: uni.image }),
      ...((uni.city || uni.country) && {
        address: {
          "@type": "PostalAddress",
          ...(uni.city && { addressLocality: uni.city }),
          ...(uni.country && { addressCountry: uni.country }),
        },
      }),
    };
    const breadcrumbSchema = {
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://www.globalalliance.my/",
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "University",
      "item": "https://www.globalalliance.my/university",
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": universities.name,
    },
  ],
};

    routes.push({
      path: `/university-details/${uni.slug}`,
      title: `${uni.name} | Courses, Fees & Admissions | Global Alliance`,
      description:
        `Explore ${uni.name} in ${uni.city || ""}, ${uni.country || ""}. Discover courses, admission requirements, tuition fees, intakes and scholarships with Global Alliance.`
          .replace(/\s+/g, " ")
          .trim(),
      image: uni.image || uni.logo || DEFAULT_IMAGE,
      type: "website",
      schema: [uniSchema, breadcrumbSchema],
    });
  });

  // 4. Blog Details (6 blogs)
  blogs.forEach((blog) => {
    if (!blog.slug) {
      console.warn("Warning: Blog missing slug:", blog);
      return;
    }
    const parsedDate = parseBlogDate(blog.date);
    const blogSchema = {
      "@type": "BlogPosting",
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": `${SITE_URL}/blog/${blog.slug}`,
      },
      headline: blog.title,
      description: blog.description,
      image: blog.image || DEFAULT_IMAGE,
      datePublished: "2026-03-05",
      author: {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Global Alliance",
      },
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
    };
    const breadcrumbSchema = {
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": `${SITE_URL}/`,
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Blogs",
      "item": `${SITE_URL}/blogs`,
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": blog.title,
    },
  ],
};

    routes.push({
      path: `/blog/${blog.slug}`,
      title: `${blog.title} | Global Alliance`,
      description: blog.description,
      image: blog.image || DEFAULT_IMAGE,
      type: "article",
      schema: [blogSchema, breadcrumbSchema],
    });
  });

  // Validate duplicate URLs
  const seenPaths = new Set();
  const uniqueRoutes = [];
  for (const r of routes) {
    if (seenPaths.has(r.path)) {
      console.warn(
        `Warning: Duplicate route path detected and skipped: ${r.path}`,
      );
      continue;
    }
    seenPaths.add(r.path);
    uniqueRoutes.push(r);
  }

  console.log(
    `Total unique prerender routes to generate: ${uniqueRoutes.length}`,
  );

  const baseGraph = [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Global Alliance",
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      // description: "YOUR_ORGANIZATION_DESCRIPTION",
      // sameAs: ["YOUR_FACEBOOK_URL", "YOUR_LINKEDIN_URL", "YOUR_INSTAGRAM_URL"],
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

  let generatedCount = 0;
  const generatedFolders = [];

  for (const r of uniqueRoutes) {
    const canonicalUrl = `${SITE_URL}${r.path === "/" ? "" : r.path}`;
    const pageImage = r.image || DEFAULT_IMAGE;
    const pageType = r.type || "website";

    // Build JSON-LD graph
    let finalSchema;
    if (r.schema) {
      finalSchema = {
        "@context": "https://schema.org",
        "@graph": [
          ...baseGraph,
          ...(Array.isArray(r.schema) ? r.schema : [r.schema]),
        ],
      };
    } else {
      finalSchema = {
        "@context": "https://schema.org",
        "@graph": baseGraph,
      };
    }

    const jsonLdString = `<script id="seo-json-ld" type="application/ld+json">${escapeJsonLd(finalSchema)}</script>`;

    // Construct meta tag block
    const seoTags = `
    <title>${escapeHtml(r.title)}</title>
    <meta name="description" content="${escapeHtml(r.description)}" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
    <meta property="og:title" content="${escapeHtml(r.title)}" />
    <meta property="og:description" content="${escapeHtml(r.description)}" />
    <meta property="og:image" content="${escapeHtml(pageImage)}" />
    <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
    <meta property="og:type" content="${escapeHtml(pageType)}" />
    <meta property="og:site_name" content="Global Alliance" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(r.title)}" />
    <meta name="twitter:description" content="${escapeHtml(r.description)}" />
    <meta name="twitter:image" content="${escapeHtml(pageImage)}" />
    ${jsonLdString}`.trim();

    // Replace default title and description in baseTemplate, and insert full SEO block before </head>
    let html = baseTemplate;

    // Remove existing default title / description / json-ld if present in baseTemplate
    html = html.replace(/<title>.*?<\/title>/i, "");
    html = html.replace(/<meta\s+name=["']description["'][^>]*>/gi, "");

    // Inject SEO tags right before </head>
    if (html.includes("</head>")) {
      html = html.replace("</head>", `    ${seoTags}\n  </head>`);
    } else {
      html = html + `\n${seoTags}`;
    }

    // Inject homepage body content inside #root for the root route only
    if (r.path === "/") {
      const homepageContent = `<h1 class="text-secondary font-extrabold text-[40px] lg:text-[58px] leading-11 md:leading-13 lg:leading-16 lg:pr-23">Gateway to <span class="text-primary">Global Student </span>Recruitment</h1>
      <p class="text-[22px] text-secondary lg:pr-26 pt-5 pb-3 lg:text-justify">We simplify everything, from selecting the perfect university to obtaining your student visa.</p>`;
      html = html.replace('<div id="root"></div>', `<div id="root">${homepageContent}</div>`);
    }

    // Determine output file path
    let outFilePath;
    if (r.path === "/") {
      outFilePath = path.join(distDir, "index.html");
    } else {
      // e.g. /university-details/university-of-malaya -> dist/university-details/university-of-malaya/index.html
      const cleanPath = r.path.replace(/^\//, "");
      const targetDir = path.join(distDir, cleanPath);
      fs.mkdirSync(targetDir, { recursive: true });
      outFilePath = path.join(targetDir, "index.html");
      generatedFolders.push(cleanPath);
    }

    fs.writeFileSync(outFilePath, html, "utf8");
    generatedCount++;
  }

  console.log(
    `Successfully generated ${generatedCount} static HTML files across ${generatedFolders.length} nested folders.`,
  );
}

runPrerender().catch((err) => {
  console.error("Prerender failed:", err);
  process.exit(1);
});
