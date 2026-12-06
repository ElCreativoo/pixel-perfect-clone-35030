import { createFileRoute } from "@tanstack/react-router";
import { LegalLayout } from "@/components/legal-layout";
import { salon } from "@/lib/salon";

export const Route = createFileRoute("/impressum")({
  head: () => ({ meta: [
    { title: "Impressum | Coiffeur GLANZ St. Moritz" },
    { name: "description", content: "Anbieter- und Kontaktangaben für die Website von Coiffeur GLANZ in St. Moritz." },
    { property: "og:title", content: "Impressum | Coiffeur GLANZ" },
    { property: "og:description", content: "Anbieterangaben und Kontakt für Coiffeur GLANZ in St. Moritz." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex" },
  ] }),
  component: Impressum,
});

function Impressum() {
  return <LegalLayout title="Impressum">
    <section><h2 className="font-display text-3xl text-foreground">Anbieter und Kontakt</h2><address className="mt-4 not-italic">{salon.name}<br />{salon.street}<br />{salon.city}, Schweiz</address><p className="mt-4">Telefon: <a href={salon.phoneUrl} className="underline underline-offset-4">{salon.phone}</a></p><p className="mt-4">Vollständiger rechtlicher Betreibername und E-Mail-Adresse: Angaben noch ausstehend.</p></section>
    <section><h2 className="font-display text-3xl text-foreground">Weitere Anbieterangaben</h2><p className="mt-4">Rechtsform, Sitz sowie gegebenenfalls Handelsregister- und Unternehmensidentifikationsnummer sind anhand der tatsächlichen Betreiberangaben zu ergänzen, soweit anwendbar.</p></section>
    <section><h2 className="font-display text-3xl text-foreground">Inhalte und externe Links</h2><p className="mt-4">Wir pflegen die Informationen auf dieser Website mit Sorgfalt. Bei Fragen zu Leistungen und Preisen erreichen Sie uns telefonisch. Externe Links führen zu Angeboten anderer Anbieter; für deren Inhalte sind die jeweiligen Anbieter verantwortlich. Gesetzliche Verantwortlichkeiten bleiben unberührt.</p></section>
  </LegalLayout>;
}