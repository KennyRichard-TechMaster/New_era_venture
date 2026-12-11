export const siteUrl = "https://new-eraventures.com";

export type SeoPage = {
  title: string;
  description: string;
  path: string;
  heading?: string;
  type?: "website" | "article";
};

export const seoPages: Record<string, SeoPage> = {
  "/": {
    title: "New Era Ventures | Digital Growth Agency",
    description:
      "New Era Ventures builds websites, manages social media, produces video, and helps ambitious brands grow online.",
    path: "/",
  },
  "/about": {
    title: "About New Era Ventures | Digital Growth Team",
    description:
      "Meet New Era Ventures, a digital team helping people and businesses build stronger brands, systems, and online experiences.",
    path: "/about",
  },
  "/contact": {
    title: "Contact New Era Ventures | Start Your Project",
    description:
      "Contact New Era Ventures for websites, social media management, account recovery support, videography, branding, and growth services.",
    path: "/contact",
  },
  "/services": {
    title: "Digital Services | New Era Ventures",
    description:
      "Explore web development, social media management, Instagram recovery support, videography, branding, and digital growth services.",
    path: "/services",
  },
  "/services/mobile-app-development": {
    title: "Mobile App Development | New Era Ventures",
    description: "Mobile product strategy, UX, and development support for startups and businesses building useful customer experiences.",
    path: "/services/mobile-app-development",
  },
  "/services/ui-ux-design": {
    title: "UI/UX Design Services | New Era Ventures",
    description: "User research, wireframes, prototypes, and interface design that make digital products clearer and easier to use.",
    path: "/services/ui-ux-design",
  },
  "/services/tech-consulting": {
    title: "Tech Consulting | New Era Ventures",
    description: "Practical product, architecture, automation, and technology roadmaps for teams ready to launch or scale.",
    path: "/services/tech-consulting",
  },
};

export function getSeoPage(pathname: string): SeoPage {
  return seoPages[pathname] ?? {
    title: "New Era Ventures | Digital Solutions",
    description:
      "New Era Ventures helps businesses build stronger digital experiences and grow with clarity.",
    path: pathname,
  };
}

export function canonicalUrl(pathname: string) {
  return `${siteUrl}${pathname === "/" ? "/" : pathname}`;
}
