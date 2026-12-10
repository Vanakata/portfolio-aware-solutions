import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { DOMASHKO_APK_URL, DOMASHKO_WEB_URL } from "@/lib/domashko";

export const metadata: Metadata = {
  title: "Домашко за тестери — Aware Solutions",
  description:
    "Свали Домашко за Android или го добави на началния екран на iPhone през Safari.",
};

const webHost = DOMASHKO_WEB_URL.replace(/^https?:\/\//, "");

const iphoneSteps = [
  <>
    Отвори{" "}
    <a
      href={DOMASHKO_WEB_URL}
      className="font-semibold text-azure underline underline-offset-2"
    >
      {webHost}
    </a>{" "}
    в <span className="font-semibold">Safari</span>.
  </>,
  <>
    Натисни бутона <span className="font-semibold">„Сподели“</span>{" "}
    (квадратчето със стрелка нагоре).
  </>,
  <>
    Превърти надолу и избери{" "}
    <span className="font-semibold">„Добави към началния екран“</span>.
  </>,
  <>
    Натисни <span className="font-semibold">„Добави“</span> — Домашко се
    появява като икона и се отваря оттам.
  </>,
];

function AndroidButton() {
  const base =
    "inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-base font-semibold sm:w-auto";

  if (!DOMASHKO_APK_URL) {
    return (
      <span
        aria-disabled="true"
        className={`${base} cursor-not-allowed bg-paper-deep text-ink-faint`}
      >
        Свали за Android — скоро
      </span>
    );
  }

  return (
    <a
      href={DOMASHKO_APK_URL}
      className={`${base} bg-ink text-paper transition-opacity hover:opacity-85`}
    >
      Свали за Android (APK)
    </a>
  );
}

const cardClass =
  "rounded-[var(--radius-card)] bg-surface p-6 shadow-[0_10px_30px_-12px_rgba(44,43,41,0.35)] ring-1 ring-ink/5";

export default function DomashkoTesters() {
  return (
    <main className="relative min-h-screen">
      <SiteHeader />

      <section lang="bg" className="relative z-10 mx-auto max-w-4xl px-6 py-12 sm:py-16">
        <p className="text-[0.7rem] font-bold uppercase tracking-[0.25em] text-amber-deep">
          За тестери
        </p>
        <h1 className="mt-3 font-display font-bold text-5xl tracking-tight text-ink sm:text-6xl">
          Домашко
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft text-balance">
          Домашко е приложение за това, което имаш вкъщи и къде се намира:
          сканираш баркод, слагаш нещото на мястото му и винаги можеш да го
          намериш.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className={cardClass}>
            <h2 className="font-display font-bold text-2xl tracking-tight text-ink">
              Android
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Свали файла и го отвори. Ако телефонът попита дали разрешаваш
              инсталиране от този източник — потвърди.
            </p>
            <div className="mt-6">
              <AndroidButton />
            </div>
          </div>

          <div className={cardClass}>
            <h2 className="font-display font-bold text-2xl tracking-tight text-ink">
              iPhone
            </h2>
            <ol className="mt-4 space-y-3">
              {iphoneSteps.map((step, i) => (
                <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-ink">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-azure text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <p className="mt-10 text-sm text-ink-soft">
          Или го отвори направо в браузъра:{" "}
          <a
            href={DOMASHKO_WEB_URL}
            className="font-semibold text-ink underline underline-offset-2 transition-opacity hover:opacity-70"
          >
            {webHost}
          </a>
        </p>
      </section>

      <SiteFooter />
    </main>
  );
}
