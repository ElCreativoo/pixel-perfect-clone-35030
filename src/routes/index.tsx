import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowUpRight, ArrowRight, MapPin, Phone, Menu, X, Scissors, Sparkles, Droplets } from "lucide-react";
import { Button } from "@/components/ui/button";
import { salon, salonOpeningHours } from "@/lib/salon";
import { salonPrices, salonPriceGroups, featuredSalonPrice } from "@/lib/salon-prices";
import logoNavigation from "@/assets/glanz-logo-anthracite.webp.asset.json";
import logoFooter from "@/assets/glanz-logo-gold.webp.asset.json";
import hero from "@/assets/glanz-barber-craft.jpg.asset.json";
import classicHaircuts from "@/assets/glanz-classic-haircuts.png.asset.json";
import beardStyles from "@/assets/glanz-beard-styles-aligned.png.asset.json";
import { SalonFilm } from "@/components/salon-film";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Coiffeur GLANZ St. Moritz | Herrencoiffeur & Haarkunst" },
    { name: "description", content: "Coiffeur GLANZ in St. Moritz: exklusiver Herrencoiffeur mit präzisen Schnitten, Bartpflege, Farbe und Styling. Besuchen Sie uns an der Via dal Bagen 52." },
    { property: "og:title", content: "Coiffeur GLANZ | Herrencoiffeur in St. Moritz" },
    { property: "og:description", content: "Haarkunst exklusiv für Herren: Schnitte, Bart und Farbe in St. Moritz. Coiffeur GLANZ, Via dal Bagen 52." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

const copy = {
  de: {
    nav: ["Über uns", "Leistungen", "Kontakt"], navBooking: "Termin buchen", booking: "Termin anfragen", location: "HERRENCOIFFEUR IM HERZEN DES ENGADINS",
    title: "Coiffeur GLANZ", subtitle: "Der Auftritt in", italic: "seiner besten Form.",
    intro: "Exklusive Haarkunst für den Herrn: präzise Schnitte, gepflegte Bärte und zeitlose Eleganz im Herzen von St. Moritz.", discover: "Leistungen entdecken", scroll: "ENTDECKEN",
    ribbon: ["Nur für Herren", "Präzise Schnitte", "Alpine Eleganz"],
    aboutLabel: "DAS GLANZ ERLEBNIS", aboutTitle: "Ein Moment für Sie.", aboutItalic: "Ein Glanz, der bleibt.",
    about: "Wahre Klasse zeigt sich im Detail. Ein Schnitt, der zu Ihnen passt. Ein Bart, der gepflegt ist. Und das gute Gefühl, ganz bei sich anzukommen.",
    aboutMore: "Bei Coiffeur GLANZ sind Herren in besten Händen. Mit Feingefühl, handwerklicher Sorgfalt und einem Blick für das Besondere widmen wir uns Ihrem individuellen Look – ruhig, persönlich und mit Liebe zum Detail.",
    filmCaption: "Schnitt · Stil · Ritual", playFilm: "Film abspielen", pauseFilm: "Film pausieren",
    servicesLabel: "SCHNITT. BART. CHARAKTER.", servicesTitle: "Haarkunst für", servicesItalic: "den Herrn.",
    services: [
      { title: "Herrenschnitt", description: "Präzise Schnitte mit klarer Form, natürlicher Bewegung und einem Look, der Ihre Persönlichkeit unterstreicht.", detail: "Individuell. Zeitlos. Sie." },
      { title: "Bart & Pflege", description: "Vom sauberen Konturschnitt bis zum gepflegten Vollbart – abgestimmt auf Ihren Typ und Ihren Alltag.", detail: "Klare Kanten. Natürlicher Glanz." },
      { title: "Farbe & Beratung", description: "Dezente Grau-Abdeckung, gesunde Haarfarben und auf Ihr Haar abgestimmte Pflege für ein rundum gutes Gefühl.", detail: "Persönlich. Achtsam. Bis ins Detail." },
    ],
    contactLabel: "WIR FREUEN UNS AUF SIE", contactTitle: "Ihr nächster", contactItalic: "Glanzmoment.", contactText: "Ein neuer Look beginnt mit einem persönlichen Gespräch. Besuchen Sie uns in St. Moritz – exklusiv für Herren.", address: "UNSER STANDORT", directions: "Route planen", appointment: "TERMINE", appointmentText: "Persönliche Terminanfragen direkt im Salon.", hours: "Öffnungszeiten", closed: "Geschlossen", contactFilmLabel: "GLANZ MOMENTE", contactFilmTitle: "Der letzte Schliff.", contactFilmCaption: "Sitz · Stil · Auftritt", footer: "Haarkunst. Klasse. St. Moritz.", top: "Nach oben",
  },
  en: {
    nav: ["About us", "Services", "Contact"], navBooking: "Book an appointment", booking: "Appointment enquiry", location: "MEN'S HAIRDRESSER IN THE HEART OF THE ENGADIN",
    title: "Coiffeur GLANZ", subtitle: "Presence in its", italic: "finest form.",
    intro: "Exclusive hair artistry for men: precision cuts, groomed beards and timeless elegance in the heart of St. Moritz.", discover: "Explore services", scroll: "DISCOVER",
    ribbon: ["Exclusively for men", "Precision cuts", "Alpine Luxury"],
    aboutLabel: "THE GLANZ EXPERIENCE", aboutTitle: "A moment for you.", aboutItalic: "A glow that stays.",
    about: "True class shows in the details. A cut that suits you. A beard that is well kept. And the wonderful feeling of being entirely yourself.",
    aboutMore: "At Coiffeur GLANZ, men are in the best of hands. With sensitivity, craftsmanship and an eye for the extraordinary, we dedicate ourselves to your individual look – calmly, personally and with attention to detail.",
    filmCaption: "Cut · Style · Ritual", playFilm: "Play film", pauseFilm: "Pause film",
    servicesLabel: "CUT. BEARD. CHARACTER.", servicesTitle: "Hair artistry for", servicesItalic: "the modern man.",
    services: [
      { title: "Men's Cut", description: "Precision cuts with clean shapes, natural movement and a look that highlights your personality.", detail: "Individual. Timeless. You." },
      { title: "Beard & Care", description: "From a crisp contour trim to a well-kept full beard – tailored to your type and your everyday.", detail: "Sharp lines. Natural shine." },
      { title: "Colour & Consultation", description: "Subtle grey coverage, healthy colour and care tailored to your hair for a wonderful feeling.", detail: "Personal. Mindful. Every detail." },
    ],
    contactLabel: "WE LOOK FORWARD TO WELCOMING YOU", contactTitle: "Your next", contactItalic: "moment to shine.", contactText: "A new look starts with a personal conversation. Visit us in St. Moritz – exclusively for men.", address: "OUR LOCATION", directions: "Get directions", appointment: "APPOINTMENTS", appointmentText: "Enquire about an appointment in person at the salon.", hours: "Opening hours", closed: "Closed", contactFilmLabel: "GLANZ MOMENTS", contactFilmTitle: "The final touch.", contactFilmCaption: "Fit · Style · Presence", footer: "Hair artistry. Class. St. Moritz.", top: "Back to top",
  },
};
const links = ["#about", "#services", "#contact"];
const icons = [Scissors, Droplets, Sparkles];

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
            <img src={logoNavigation.url} alt="Coiffeur GLANZ St. Moritz" width={1731} height={439} className="h-9 w-auto sm:h-11 md:h-14" />
          </a>
          <nav aria-label="Hauptnavigation" className="hidden items-center gap-7 lg:flex">
            {links.map((href, i) => <a key={href} href={href} className="nav-link">{t.nav[i]}</a>)}
          </nav>
          <div className="flex shrink-0 items-center gap-1 sm:gap-3 md:gap-5">
            <div className="flex items-center gap-0 sm:gap-1" aria-label="Sprache">
              <Button size="sm" variant="ghost" aria-pressed={language === "de"} onClick={() => setLanguage("de")} className={"px-2 sm:px-3 " + (language === "de" ? "text-foreground" : "text-muted-foreground")}>DE</Button>
              <span className="text-border">/</span>
              <Button size="sm" variant="ghost" aria-pressed={language === "en"} onClick={() => setLanguage("en")} className={"px-2 sm:px-3 " + (language === "en" ? "text-foreground" : "text-muted-foreground")}>EN</Button>
            </div>
            <Button asChild className="hidden h-11 rounded-none px-5 md:inline-flex"><a href="#contact">{t.navBooking}<ArrowUpRight /></a></Button>
            <Button variant="ghost" size="icon" className="lg:hidden" aria-label={menuOpen ? "Menü schliessen" : "Menü öffnen"} aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button>
          </div>
        </div>
        {menuOpen && <nav id="mobile-menu" aria-label="Mobile Navigation" className="border-t border-border bg-background px-6 py-6 lg:hidden">
          {links.map((href, i) => <a key={href} href={href} onClick={closeMenu} className="block border-b border-border py-4 text-foreground">{t.nav[i]}</a>)}
          <Button asChild className="mt-5 h-12 w-full rounded-none"><a href="#contact" onClick={closeMenu}>{t.navBooking}<ArrowUpRight /></a></Button>
        </nav>}
      </header>
      <main>
        <section className="glanz-hero">
          <img src={hero.url} alt={language === "de" ? "Präzise Bartpflege mit der Schere – echte Fotografie des Herrenhandwerks" : "Precision beard trimming with scissors — authentic men's grooming photography"} className="hero-image" fetchPriority="high" />
          <div className="hero-shade" />
          <div className="page-width hero-copy relative z-10 w-full py-16 md:py-20">
            <p className="eyebrow mb-6">{t.location}</p>
            <h1 className="hero-brand">{t.title}<span className="mt-2 block font-sans text-sm font-normal uppercase text-primary">St. Moritz</span></h1>
            <h2 className="hero-headline mt-8">{t.subtitle}<br /><em>{t.italic}</em></h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-secondary-foreground md:text-base">{t.intro}</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Button asChild className="h-12 rounded-none px-6"><a href="#contact">{t.booking}<ArrowUpRight /></a></Button>
              <Button asChild variant="outline" className="h-12 rounded-none border-foreground/30 bg-transparent px-6"><a href="#services">{t.discover}<ArrowRight /></a></Button>
            </div>
          </div>
          <span className="hero-caption">ST. MORITZ · ENGADIN · {language === "de" ? "SCHWEIZ" : "SWITZERLAND"}</span>
        </section>
        <div className="brand-ribbon"><div className="page-width flex flex-wrap items-center justify-center gap-x-12 gap-y-4">{t.ribbon.map(item => <span key={item} className="flex items-center gap-3 text-xs uppercase"><Sparkles className="ribbon-icon size-3" />{item}</span>)}</div></div>
        <section id="about" className="section-space page-width reveal">
          <div className="grid gap-10 md:grid-cols-2 md:gap-20">
            <div><p className="eyebrow">{t.aboutLabel}</p><h2 className="section-title mt-5">{t.aboutTitle}<br /><em>{t.aboutItalic}</em></h2><div className="mt-8 h-px w-16 bg-primary" /></div>
            <div className="md:pt-10"><p className="font-display text-xl leading-relaxed text-foreground md:text-2xl">{t.about}</p><p className="mt-6 text-sm leading-7 text-muted-foreground">{t.aboutMore}</p></div>
          </div>
          <div className="about-film mt-16">
            <SalonFilm title={t.aboutTitle} caption={t.filmCaption} playLabel={t.playFilm} pauseLabel={t.pauseFilm} />
          </div>
        </section>
        <section id="services" className="services-section section-space border-y border-border">
          <div className="page-width reveal">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><p className="eyebrow">{t.servicesLabel}</p><h2 className="section-title mt-5">{t.servicesTitle} <em>{t.servicesItalic}</em></h2></div><span className="font-display text-xl text-muted-foreground">{language === "de" ? "Handwerk mit Klasse." : "Craftsmanship with class."}</span></div>
            <div className="mt-14 grid gap-8 md:grid-cols-3 md:gap-10">{t.services.map((service, i) => { const Icon = icons[i] ?? Scissors; return <article key={service.title} className="service-item"><div className="mb-9 flex items-center justify-between"><Icon className="service-icon size-7" strokeWidth={1} /><span className="font-display text-lg text-muted-foreground">0{i + 1}</span></div><h3 className="font-display text-3xl">{service.title}</h3><p className="mt-4 min-h-20 text-sm leading-7 text-muted-foreground">{service.description}</p><p className="service-detail mt-6 border-t border-border pt-5 text-xs">{service.detail}</p></article>; })}</div>
            <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6">
              <img src={classicHaircuts.url} alt={language === "de" ? "Klassische Herrenfrisuren und präzise Übergänge" : "Classic men's haircuts and precision fades"} width={611} height={375} className="block aspect-[611/375] w-full object-cover" decoding="async" />
              <img src={beardStyles.url} alt={language === "de" ? "Herrenfrisuren und gepflegte Bartstile" : "Men's hairstyles and groomed beard styles"} width={615} height={370} className="block aspect-[611/375] w-full object-cover" decoding="async" />
            </div>
            <div id="prices" className="mt-10 border-t border-border pt-10" aria-labelledby="prices-title">
              <div className="mb-8 flex items-end justify-between gap-4">
                <h3 id="prices-title" className="font-display text-4xl text-foreground">{language === "de" ? "Preisliste" : "Price list"}</h3>
                <span className="eyebrow">CHF</span>
              </div>
              {featuredSalonPrice && <div className="mb-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-y border-primary bg-secondary px-5 py-6 md:px-8">
                <div><p className="eyebrow">{language === "de" ? "Unser Kombi-Angebot" : "Our combination offer"}</p><h4 className="mt-2 font-display text-3xl text-foreground">{featuredSalonPrice[language]}</h4></div>
                <p className="shrink-0 font-display text-3xl tabular-nums text-foreground">CHF {featuredSalonPrice.chf}.–</p>
              </div>}
              <div className="grid items-start gap-x-16 gap-y-10 md:grid-cols-2">
                {salonPriceGroups.map(group => <section key={group.id} aria-labelledby={`prices-${group.id}`}>
                  <h4 id={`prices-${group.id}`} className="font-display text-3xl text-foreground">{group[language]}</h4>
                  <dl className="mt-3">{group.serviceIds.map(id => {
                    const service = salonPrices.find(item => item.id === id);
                    if (!service) return null;
                    return <div key={service.id} className="flex items-baseline justify-between gap-6 border-b border-border py-4"><dt className="min-w-0 text-sm leading-6 text-foreground md:text-base">{service[language]}</dt><dd className="shrink-0 font-display text-2xl tabular-nums text-foreground">{service.chf}.–</dd></div>;
                  })}</dl>
                </section>)}
              </div>
            </div>
          </div>
        </section>
        <section id="contact" className="section-space contact-band border-y border-border">
          <div className="page-width reveal">
            <div className="grid gap-12 md:grid-cols-2 md:gap-20">
            <div><p className="eyebrow">{t.contactLabel}</p><h2 className="section-title mt-5">{t.contactTitle}<br /><em>{t.contactItalic}</em></h2><p className="mt-6 max-w-sm text-sm leading-7 text-muted-foreground">{t.contactText}</p><div className="mt-9 border-t border-border pt-6"><p className="eyebrow">{t.hours}</p><dl className="mt-5">{salonOpeningHours.map(row => <div key={row.de} className="flex items-baseline justify-between gap-6 border-b border-border py-2.5 last:border-b-0"><dt className="text-sm text-secondary-foreground">{row[language]}</dt><dd className="shrink-0 text-sm tabular-nums text-foreground">{row.closed ? t.closed : row.time}</dd></div>)}</dl></div></div>
            <div className="md:pt-3"><p className="eyebrow">{t.address}</p><address className="mt-5 font-display text-2xl not-italic">Coiffeur GLANZ<br />{salon.street}<br />{salon.city}, Schweiz</address><Button asChild variant="outline" className="mt-6 h-12 rounded-none border-primary/40 bg-transparent px-6"><a href={salon.mapsUrl} target="_blank" rel="noreferrer"><MapPin />{t.directions}<ArrowUpRight /></a></Button><div className="mt-9 border-t border-border pt-6"><p className="eyebrow">{t.appointment}</p><p className="mt-3 text-sm text-secondary-foreground">{language === "de" ? "Terminanfragen telefonisch oder direkt im Salon." : "Appointment enquiries by phone or in person at the salon."}</p><Button asChild variant="outline" className="mt-5 h-12 rounded-none border-primary/40 bg-transparent px-6"><a href={salon.phoneUrl}><Phone />{salon.phone}<ArrowUpRight /></a></Button></div></div>
            </div>
            <div className="mt-16 flex flex-col items-center justify-between gap-8 md:flex-row">
              <a href="#top" aria-label="Coiffeur GLANZ"><img src={logoFooter.url} alt="Coiffeur GLANZ St. Moritz" width={1731} height={439} className="h-14 w-auto md:h-16" /></a>
              <Button asChild variant="ghost" className="text-muted-foreground"><a href="#top">{t.top}<ArrowUpRight /></a></Button>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer"><div className="page-width flex flex-col items-center justify-between gap-4 py-6 text-xs text-muted-foreground md:flex-row"><span>© 2026 Coiffeur GLANZ · St. Moritz</span><nav aria-label={language === "de" ? "Rechtliches" : "Legal"} className="flex flex-wrap justify-center gap-6"><Link to="/impressum">{language === "de" ? "Impressum" : "Legal notice"}</Link><Link to="/datenschutz">{language === "de" ? "Datenschutzerklärung" : "Privacy policy"}</Link></nav></div></footer>
    </div>
  );
}
