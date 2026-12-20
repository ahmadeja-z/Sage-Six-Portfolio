import Link from "next/link";
import { LocalService, serviceMetadata } from "@/components/LocalService";

const offer = {
  name: "Web design", location: "Woking", path: "/web-design-woking",
  description: "Our Woking team designs mobile-friendly websites that show customers where you work, what you offer and how to book or request a quote.",
  action: "Discuss a website design", service: "website-development",
} as const;

export const metadata = serviceMetadata(offer);

export default function Woking() {
  return (
    <LocalService offer={offer}>
      <section>
        <h2>What should a customer see first?</h2>
        <div>
          <p>Imagine a homeowner in Horsell looking for someone to fit blinds. Before they share a phone number, they want to know whether you visit their postcode, who takes the measurements and whether fitting is included.</p>
          <p>We put those answers alongside a photograph of a finished installation and a clear way to request a visit. The first form can ask for a postcode and a way to get in touch. Exact measurements can wait until the visit.</p>
          <h3>Design around the next step</h3>
          <p>A membership organisation has a different priority. For the <Link href="/work/leicester-medical-society">Leicester Medical Society</Link>, visitors need to browse events while members need to reserve places. Giving each audience a clear route helps both find what they came for.</p>
        </div>
      </section>
      <section>
        <h2>Can we keep the website you have?</h2>
        <div>
          <p>If customers already find your pages but leave before getting in touch, we can start with the busiest service page and test its form on a phone. If customers rarely find you, a <Link href="/seo">local SEO review</Link> can help pinpoint the problem first.</p>
          <p>For a full redesign, we map existing pages to the new structure, preserve useful URLs and check enquiries after launch. If your quote depends on live stock or pricing rules, explore our <Link href="/website-development-surrey">Surrey website development work</Link>.</p>
        </div>
      </section>
    </LocalService>
  );
}
