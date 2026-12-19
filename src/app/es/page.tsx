import type { Metadata } from "next";
import "../fr/fr.css";
import { HtmlLang } from "@/components/html-lang";
import { travelL10n } from "@/data/l10n-travel";
import { TravelL10nPage, travelMetadata } from "@/components/l10n-travel-page";

const cfg = travelL10n.es;

export const metadata: Metadata = travelMetadata(cfg);

export default function Page() {
  return (
    <>
      <HtmlLang lang="es" />
      <TravelL10nPage cfg={cfg} />
    </>
  );
}
