import Link from "next/link";
import { LocalService, serviceMetadata } from "@/components/LocalService";

const offer = {
  name: "Website development", location: "Surrey", path: "/website-development-surrey",
  description: "Sage Six builds custom websites, booking systems and customer portals for Surrey businesses that need their website to work with existing software.",
  action: "Discuss a custom build", service: "web-applications",
} as const;

export const metadata = serviceMetadata(offer);

export default function Surrey() {
  return (
    <LocalService offer={offer}>
      <section>
        <h2>Where does your team enter the same details twice?</h2>
        <div>
          <p>Consider a business dispatching installers from Woking to jobs across Surrey. A free hour in Guildford may be too short for a visit in Reigate once travel is included. A booking calendar needs to account for the postcode, job length and the previous appointment.</p>
          <p>We map those rules with the people who use them, agree which calendar holds the booking and test what happens if two people choose the same slot. That gives us a practical first release to scope and price.</p>
        </div>
      </section>
      <section>
        <h2>Build on your existing platform</h2>
        <div>
          <h3>Products made to order</h3>
          <p>For <Link href="/work/durafoam-3d-foam-configurator-shopify">Durafoam’s Shopify store</Link>, a 3D configurator lets customers visualise a custom product. A specialist feature like this can sit alongside an established checkout.</p>
          <h3>Member access and reservations</h3>
          <p>The <Link href="/work/leicester-medical-society">Leicester Medical Society platform</Link> connects public events, member reservations and administration. When planning a portal we define what each user can see, change and cancel before designing screens.</p>
          <p>If the priority is a clearer brochure site, start with our <Link href="/web-design-woking">Woking web design team</Link>. For a migration, we can also plan <Link href="/seo">redirects and search checks</Link> before launch.</p>
        </div>
      </section>
    </LocalService>
  );
}
