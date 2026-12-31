"use client";

import { useTranslations } from "next-intl";

export function ProofBand() {
  const t = useTranslations("home");
  const items = [t("proofSince"), t("proofProjects"), t("proofReply"), t("proofLabour"), t("proofZones")];

  return (
    <section aria-label={t("proofLabel")} className="border-y border-[#e6eef6] bg-[#f4f8fc]">
      <ul className="mx-auto flex max-w-[90rem] flex-wrap items-center justify-center gap-x-2 gap-y-2 px-4 py-3 text-center text-sm font-semibold text-brand-navy sm:gap-x-3 sm:px-5 lg:px-8">
        {items.map((item, index) => (
          <li key={item} className="inline-flex items-center gap-2 sm:gap-3">
            {index > 0 ? (
              <span className="text-brand-navy/35" aria-hidden>
                ·
              </span>
            ) : null}
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
