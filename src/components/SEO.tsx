import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { contactDetails } from "../data/contactDetails";
import { getSeoPage, siteUrl, canonicalUrl } from "../data/seo";
import { faqs, serviceList } from "../data/siteContent";
import { getServicePath } from "../data/serviceRoutes";

function getService(pathname: string) {
  return serviceList.find((item) => getServicePath(item.title) === pathname);
}

export function getStructuredData(pathname: string) {
  const service = getService(pathname);
  const organization = {
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: "New Era Ventures",
    url: `${siteUrl}/`,
    logo: `${siteUrl}/og-image.svg`,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: contactDetails.phoneDisplay,
      email: contactDetails.email,
      contactType: "customer service",
      areaServed: "NG",
      availableLanguage: ["English"],
    },
    sameAs: [
      "https://www.instagram.com/new.era_ventures.ng/",
      "https://www.facebook.com/neweraventures",
      contactDetails.linkedinUrl,
      contactDetails.whatsappUrl,
    ],
  };

  if (service) {
    return [
      organization,
      {
        "@type": "Service",
        "@id": `${canonicalUrl(pathname)}#service`,
        name: service.title,
        description: service.description,
        provider: { "@id": `${siteUrl}/#organization` },
        url: canonicalUrl(pathname),
        areaServed: "Worldwide",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Services", item: `${siteUrl}/services` },
          { "@type": "ListItem", position: 3, name: service.title, item: canonicalUrl(pathname) },
        ],
      },
    ];
  }

  const base: Array<Record<string, unknown>> = [
    organization,
    { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: `${siteUrl}/`, name: "New Era Ventures", publisher: { "@id": `${siteUrl}/#organization` } },
  ];

  if (pathname === "/") {
    base.push({
      "@type": "ItemList",
      name: "New Era Ventures services",
      itemListElement: serviceList.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.title,
        url: canonicalUrl(getServicePath(item.title)),
      })),
    });
  }

  if (pathname === "/contact") {
    base.push({
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
    });
  }

  return base;
}

export default function SEO() {
  const { pathname } = useLocation();
  const page = getSeoPage(pathname);
  const canonical = canonicalUrl(pathname);

  useEffect(() => {
    document.title = page.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", page.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", canonical);
  }, [canonical, page.description, page.title]);

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": getStructuredData(pathname) }) }} />
  );
}
