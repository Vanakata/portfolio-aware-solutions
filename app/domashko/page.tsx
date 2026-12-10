import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { DomashkoContent } from "@/components/DomashkoContent";

// Static metadata stays Bulgarian (the default locale): the locale is resolved
// client-side, so a server-rendered <title> cannot follow the switcher.
export const metadata: Metadata = {
  title: "Домашко за тестери — Aware Solutions",
  description:
    "Свали Домашко за Android или го добави на началния екран на iPhone през Safari.",
};

export default function DomashkoTesters() {
  return (
    <main className="relative min-h-screen">
      <SiteHeader />
      <DomashkoContent />
      <SiteFooter />
    </main>
  );
}
