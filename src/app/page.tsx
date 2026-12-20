import type { Metadata } from "next";
import { HomePageContent } from "@/components/home/HomePageContent";
import { getPublishedInsights } from "@/data/insights";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "SEO, Web Design & App Development in Woking | Sage Six" },
  description:
    "Woking-based Sage Six builds websites and mobile apps, fixes technical SEO issues and tracks enquiries for UK businesses. See our work or request an SEO review.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "SEO, Web Design & App Development in Woking | Sage Six",
    description:
      "Explore technical SEO, web design and mobile app development from Sage Six in Woking, Surrey.",
    url: siteConfig.url,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO, Web Design & App Development in Woking | Sage Six",
    description:
      "Explore technical SEO, web design and mobile app development from Sage Six in Woking, Surrey.",
  },
};

export default function HomePage() {
  const selectedSlugs = [
    "admin-dashboard-development-guide",
    "flutter-for-business-apps",
    "app-website-maintenance-checklist",
    "flutter-vs-react-native",
  ];
  const articles = selectedSlugs.flatMap((slug) => {
    const article = getPublishedInsights().find((item) => item.slug === slug);
    return article
      ? [
          {
            title: article.title,
            slug: article.slug,
            category: article.category,
          },
        ]
      : [];
  });
  return <HomePageContent articles={articles} />;
}
