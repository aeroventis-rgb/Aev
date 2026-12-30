"use client";

import { useEffect } from "react";
import { classifyLeadLink, trackLeadClick, type LeadMethod } from "@/lib/analytics";

const DEDUPE_MS = 1200;
const lastFired = new Map<string, number>();

function estimatorWhatsappReady(form: HTMLFormElement): boolean {
  const company = form.querySelector<HTMLInputElement>("#estimator-company")?.value.trim() ?? "";
  if (company) return false;
  const name = form.querySelector<HTMLInputElement>("#estimator-name")?.value.trim() ?? "";
  const phone = form.querySelector<HTMLInputElement>("#estimator-phone")?.value.trim() ?? "";
  const city = form.querySelector<HTMLSelectElement>("#estimator-city")?.value ?? "";
  const digits = phone.replace(/\D/g, "");
  return name.length >= 2 && name.length <= 120 && digits.length >= 8 && digits.length <= 15 && phone.length <= 30 && Boolean(city);
}

function leadFromAnchor(anchor: HTMLAnchorElement): { method: LeadMethod; href: string } | null {
  const raw = anchor.getAttribute("href") ?? "";
  const method = classifyLeadLink(raw) ?? classifyLeadLink(anchor.href);
  if (!method) return null;
  return { method, href: anchor.href || raw };
}

/**
 * Listens for real clicks on tel: and WhatsApp links anywhere on the site
 * (home, service pages, contact, blog). Opening a page does not count.
 */
export function LeadClickTracking() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.type === "auxclick") {
        if (event.button !== 1) return;
      } else if (event.button !== 0) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;

      const lead = leadFromAnchor(anchor);
      if (!lead) return;

      // Capture runs before the estimator click handler. An invalid or spam
      // estimator WhatsApp click must not count, and a valid one counts once.
      const estimatorForm = anchor.closest("form");
      if (lead.method === "whatsapp" && estimatorForm?.querySelector("#estimator-name")) {
        if (!estimatorWhatsappReady(estimatorForm)) return;
      }

      const key = `${lead.method}|${lead.href}`;
      const now = Date.now();
      const previous = lastFired.get(key);
      if (previous !== undefined && now - previous < DEDUPE_MS) return;
      lastFired.set(key, now);

      const serviceField = document.querySelector<HTMLInputElement>('input[name="originService"]');
      const service = serviceField?.value || window.location.pathname.split("/").filter(Boolean)[1] || "";
      trackLeadClick(lead.method, lead.href, anchor.textContent ?? undefined, {
        page: window.location.pathname,
        service,
      });
    };

    document.addEventListener("click", onClick, true);
    document.addEventListener("auxclick", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("auxclick", onClick, true);
    };
  }, []);

  return null;
}
