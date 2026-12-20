import { services } from "@/data/content";
import { enquiryTypes } from "@/lib/site";

export const enquiryServices = [
  ...services.map(({ anchor, title }) => ({ anchor, title })),
  { anchor: "seo", title: "Search engine optimisation (SEO)" },
];

// Only catalogue IDs may enter Google Analytics, never form values or URLs.
export function enquiryFields(service: unknown, enquiryType?: unknown) {
  return {
    service_id: enquiryServices.find(s => s.anchor === service)?.anchor ?? "unspecified",
    enquiry_type: enquiryTypes.find(t => t.id === enquiryType)?.id ?? "unspecified",
  };
}
