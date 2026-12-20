import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site";
import styles from "./seo.module.css";

const title = "SEO Agency in Woking, Surrey | Sage Six";
const description = "Find out why your website gets impressions but few enquiries. Sage Six provides technical SEO, local search and conversion tracking for businesses in Surrey and across the UK.";
const url = siteConfig.url + "/seo";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/seo" },
  openGraph: { title, description, url, type: "website" },
  twitter: { title, description, card: "summary_large_image" },
};

const service = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Search engine optimisation",
  provider: { "@id": siteConfig.url + "/#organization" },
  areaServed: ["Woking", "Surrey", "United Kingdom"],
  description,
  url,
};

export default function SeoPage() {
  return (
    <div className="s6 s6-home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }} />
      <article className={styles.page}>
        <header>
          <p className={styles.label}>Woking, Surrey</p>
          <h1>SEO for businesses that rely on local enquiries</h1>
          <p>Which service would you like to sell more of, and where? We start there. Our Woking team checks what people search for, which page they reach and what gets in the way of an enquiry.</p>
          <Link className="s6-button" href="/contact?service=seo">Request an SEO review</Link>
        </header>
        <section>
          <h2>What we check first</h2>
          <div>
            <h3>Can Google find the right page?</h3>
            <p>We compare your sitemap with the pages Google has indexed. We check redirects, duplicate URLs and the preferred address each page declares. Our developers can fix problems in the site itself.</p>
            <h3>Does the page answer a local customer’s question?</h3>
            <p>A customer searching for a service in Woking wants to know if you cover their postcode, what the work involves and how to get a quote. We check those answers on mobile and compare them with your Google Business Profile.</p>
            <h3>Which visits lead to work?</h3>
            <p>We separate phone and email clicks from confirmed form submissions. Your team can then compare those enquiries with quotes and sales to see which services deserve more investment.</p>
          </div>
        </section>
        <section>
          <h2>An example from our own site</h2>
          <div>
            <p>Our app development guides attracted searches comparing Flutter and React Native. Someone choosing a framework may need a technical answer today and a development partner later. Sending every reader straight to a sales form would skip a step.</p>
            <p>For that reader, the useful next step is a <Link href="/insights/mobile-app-development-brief">guide to writing an app brief</Link>. For someone ready to hire, a <Link href="/work/speezu">working example of a delivery platform</Link> helps them assess our experience.</p>
            <p>We use that same distinction in reporting. A popular guide and a service page have different jobs. We track which pages introduce your business and which help a customer get in touch.</p>
          </div>
        </section>
        <section>
          <h2>What to send us</h2>
          <div>
            <p>Share your website address, the service you want to grow and the towns you cover. If enquiries fell after a redesign, include the launch date so we can check for missing pages and lost links.</p>
            <p>Planning a rebuild? Explore <Link href="/web-design-woking">web design in Woking</Link> or <Link href="/website-development-surrey">website development in Surrey</Link> before changing your URLs.</p>
            <Link className="s6-button" href="/contact?service=seo">Discuss your SEO</Link>
          </div>
        </section>
      </article>
    </div>
  );
}
