import { afterEach, expect, it, vi } from "vitest";
import { POST } from "@/app/api/leads/route";
import { sendEnquiryMail, sendClientConfirmationMail } from "./mail";
import { submitLead } from "./lead";
import { enquiryFields } from "./enquiry-services";

vi.mock("./mail", () => ({
  sendEnquiryMail: vi.fn(), sendClientConfirmationMail: vi.fn(async () => ({ ok: true })),
}));

const lead = {
  name: "Example Customer", company: "", email: "test@example.invalid", service: "seo",
  enquiryType: "new-project", message: "Review search performance in Woking",
  websiteLink: "https://example.invalid", timing: "", budget: "",
};

function setup() {
  const dispatchEvent = vi.fn();
  vi.stubGlobal("window", { location: { pathname: "/contact" }, dispatchEvent });
  vi.stubGlobal("fetch", (url: string, options: RequestInit) =>
    POST(new Request("https://example.invalid" + url, options)));
  return dispatchEvent;
}
afterEach(() => { vi.unstubAllGlobals(); vi.clearAllMocks(); });

it("passes SEO to the mailbox and emits only service and enquiry IDs once", async () => {
  const dispatch = setup();
  vi.mocked(sendEnquiryMail).mockResolvedValueOnce({ ok: true, id: "example" });
  expect((await submitLead(lead)).ok).toBe(true);
  expect(sendEnquiryMail).toHaveBeenCalledWith(expect.objectContaining({
    text: expect.stringContaining("Search engine optimisation (SEO)"),
  }));
  expect(sendClientConfirmationMail).toHaveBeenCalledOnce();
  expect(dispatch).toHaveBeenCalledOnce();
  expect(dispatch.mock.calls[0][0].type).toBe("s6:lead");
  expect(dispatch.mock.calls[0][0].detail).toEqual({ service_id: "seo", enquiry_type: "new-project" });
});

it("does not treat honeypots, invalid entries or failed deliveries as leads", async () => {
  const dispatch = setup();
  await submitLead({ ...lead, honeypot: "bot" });
  await submitLead({ ...lead, email: "" });
  expect(sendEnquiryMail).not.toHaveBeenCalled();
  vi.mocked(sendEnquiryMail).mockResolvedValueOnce({ ok: false, code: "not_configured" });
  expect((await submitLead(lead)).ok).toBe(false);
  expect(dispatch).not.toHaveBeenCalled();
});

it("discards arbitrary fields before analytics", () => {
  expect(enquiryFields(lead.email, lead.name)).toEqual({
    service_id: "unspecified", enquiry_type: "unspecified",
  });
});
