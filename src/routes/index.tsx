import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowUpRight, ArrowRight, MapPin, Menu, X, Scissors, Sparkles, Droplets } from "lucide-react";
import { Button } from "@/components/ui/button";
import { salon } from "@/lib/salon";
import logo from "@/assets/coiffeur-glanz-logo.png.asset.json";
import hero from "@/assets/glanz-bob-hero.png.asset.json";
import signature from "@/assets/glanz-signature-hair.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Coiffeur GLANZ St. Moritz | Exklusive Haarkunst" },
    { name: "description", content: "Coiffeur GLANZ in St. Moritz: individuelle Haarkunst, Schnitte, Coloration und Styling. Besuchen Sie uns an der Via dal Bagen 52." },
    { property: "og:title", content: "Coiffeur GLANZ | Haarkunst in St. Moritz" },
    { property: "og:description", content: "Schönheit in ihrer schönsten Form. Entdecken Sie Coiffeur GLANZ an der Via dal Bagen 52 in St. Moritz." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

const copy = {
  de: {
    nav: ["Über uns", "Leistungen", "Signature Hair", "Kontakt"], booking: "Termin anfragen", location: "HAARKUNST IM HERZEN DES ENGADINS",
    title: "Coiffeur GLANZ", subtitle: "Schönheit in ihrer", italic: "schönsten Form.",
    intro: "Exklusive Haarkunst, individuelle Beratung und zeitlose Eleganz im Herzen von St. Moritz.", discover: "Leistungen entdecken", scroll: "ENTDECKEN",
    ribbon: ["Individuelle Beratung", "Zeitlose Eleganz", "Alpine Luxury"],
    aboutLabel: "THE GLANZ EXPERIENCE", aboutTitle: "Ein Moment für Sie.", aboutItalic: "Ein Glanz, der bleibt.",
    about: "Wir glauben, dass wahre Schönheit persönlich ist. Ein Schnitt, der zu Ihnen passt. Eine Farbe, die Sie zum Strahlen bringt. Und das gute Gefühl, ganz bei sich anzukommen.",
    aboutMore: "Bei Coiffeur GLANZ stehen Ihre Wünsche im Mittelpunkt. Mit Feingefühl, handwerklicher Sorgfalt und einem Blick für das Besondere widmen wir uns Ihrem individuellen Look – ruhig, persönlich und mit Liebe zum Detail.",
    servicesLabel: "SCHNITT. FARBE. CHARAKTER.", servicesTitle: "Haarkunst,", servicesItalic: "ganz nach Ihnen.",
    services: [
      { title: "Schnitt & Styling", description: "Klare Formen, natürliche Bewegung und ein Look, der Ihre Persönlichkeit unterstreicht.", detail: "Individuell. Zeitlos. Sie." },
      { title: "Farbe & Glanz", description: "Von sanften Nuancen bis zu ausdrucksstarken Farbwelten – abgestimmt auf Ihren Stil.", detail: "Lebendige Farbe. Natürlicher Glanz." },
      { title: "Pflege & Beratung", description: "Aufmerksame Beratung und auf Ihr Haar abgestimmte Pflege für ein rundum gutes Gefühl.", detail: "Persönlich. Achtsam. Bis ins Detail." },
    ],
    galleryLabel: "SIGNATURE HAIR", galleryTitle: "Die Kunst,", galleryItalic: "Sie strahlen zu lassen.", galleryText: "Inspiration für Ihren nächsten Look. Sanfte Bewegung, ausdrucksstarke Nuancen und die Schönheit gesunden Haares.", imageLabel: "Schnitt · Coloration · Styling", inspiration: "Stil-Inspirationen",
    contactLabel: "WIR FREUEN UNS AUF SIE", contactTitle: "Ihr nächster", contactItalic: "Glanzmoment.", contactText: "Ein neuer Look beginnt mit einem persönlichen Gespräch. Besuchen Sie uns in St. Moritz.", address: "UNSER STANDORT", directions: "Route planen", appointment: "TERMINE", appointmentText: "Persönliche Terminanfragen direkt im Salon.", hours: "Öffnungszeiten werden in Kürze ergänzt.", footer: "Haarkunst. Schönheit. St. Moritz.", top: "Nach oben",
  },
  en: {
    nav: ["About us", "Services", "Signature Hair", "Contact"], booking: "Appointment enquiry", location: "HAIR ARTISTRY IN THE HEART OF THE ENGADIN",
    title: "Coiffeur GLANZ", subtitle: "Beauty in its", italic: "finest form.",
    intro: "Exclusive hair artistry, individual advice and timeless elegance in the heart of St. Moritz.", discover: "Explore services", scroll: "DISCOVER",
    ribbon: ["Individual consultation", "Timeless elegance", "Alpine Luxury"],
    aboutLabel: "THE GLANZ EXPERIENCE", aboutTitle: "A moment for you.", aboutItalic: "A glow that stays.",
    about: "We believe true beauty is personal. A cut that suits you. A colour that lets you shine. And the wonderful feeling of being entirely yourself.",
    aboutMore: "At Coiffeur GLANZ, your wishes take centre stage. With sensitivity, craftsmanship and an eye for the extraordinary, we dedicate ourselves to your individual look – calmly, personally and with attention to detail.",
    servicesLabel: "CUT. COLOUR. CHARACTER.", servicesTitle: "Hair artistry,", servicesItalic: "all about you.",
    services: [
      { title: "Cut & Styling", description: "Clean shapes, natural movement and a look that highlights your personality.", detail: "Individual. Timeless. You." },
      { title: "Colour & Shine", description: "From subtle shades to expressive colour – tailored to your own style.", detail: "Vibrant colour. Natural shine." },
      { title: "Care & Consultation", description: "Thoughtful consultation and care tailored to your hair for a wonderful feeling.", detail: "Personal. Mindful. Every detail." },
    ],
    galleryLabel: "SIGNATURE HAIR", galleryTitle: "The art of", galleryItalic: "making you shine.", galleryText: "Inspiration for your next look. Gentle movement, expressive shades and the beauty of healthy hair.", imageLabel: "Cut · Colour · Styling", inspiration: "Style inspiration",
    contactLabel: "WE LOOK FORWARD TO WELCOMING YOU", contactTitle: "Your next", contactItalic: "moment to shine.", contactText: "A new look starts with a personal conversation. Visit us in St. Moritz.", address: "OUR LOCATION", directions: "Get directions", appointment: "APPOINTMENTS", appointmentText: "Enquire about an appointment in person at the salon.", hours: "Opening hours will be added shortly.", footer: "Hair artistry. Beauty. St. Moritz.", top: "Back to top",
  },
};
const links = ["#about", "#services", "#gallery", "#contact"];
const icons = [Scissors, Sparkles, Droplets];

function Index() {
  const [language, setLanguage] = useState<"de" | "en">("de");
  const [menuOpen, setMenuOpen] = useState(false);
  const t = copy[language];
  useEffect(() => { document.documentElement.lang = language; }, [language]);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("revealed"); observer.unobserve(entry.target); } });
    }, { threshold: 0.08 });
    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  const closeMenu = () => setMenuOpen(false);
  return (
    <div id="top">
      <header className="site-header">
        <div className="page-width flex h-24 items-center justify-between gap-4">
          <a href="#top" onClick={closeMenu} aria-label="Coiffeur GLANZ – Startseite" className="shrink-0">
            <img src={logo.url} alt="Coiffeur GLANZ St. Moritz" className="h-[72px] w-36 object-contain md:h-20 md:w-44" />
          </a>
          <nav aria-label="Hauptnavigation" className="hidden items-center gap-7 lg:flex">
            {links.map((href, i) => <a key={href} href={href} className="nav-link">{t.nav[i]}</a>)}
          </nav>
          <div className="flex items-center gap-3 md:gap-5">
            <div className="flex items-center gap-1" aria-label="Sprache">
              <Button size="sm" variant="ghost" aria-pressed={language === "de"} onClick={() => setLanguage("de")} className={language === "de" ? "text-primary" : "text-muted-foreground"}>DE</Button>
              <span className="text-border">/</span>
              <Button size="sm" variant="ghost" aria-pressed={language === "en"} onClick={() => setLanguage("en")} className={language === "en" ? "text-primary" : "text-muted-foreground"}>EN</Button>
            </div>
            <Button asChild className="hidden h-11 rounded-none px-5 md:inline-flex"><a href="#contact">{t.booking}<ArrowUpRight /></a></Button>
            <Button variant="ghost" size="icon" className="lg:hidden" aria-label={menuOpen ? "Menü schliessen" : "Menü öffnen"} aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button>
          </div>
        </div>
        {menuOpen && <nav id="mobile-menu" aria-label="Mobile Navigation" className="border-t border-border bg-background px-6 py-6 lg:hidden">
          {links.map((href, i) => <a key={href} href={href} onClick={closeMenu} className="block border-b border-border py-4 text-foreground">{t.nav[i]}</a>)}
          <Button asChild className="mt-5 h-12 w-full rounded-none"><a href="#contact" onClick={closeMenu}>{t.booking}<ArrowUpRight /></a></Button>
        </nav>}
      </header>
      <main>
        <section className="glanz-hero">
          <img src={hero.url} alt={language === "de" ? "Präziser Bob mit natürlichen karamellfarbenen Highlights – Haarinspiration für Coiffeur GLANZ" : "Precision bob with natural caramel highlights – hair inspiration for Coiffeur GLANZ"} className="hero-image" fetchPriority="high" />
          <div className="hero-shade" />
          <div className="page-width relative z-10 w-full py-16 md:py-20">
            <p className="eyebrow mb-6">{t.location}</p>
            <h1 className="hero-brand">{t.title}<span className="mt-2 block font-sans text-sm font-normal uppercase text-primary">St. Moritz</span></h1>
            <h2 className="hero-headline mt-8">{t.subtitle}<br /><em>{t.italic}</em></h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-secondary-foreground md:text-base">{t.intro}</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Button asChild className="h-12 rounded-none px-6"><a href="#contact">{t.booking}<ArrowUpRight /></a></Button>
              <Button asChild variant="outline" className="h-12 rounded-none border-foreground/30 bg-transparent px-6"><a href="#services">{t.discover}<ArrowRight /></a></Button>
            </div>
          </div>
          <span className="hero-caption">ST. MORITZ · ENGADIN · SWITZERLAND</span>
        </section>
        <div className="brand-ribbon"><div className="page-width flex flex-wrap items-center justify-center gap-x-12 gap-y-4">{t.ribbon.map(item => <span key={item} className="flex items-center gap-3 text-xs uppercase"><Sparkles className="size-3 text-primary" />{item}</span>)}</div></div>
        <section id="about" className="section-space page-width reveal">
          <div className="grid gap-10 md:grid-cols-2 md:gap-20">
            <div><p className="eyebrow">{t.aboutLabel}</p><h2 className="section-title mt-5">{t.aboutTitle}<br /><em>{t.aboutItalic}</em></h2><div className="mt-8 h-px w-16 bg-primary" /></div>
            <div className="md:pt-10"><p className="font-display text-2xl leading-relaxed text-foreground">{t.about}</p><p className="mt-6 text-sm leading-7 text-muted-foreground">{t.aboutMore}</p></div>
          </div>
        </section>
        <section id="services" className="section-space border-y border-border bg-secondary">
          <div className="page-width reveal">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><p className="eyebrow">{t.servicesLabel}</p><h2 className="section-title mt-5">{t.servicesTitle} <em>{t.servicesItalic}</em></h2></div><span className="font-display text-xl text-muted-foreground">L’art du cheveu.</span></div>
            <div className="mt-14 grid gap-8 md:grid-cols-3 md:gap-10">{t.services.map((service, i) => { const Icon = icons[i] ?? Scissors; return <article key={service.title} className="service-item"><div className="mb-9 flex items-center justify-between"><Icon className="size-7 text-primary" strokeWidth={1} /><span className="font-display text-lg text-muted-foreground">0{i + 1}</span></div><h3 className="font-display text-3xl">{service.title}</h3><p className="mt-4 min-h-20 text-sm leading-7 text-muted-foreground">{service.description}</p><p className="mt-6 border-t border-border pt-5 text-xs text-primary">{service.detail}</p></article>; })}</div>
          </div>
        </section>
        <section id="gallery" className="section-space page-width reveal">
          <div className="mb-10 grid gap-6 md:grid-cols-2 md:items-end"><div><p className="eyebrow">{t.galleryLabel}</p><h2 className="section-title mt-5">{t.galleryTitle}<br /><em>{t.galleryItalic}</em></h2></div><p className="max-w-sm text-sm leading-7 text-muted-foreground md:justify-self-end">{t.galleryText}</p></div>
          <figure><img src={signature.url} alt={t.imageLabel} className="signature-image" loading="lazy" /><figcaption className="mt-4 flex justify-between gap-4 text-xs text-muted-foreground"><span>{t.imageLabel}</span><span>{t.inspiration}</span></figcaption></figure>
        </section>
        <section id="contact" className="section-space contact-band border-y border-border">
          <div className="page-width reveal grid gap-12 md:grid-cols-2 md:gap-20">
            <div><p className="eyebrow">{t.contactLabel}</p><h2 className="section-title mt-5">{t.contactTitle}<br /><em>{t.contactItalic}</em></h2><p className="mt-6 max-w-sm text-sm leading-7 text-muted-foreground">{t.contactText}</p></div>
            <div className="md:pt-3"><p className="eyebrow">{t.address}</p><address className="mt-5 font-display text-2xl not-italic">Coiffeur GLANZ<br />{salon.street}<br />{salon.city}, Schweiz</address><Button asChild variant="outline" className="mt-6 h-12 rounded-none border-primary/40 bg-transparent px-6"><a href={salon.mapsUrl} target="_blank" rel="noreferrer"><MapPin />{t.directions}<ArrowUpRight /></a></Button><div className="mt-9 border-t border-border pt-6"><p className="eyebrow">{t.appointment}</p><p className="mt-3 text-sm text-secondary-foreground">{t.appointmentText}</p><p className="mt-2 text-xs text-muted-foreground">{t.hours}</p></div></div>
          </div>
        </section>
      </main>
      <footer className="page-width py-12"><div className="flex flex-col items-center justify-between gap-8 md:flex-row"><a href="#top" aria-label="Coiffeur GLANZ"><img src={logo.url} alt="Coiffeur GLANZ St. Moritz" className="h-32 w-64 object-contain" loading="lazy" /></a><p className="font-display text-xl text-muted-foreground">{t.footer}</p><Button asChild variant="ghost" className="text-muted-foreground"><a href="#top">{t.top}<ArrowUpRight /></a></Button></div><div className="mt-8 border-t border-border pt-6 text-center text-xs text-muted-foreground md:text-left">© 2026 Coiffeur GLANZ · St. Moritz</div></footer>
    </div>
  );
}
