import React, { lazy, Suspense, useEffect, useRef, useState } from "react";
import {
  business,
  programs,
  enrollmentSteps,
  questions,
  reviews,
  sources,
} from "./content.js";
import { Icon } from "./ui/icon.jsx";
import { ThemeToggle } from "./ui/theme-toggle.jsx";
import { Button } from "./components/ui/button.jsx";
import { FeatureListShowcase } from "./components/ui/feature-list-showcase.jsx";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./components/ui/accordion.jsx";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "./components/ui/dialog.jsx";
import { Input } from "./components/ui/input.jsx";
import { Label } from "./components/ui/label.jsx";
import { Textarea } from "./components/ui/textarea.jsx";
import { ToggleGroup, ToggleGroupItem } from "./components/ui/toggle-group.jsx";

const TourViewer = lazy(() => import("./tour-viewer.jsx"));
const courses = programs.slice(0, 4);
const navigation = [
  { href: "#belgeler", label: "SRC eğitimleri" },
  { href: "#sanal-tur", label: "Kursu tanıyın" },
  { href: "#yorumlar", label: "Yorumlar" },
  { href: "#iletisim", label: "İletişim" },
];

function ExternalLink({ children, ...props }) {
  return (
    <a target="_blank" rel="noreferrer" {...props}>
      {children}
    </a>
  );
}
function Brand() {
  return (
    <a
      className="brand"
      href="#anasayfa"
      aria-label="Aksiyon SRC Kursu ana sayfa"
    >
      <img
        src="/images/aksiyon-src-logo.webp"
        width="162"
        height="66"
        alt="Aksiyon SRC Kursu"
      />
    </a>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const destination = useRef(null);
  useEffect(() => {
    const sync = () => setScrolled(window.scrollY > 32);
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    return () => window.removeEventListener("scroll", sync);
  }, []);
  function focusDestination(event) {
    const href = destination.current;
    if (!href) return;
    destination.current = null;
    const target = document.getElementById(href.slice(1));
    if (!target) return;
    event.preventDefault();
    window.history.pushState(null, "", href);
    target.focus({ preventScroll: true });
    target.scrollIntoView();
  }
  return (
    <header className="site-header" data-scrolled={scrolled}>
      <div className="page-width header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Ana menü">
          {navigation.map((item) => (
            <a href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <ThemeToggle />
          <Button
            asChild
            className="header-call hidden h-11 min-[521px]:inline-flex"
          >
            <a href={business.phoneHref}>
              <Icon name="phone" />
              Kursu ara
            </a>
          </Button>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button
                className="menu-trigger size-11 min-[1000px]:hidden"
                variant="outline"
                size="icon"
                aria-label="Menüyü aç"
              >
                <Icon name="menu-2" size={22} />
              </Button>
            </DialogTrigger>
            <DialogContent
              className="mobile-menu"
              onCloseAutoFocus={focusDestination}
            >
              <DialogTitle>Aksiyon SRC Kursu</DialogTitle>
              <DialogDescription>
                Çanakkale Merkez, Troya Caddesi.
              </DialogDescription>
              <nav aria-label="Mobil ana menü">
                {navigation.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(event) => {
                      event.preventDefault();
                      destination.current = item.href;
                      setOpen(false);
                    }}
                  >
                    {item.label}
                    <Icon name="arrow-up-right" />
                  </a>
                ))}
              </nav>
              <Button asChild>
                <a href={business.phoneHref}>
                  <Icon name="phone" />
                  {business.phone}
                </a>
              </Button>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section
      id="anasayfa"
      className="hero"
      aria-labelledby="hero-heading"
      tabIndex={-1}
    >
      <picture className="hero-photograph">
        <source
          media="(max-width: 640px)"
          srcSet="/images/src-karayolu-small.webp"
        />
        <img
          src="/images/src-karayolu.webp"
          width="1400"
          height="928"
          alt="Dağların arasından geçen kara yolunda bir yük taşıma aracı"
          fetchPriority="high"
        />
      </picture>
      <div className="hero-shade" />
      <div className="page-width hero-layout">
        <div className="hero-copy">
          <h1 id="hero-heading">
            SRC belgenize
            <br />
            güvenle hazırlanın.
          </h1>
          <p>
            Yolcu ve yük taşımacılığında bir sonraki adımınız.
            <br className="desktop-break" /> SRC 1, 2, 3 ve 4 eğitimleri için
            Çanakkale’deyiz.
          </p>
          <div className="hero-actions">
            <Button asChild size="lg" className="h-12 px-6">
              <a href="#belgeler">
                Eğitimleri incele
                <Icon name="arrow-down-right" />
              </a>
            </Button>
            <ExternalLink
              className="hero-whatsapp"
              href={business.whatsappHref}
            >
              WhatsApp’tan yazın
              <Icon name="arrow-up-right" size={18} />
            </ExternalLink>
          </div>
        </div>
        <div className="hero-bottom">
          <p>
            Çanakkale Merkez<span>Barbaros, Troya Cd. 29/B</span>
          </p>
          <a href="#sanal-tur">
            Kursu tanıyın
            <Icon name="arrow-down-right" size={20} />
          </a>
        </div>
      </div>
    </section>
  );
}

function Programs({ onSelect }) {
  return (
    <section
      id="belgeler"
      className="section"
      tabIndex={-1}
      aria-labelledby="programs-heading"
    >
      <div className="page-width">
        <div className="section-heading">
          <h2 id="programs-heading">
            Yaptığınız işe
            <br />
            uygun SRC.
          </h2>
          <p>
            Belge türünü, yapacağınız taşımacılığa ve sefer bölgenize göre
            seçin.
          </p>
        </div>
        <FeatureListShowcase items={courses} onSelect={onSelect} />
        <div className="course-help">
          <p>Hangi belgeyi alacağınızdan emin değil misiniz?</p>
          <a href={business.phoneHref} className="inline-link">
            Birlikte netleştirelim
            <Icon name="arrow-up-right" size={17} />
          </a>
          <ExternalLink href={sources.waiver} className="muted-link">
            Muafiyet koşulları
            <Icon name="external-link" size={15} />
          </ExternalLink>
        </div>
      </div>
    </section>
  );
}

function Tour() {
  return (
    <section
      id="sanal-tur"
      className="section section-tonal"
      aria-labelledby="tour-heading"
      tabIndex={-1}
    >
      <div className="page-width tour-layout">
        <div className="tour-copy">
          <h2 id="tour-heading">
            İçeriye bir
            <br />
            göz atın.
          </h2>
          <p>
            Gerçek kurs fotoğrafları eklendiğinde bu alandan mekânı çevrim içi
            gezebileceksiniz. Şimdilik örnek boş odayı farklı açılardan
            inceleyebilirsiniz.
          </p>
          <p className="tour-demo-note">
            Bu görünüm bir demodur; kursun gerçek iç mekânını göstermez.
          </p>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" size="lg" className="h-12">
                <Icon name="box" size={20} />
                3D demoyu aç
              </Button>
            </DialogTrigger>
            <DialogContent className="tour-dialog sm:max-w-[760px]">
              <DialogTitle>Örnek boş oda</DialogTitle>
              <DialogDescription>
                Görünümü döndürmek için sürükleyin veya açı düğmelerini
                kullanın. Gerçek kurs turu, mekân çekimleri geldiğinde
                eklenecek.
              </DialogDescription>
              <Suspense
                fallback={
                  <div className="tour-loading" role="status">
                    3D görünüm yükleniyor…
                  </div>
                }
              >
                <TourViewer />
              </Suspense>
            </DialogContent>
          </Dialog>
        </div>
        <figure className="tour-preview">
          <img
            src="/images/tur-demo.webp"
            width="760"
            height="570"
            alt="İki duvarı, penceresi ve ahşap zemini olan örnek boş odanın 3D modeli"
            loading="lazy"
          />
          <figcaption>Sanal tur önizlemesi</figcaption>
        </figure>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section
      id="surec"
      className="section"
      aria-labelledby="process-heading"
      tabIndex={-1}
    >
      <div className="page-width process-layout">
        <div>
          <h2 id="process-heading">
            İlk görüşmeden
            <br />
            sınav gününe.
          </h2>
          <p className="section-intro">
            Kayıt, eğitim ve sınav hazırlığı. Sürecin her adımında ne
            yapacağınızı bilerek ilerleyin.
          </p>
        </div>
        <ol className="process-list">
          {enrollmentSteps.map((step) => (
            <li key={step.number}>
              <span className="process-number" aria-hidden="true">
                {step.number}
              </span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section
      id="yorumlar"
      className="section reviews-section"
      aria-labelledby="reviews-heading"
      tabIndex={-1}
    >
      <div className="page-width">
        <div className="section-heading">
          <h2 id="reviews-heading">
            Kursiyerlerin
            <br />
            deneyimi.
          </h2>
          <div className="review-score">
            <p>
              <strong>{business.score}</strong>
              <span>/ 5 · {business.reviewCount} değerlendirme</span>
            </p>
            <ExternalLink href={business.googleMaps} className="inline-link">
              Google Haritalar’da görün
              <Icon name="arrow-up-right" size={17} />
            </ExternalLink>
          </div>
        </div>
        <div className="reviews-layout">
          {reviews.map((review) => (
            <figure key={review.name} className="review">
              <blockquote>“{review.quote}”</blockquote>
              <figcaption>
                <strong>{review.name}</strong>
                <span>Google Haritalar yorumu</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="source-note">
          Puan, yorum sayısı ve alıntılar paylaşılan Google Haritalar kaydına
          aittir; güncel değerlendirmeleri Haritalar’dan inceleyebilirsiniz.
        </p>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section
      id="sss"
      className="section"
      aria-labelledby="faq-heading"
      tabIndex={-1}
    >
      <div className="page-width faq-layout">
        <div>
          <h2 id="faq-heading">
            Aklınızdaki
            <br />
            sorular.
          </h2>
          <p className="section-intro">
            Başvuruya dair temel bilgiler. Güncel ücret ve dönem takvimi için
            bize ulaşın.
          </p>
        </div>
        <Accordion type="single" collapsible className="faq-list">
          {questions.map((question, index) => (
            <AccordionItem key={question.title} value={String(index)}>
              <AccordionTrigger className="text-base py-6">
                {question.title}
              </AccordionTrigger>
              <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                <p>{question.answer}</p>
                {question.link && (
                  <a
                    href={question.link.href}
                    target={
                      question.link.href.startsWith("https:")
                        ? "_blank"
                        : undefined
                    }
                    rel="noreferrer"
                    className="inline-link faq-source"
                  >
                    {question.link.label}
                    <Icon name="arrow-up-right" size={16} />
                  </a>
                )}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

// Tailark Contact Form (Meschac Irung), fetched through 21st MCP 4741.
// Uses the source's Label/Input/Textarea/Button form composition and spacing.
function Contact({ scope, onScopeChange }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const topic = scope === "Danışmak istiyorum" ? "SRC belgesi seçimi" : scope;
  const message = [
    `Merhaba, Aksiyon SRC Kursu'ndan ${topic} hakkında bilgi almak istiyorum.`,
    name.trim() && `Ad Soyad: ${name.trim()}`,
    phone.trim() && `Telefon: ${phone.trim()}`,
    notes.trim() && `Sorum: ${notes.trim()}`,
  ]
    .filter(Boolean)
    .join("\n");
  const whatsapp = `${business.whatsappHref}?text=${encodeURIComponent(message)}`;
  const email = `mailto:${business.email}?subject=${encodeURIComponent(`${topic} bilgi talebi`)}&body=${encodeURIComponent(message)}`;
  function submit(event) {
    event.preventDefault();
    window.open(whatsapp, "_blank", "noopener,noreferrer");
  }
  return (
    <section
      id="iletisim"
      className="section section-tonal"
      tabIndex={-1}
      aria-labelledby="contact-heading"
    >
      <div className="page-width contact-layout">
        <div className="contact-details">
          <h2 id="contact-heading">
            Bir telefonla
            <br />
            başlayalım.
          </h2>
          <p className="section-intro">
            Belge seçimi, kayıt evrakları ve eğitim tarihleri hakkında
            konuşalım.
          </p>
          <a className="contact-phone" href={business.phoneHref}>
            {business.phone}
          </a>
          <a className="muted-link" href={business.landlineHref}>
            Sabit hat: {business.landline}
          </a>
          <div className="contact-address">
            <p>
              {business.address}
              <br />
              {business.district}
            </p>
            <ExternalLink href={business.directions} className="inline-link">
              Yol tarifi al
              <Icon name="arrow-up-right" size={17} />
            </ExternalLink>
          </div>
          <ExternalLink
            href={business.directions}
            className="contact-map"
            aria-label="Aksiyon SRC Kursu için yol tarifi al"
          >
            <img
              src="/images/konum.webp"
              width="800"
              height="480"
              loading="lazy"
              alt="Çanakkale Barbaros Mahallesi, Troya Caddesi çevresi haritası"
            />
          </ExternalLink>
          <ExternalLink
            className="map-credit"
            href="https://www.openstreetmap.org/copyright"
          >
            © OpenStreetMap
          </ExternalLink>
          <a className="contact-email" href={`mailto:${business.email}`}>
            {business.email}
          </a>
          <ExternalLink className="muted-link" href={business.instagram}>
            Instagram
            <Icon name="brand-instagram" size={17} />
          </ExternalLink>
        </div>
        <form className="contact-form" onSubmit={submit}>
          <h3>Size nasıl yardımcı olalım?</h3>
          <div className="form-field">
            <Label htmlFor="contact-name">Adınız soyadınız</Label>
            <Input
              id="contact-name"
              name="name"
              autoComplete="name"
              placeholder="Adınız soyadınız"
              className="h-12"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="form-field">
            <Label htmlFor="contact-phone">
              Telefonunuz <span className="field-optional">(isteğe bağlı)</span>
            </Label>
            <Input
              id="contact-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="05XX XXX XX XX"
              className="h-12"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
          <div className="form-field">
            <Label id="scope-label">İlgilendiğiniz belge</Label>
            <ToggleGroup
              aria-labelledby="scope-label"
              type="single"
              variant="outline"
              value={scope}
              onValueChange={(value) => {
                if (value) onScopeChange(value);
              }}
              spacing={2}
              className="flex-wrap justify-start"
            >
              {["SRC 1", "SRC 2", "SRC 3", "SRC 4", "Danışmak istiyorum"].map(
                (item) => (
                  <ToggleGroupItem
                    className="h-11 data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
                    key={item}
                    value={item}
                  >
                    {item}
                  </ToggleGroupItem>
                ),
              )}
            </ToggleGroup>
          </div>
          <div className="form-field">
            <Label htmlFor="contact-notes">Sorunuz</Label>
            <Textarea
              id="contact-notes"
              name="message"
              className="min-h-32"
              placeholder="Yapacağınız taşımacılığı veya sormak istediklerinizi yazın."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
          <Button type="submit" size="lg" className="h-12 w-full">
            <Icon name="message" />
            WhatsApp’ta devam et
          </Button>
          <p className="form-note">
            Mesajınız WhatsApp’ta açılır. Göndermeden önce düzenleyebilirsiniz.
          </p>
          <a href={email} className="inline-link email-alternative">
            E-posta ile iletişim kur
            <Icon name="arrow-up-right" size={16} />
          </a>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-width">
        <div className="footer-layout">
          <div>
            <Brand />
            <p>
              Çanakkale’de yolcu ve yük taşımacılığı
              <br />
              için SRC eğitimleri.
            </p>
          </div>
          <nav aria-label="Alt menü">
            <a href="#belgeler">SRC eğitimleri</a>
            <a href="#surec">Kayıt süreci</a>
            <a href="#sss">Sık sorulan sorular</a>
          </nav>
          <nav aria-label="Resmî kaynaklar">
            <ExternalLink href={sources.meb}>MEB kurs programları</ExternalLink>
            <ExternalLink href={sources.edevlet}>
              e-Devlet belge sorgulama
            </ExternalLink>
            <ExternalLink href={business.instagram}>Instagram</ExternalLink>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Aksiyon SRC Kursu</span>
          <span>Barbaros, Çanakkale Merkez</span>
        </div>
      </div>
    </footer>
  );
}
function MobileContact() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("anasayfa");
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(!entry.isIntersecting),
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);
  return (
    <nav
      className="mobile-contact"
      aria-label="Hızlı iletişim"
      data-visible={visible}
      inert={!visible}
    >
      <Button asChild className="h-11">
        <a href={business.phoneHref}>
          <Icon name="phone" />
          Kursu ara
        </a>
      </Button>
      <Button asChild variant="outline" className="h-11">
        <ExternalLink href={business.whatsappHref}>
          <Icon name="message" />
          WhatsApp
        </ExternalLink>
      </Button>
    </nav>
  );
}
export default function App() {
  const [scope, setScope] = useState("Danışmak istiyorum");
  return (
    <>
      <a className="skip-link" href="#icerik">
        İçeriğe geç
      </a>
      <Header />
      <main id="icerik" tabIndex={-1}>
        <Hero />
        <Programs onSelect={setScope} />
        <Tour />
        <Process />
        <Reviews />
        <FAQ />
        <Contact scope={scope} onScopeChange={setScope} />
      </main>
      <Footer />
      <MobileContact />
    </>
  );
}
