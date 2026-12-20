import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site";
import styles from "@/app/seo/seo.module.css";

type Offer = {
  name: string;
  location: string;
  path: string;
  description: string;
  action: string;
  service: "website-development" | "web-applications";
};

export function serviceMetadata({ name, location, path, description }: Offer): Metadata {
  const title = name + " in " + location + " | Sage Six";
  return {
    title: { absolute: title }, description, alternates: { canonical: path },
    openGraph: { title, description, url: siteConfig.url + path, type: "website" },
    twitter: { title, description, card: "summary_large_image" },
  };
}

export function LocalService({ offer, children }: { offer: Offer; children: React.ReactNode }) {
  const { name, location, description, path, action, service } = offer;
  const url = siteConfig.url + path;
  const heading = name + " in " + location;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: heading, serviceType: name, areaServed: location,
        provider: { "@id": siteConfig.url + "/#organization" }, description, url },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url + "/" },
        { "@type": "ListItem", position: 2, name: heading, item: url },
      ] },
    ],
  };
  const cta = <Link className="s6-button" href={"/contact?service=" + service}>{action}</Link>;
  return (
    <div className="s6 s6-home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      <article className={styles.page}>
        <header>
          <p className={styles.label}><Link href="/">Sage Six</Link> / {location}</p>
          <h1>{heading}</h1>
          <p>{description}</p>
          {cta}
        </header>
        {children}
        <section>
          <h2>What to send us</h2>
          <div>
            <p>{location === "Woking"
              ? "Share your site if you have one, the work you want more of and the towns you cover. A question customers often ask before booking is a useful starting point."
              : "Describe one task customers struggle with, the software you use and what your team does manually. Leave out passwords and customer records."}</p>
            {cta}
          </div>
        </section>
      </article>
    </div>
  );
}
