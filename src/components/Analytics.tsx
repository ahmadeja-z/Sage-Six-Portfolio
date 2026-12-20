"use client";

import { enquiryFields } from "@/lib/enquiry-services";
import { useEffect, useState } from "react";

const key = "s6-analytics";
const id = "G-1T953KQHJN";
type Choice = "yes" | "no";
type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  "ga-disable-G-1T953KQHJN"?: boolean;
};

function disableAnalytics() {
  (window as AnalyticsWindow)["ga-disable-G-1T953KQHJN"] = true;
  for (const name of ["_ga", "_ga_1T953KQHJN"]) {
    document.cookie = name + "=; Max-Age=0; Path=/; Domain=sagesix.co.uk; Secure";
  }
}

export function Analytics() {
  const [choice, setChoice] = useState<Choice | null>();
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const saved = localStorage.getItem(key);
        setChoice(saved === "yes" || saved === "no" ? saved : null);
      } catch { setChoice(null); }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (choice !== "yes" || location.hostname !== "sagesix.co.uk") return;
    const w = window as AnalyticsWindow;
    w["ga-disable-G-1T953KQHJN"] = false;
    if (!document.getElementById("s6-ga")) {
      w.dataLayer ??= [];
      w.gtag = function () {
        // Google tag expects an arguments object in the queue.
        // eslint-disable-next-line prefer-rest-params
        w.dataLayer!.push(arguments);
      };
      w.gtag("js", new Date());
      w.gtag("config", id, { allow_google_signals: false, allow_ad_personalization_signals: false });
      const script = document.createElement("script");
      script.id = "s6-ga";
      script.async = true;
      script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
      document.head.appendChild(script);
    }
    const lead = (event: Event) => {
      const fields = (event as CustomEvent).detail;
      w.gtag?.("event", "generate_lead", {
        send_to: id, ...enquiryFields(fields?.service_id, fields?.enquiry_type),
      });
    };
    const linkClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (link?.origin === location.origin && link.pathname === "/contact") {
        const service = new URL(link.href).searchParams.get("service");
        w.gtag?.("event", "enquiry_click", { send_to: id, service_id: enquiryFields(service).service_id });
      }
      if (event.target instanceof Element && event.target.closest('a[href^="mailto:"]')) {
        w.gtag?.("event", "email_click", { send_to: id });
      }
    };
    window.addEventListener("s6:lead", lead);
    document.addEventListener("click", linkClick);
    return () => {
      window.removeEventListener("s6:lead", lead);
      document.removeEventListener("click", linkClick);
    };
  }, [choice]);

  function choose(value: Choice) {
    try { localStorage.setItem(key, value); } catch { /* Apply for this visit. */ }
    if (value === "no") disableAnalytics();
    setChoice(value);
    setEditing(false);
  }

  if (choice === undefined) return null;
  return (
    <div className="s6 bg-white px-5 py-3 text-center text-sm">
      {choice && !editing ? (
        <button type="button" className="cursor-pointer underline" onClick={() => setEditing(true)}>Analytics cookies</button>
      ) : (
        <aside aria-label="Analytics cookies" className="fixed bottom-4 left-4 z-[9999] max-w-[min(25rem,calc(100vw-2rem))] rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-lg">
          <p>May we use Google Analytics cookies to see which pages people visit and when they send an enquiry? You can change your choice in the footer.</p>
          <div className="mt-3 flex gap-3">
            {(["no", "yes"] as const).map(value => (
              <button type="button" key={value} onClick={() => choose(value)} className="min-h-11 flex-1 cursor-pointer rounded-full border px-3 font-semibold">
                {value === "yes" ? "Accept" : "Decline"}
              </button>
            ))}
          </div>
        </aside>
      )}
    </div>
  );
}
