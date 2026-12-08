import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/glanz-logo-anthracite.webp.asset.json";

export function LegalLayout({ title, children }: { title: string; children: ReactNode }) {
  return <>
    <header className="site-header">
      <div className="page-width flex h-24 items-center justify-between gap-4">
        <Link to="/" aria-label="Coiffeur GLANZ – Startseite"><img src={logo.url} alt="Coiffeur GLANZ St. Moritz" width={1731} height={439} className="h-9 w-auto sm:h-11 md:h-14" /></Link>
        <Button asChild variant="ghost" size="icon"><Link to="/" aria-label="Zur Startseite" title="Zur Startseite"><ArrowLeft /></Link></Button>
      </div>
    </header>
    <main className="page-width section-space">
      <div className="max-w-3xl">
        <p className="eyebrow">Coiffeur GLANZ · St. Moritz</p>
        <h1 className="section-title mt-5">{title}</h1>
        <p className="mt-8 border-l-2 border-primary bg-secondary p-5 text-sm leading-7 text-muted-foreground">Entwurf: Der vollständige rechtliche Betreibername und die E-Mail-Adresse müssen noch ergänzt werden. Vor der Veröffentlichung ist der Text anhand der tatsächlichen Betriebsangaben und der geltenden rechtlichen Anforderungen zu prüfen.</p>
        <div className="legal-copy mt-10 space-y-9 text-sm leading-7 text-muted-foreground">{children}</div>
      </div>
    </main>
    <footer className="site-footer"><div className="page-width flex flex-wrap justify-between gap-4 py-6 text-xs text-muted-foreground"><span>© 2026 Coiffeur GLANZ · St. Moritz</span><nav aria-label="Rechtliches" className="flex gap-6"><Link to="/impressum">Impressum</Link><Link to="/datenschutz">Datenschutzerklärung</Link></nav></div></footer>
  </>;
}