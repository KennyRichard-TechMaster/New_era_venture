export const serviceRoutes: Record<string, string> = {
  "Web Development": "/services/web-development",
  "Mobile App Development": "/services/mobile-app-development",
  "UI/UX Design": "/services/ui-ux-design",
  "Brand & Graphics": "/services/branding",
  "SEO & Growth": "/services/digital-growth",
  "Tech Consulting": "/services/tech-consulting",
  "Social Media Management": "/services/social-media-management",
  "Instagram Account Recovery": "/services/instagram-account-recovery",
  "Videography & Content Production": "/services/videography",
};

export function getServicePath(title: string) {
  return serviceRoutes[title] ?? `/services#${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`;
}
