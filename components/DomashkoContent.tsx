"use client";

import type { ReactNode } from "react";
import { DOMASHKO_APK_URL, DOMASHKO_WEB_URL } from "@/lib/domashko";
import { useLanguage } from "./LanguageProvider";

const webHost = DOMASHKO_WEB_URL.replace(/^https?:\/\//, "");

/** Renders a dictionary step: `**bold**` and the `{url}` placeholder. */
function renderStep(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\{url\})/).map((part, i) => {
    if (part === "{url}") {
      return (
        <a
          key={i}
          href={DOMASHKO_WEB_URL}
          className="font-semibold text-azure underline underline-offset-2"
        >
          {webHost}
        </a>
      );
    }
    if (part.startsWith("**")) {
      return (
        <span key={i} className="font-semibold">
          {part.slice(2, -2)}
        </span>
      );
    }
    return part;
  });
}

const cardClass =
  "rounded-[var(--radius-card)] bg-surface p-6 shadow-[0_10px_30px_-12px_rgba(44,43,41,0.35)] ring-1 ring-ink/5";

export function DomashkoContent() {
  const { locale, t } = useLanguage();
  const d = t.domashko;

  const base =
    "inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-base font-semibold sm:w-auto";

  return (
    <section
      lang={locale}
      className="relative z-10 mx-auto max-w-4xl px-6 py-12 sm:py-16"
    >
      <p className="text-[0.7rem] font-bold uppercase tracking-[0.25em] text-amber-deep">
        {d.eyebrow}
      </p>
      <h1 className="mt-3 font-display font-bold text-5xl tracking-tight text-ink sm:text-6xl">
        {d.title}
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft text-balance">
        {d.intro}
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className={cardClass}>
          <h2 className="font-display font-bold text-2xl tracking-tight text-ink">
            {d.androidHeading}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            {d.androidBody}
          </p>
          <div className="mt-6">
            {DOMASHKO_APK_URL ? (
              <a
                href={DOMASHKO_APK_URL}
                className={`${base} bg-ink text-paper transition-opacity hover:opacity-85`}
              >
                {d.apkButton}
              </a>
            ) : (
              <span
                aria-disabled="true"
                className={`${base} cursor-not-allowed bg-paper-deep text-ink-faint`}
              >
                {d.apkSoon}
              </span>
            )}
          </div>
        </div>

        <div className={cardClass}>
          <h2 className="font-display font-bold text-2xl tracking-tight text-ink">
            {d.iphoneHeading}
          </h2>
          <ol className="mt-4 space-y-3">
            {d.iphoneSteps.map((step, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-sm leading-relaxed text-ink"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-azure text-xs font-bold text-white">
                  {i + 1}
                </span>
                <span className="pt-0.5">{renderStep(step)}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <p className="mt-10 text-sm text-ink-soft">
        {d.browserPrefix}{" "}
        <a
          href={DOMASHKO_WEB_URL}
          className="font-semibold text-ink underline underline-offset-2 transition-opacity hover:opacity-70"
        >
          {webHost}
        </a>
      </p>
    </section>
  );
}
