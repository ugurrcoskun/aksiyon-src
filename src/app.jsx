import React, { useEffect, useRef, useState } from "react";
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

const courses = programs.slice(0, 4);
const navigation = [
  { href: "#belgeler", label: "SRC eğitimleri" },
  { href: "#surec", label: "Kayıt süreci" },
  { href: "#yorumlar", label: "Yorumlar" },
  { href: "#sss", label: "Sık sorulan sorular" },
  { href: "#iletisim", label: "İletişim" },
];

function ExternalLink({ children, ...props }) {
  return (
    <a target="_blank" rel="noreferrer" {...props}>
      {children}
    </a>
  );
}
// The original artwork has a black background and is also used on the truck.
// Key out black in the page chrome only, keeping the red frame and wordmark.
function BrandFilters() {
  return (
    <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
      <defs>
        {["light", "dark"].map((surface) => (
          <filter key={surface} id={`brand-${surface}`} colorInterpolationFilters="sRGB"
            x="0" y="0" width="100%" height="100%" primitiveUnits="objectBoundingBox">
            <feColorMatrix type="matrix" result="logo" values="
              1.14 0 0 0 0
              0 1.14 0 0 0
              0 0 1.14 0 0
              2.2 0 0 0 -0.11" />
            {surface === "light" && (
              <>
                <feFlood floodColor="#18181b" result="ink" />
                <feComposite in="ink" in2="logo" operator="in" result="letters" />
                <feOffset in="letters" x=".14" y=".21" width=".35" height=".13" result="topLine" />
                <feOffset in="letters" x=".27" y=".69" width=".46" height=".25" result="bottomLine" />
                <feMerge>
                  <feMergeNode in="logo" />
                  <feMergeNode in="topLine" />
                  <feMergeNode in="bottomLine" />
                </feMerge>
              </>
            )}
          </filter>
        ))}
      </defs>
    </svg>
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
        width="720"
        height="293"
        alt="Aksiyon SRC Kursu"
      />
    </a>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const destination = useRef(null);
  useEffect(() => {
    const sections = navigation.map(({ href }) => document.querySelector(href));
    const sync = () => {
      setScrolled(window.scrollY > 32);
      const current = sections.findLast(
        (el) => el.getBoundingClientRect().top <= innerHeight * 0.38,
      );
      setActive(current ? "#" + current.id : "");
    };
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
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
            <a
              href={item.href}
              key={item.href}
              aria-current={active === item.href ? "location" : undefined}
            >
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
                    aria-current={active === item.href ? "location" : undefined}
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

function Hero({ onChoose }) {
  const journey = useRef(null);
  const canvas = useRef(null);
  const [atChoice, setAtChoice] = useState(false);

  useEffect(() => {
    const root = journey.current;
    const surface = canvas.current;
    const motion = matchMedia("(prefers-reduced-motion: reduce), (max-height: 500px)");
    let scene,
      frame,
      closed = false;
    let last = -1;
    function update() {
      frame = 0;
      const range = root.offsetHeight - root.firstElementChild.offsetHeight;
      const p =
        motion.matches || range <= 0
          ? 0
          : Math.min(1, Math.max(0, -root.getBoundingClientRect().top / range));
      if (p === last) return;
      last = p;
      root.style.setProperty("--travel", p);
      root.style.setProperty(
        "--phase",
        Math.min(1, Math.max(0, (p - 0.32) / 0.36)),
      );
      setAtChoice(p >= 0.5);
      if (scene && !motion.matches) {
        scene.render(p, surface.clientWidth, surface.clientHeight);
        surface.dataset.ready = "true";
      }
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    function resize() {
      last = -1;
      schedule();
    }
    async function prepare() {
      resize();
      if (
        motion.matches ||
        scene ||
        !surface.getContext("webgl2", {
          antialias: true,
          powerPreference: "low-power",
        })
      )
        return;
      try {
        const { createCrossing } = await import("./bridge-scene.js");
        if (!closed && !scene) scene = createCrossing(surface);
      } catch {
        // The poster and scroll-driven course choices work without WebGL.
      }
      if (!closed) resize();
    }
    prepare();
    motion.addEventListener("change", prepare);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      closed = true;
      motion.removeEventListener("change", prepare);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frame);
      scene?.dispose();
    };
  }, []);

  return (
    <section
      id="anasayfa"
      ref={journey}
      className="journey"
      aria-labelledby="hero-heading"
      tabIndex={-1}
    >
      <div className="hero">
        <picture className="hero-photograph">
          <source
            media="(max-width: 640px) and (orientation: portrait)"
            srcSet="/images/canakkale-mobile.webp"
          />
          <img
            src="/images/canakkale.webp"
            width="1280"
            height="720"
            alt="Gün batımında 1915 Çanakkale Köprüsü’nün temsili görüntüsü"
            fetchPriority="high"
          />
        </picture>
        <canvas ref={canvas} className="hero-film" aria-hidden="true" />
        <div className="hero-shade" />
        <div className="page-width hero-layout">
          <div className="hero-panels">
            <div className="hero-copy hero-intro" inert={atChoice}>
              <a className="hero-location" href="#iletisim">
                <Icon name="map-pin" size={17} /> Çanakkale Merkez
              </a>
              <h1 id="hero-heading">
                SRC belgenize
                <br />
                güvenle hazırlanın.
              </h1>
              <p>
                Yolcu ve yük taşımacılığı için SRC 1, 2, 3 ve 4 eğitimleri.
                <br className="desktop-break" /> Size uygun belgeyi birlikte
                seçelim.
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
            <div className="hero-copy hero-choice" inert={!atChoice}>
              <h2>Ne taşıyorsunuz?</h2>
              <p>Taşıma türünüzü seçin, ilgili SRC eğitimlerini inceleyin.</p>
              <div className="hero-actions">
                {["Yolcu", "Yük ve kargo"].map((label, i) => (
                  <Button asChild key={label} size="lg" className="h-12 px-5">
                    <a href="#belgeler" onClick={() => onChoose(i * 2)}>
                      {label} <Icon name="arrow-down-right" size={18} />
                    </a>
                  </Button>
                ))}
              </div>
            </div>
          </div>
          <div className="hero-bottom">
            <a href="#belgeler" className="film-controls" aria-label="SRC eğitimlerine geç">
              <Icon name="chevron-down" size={20} />
              <span aria-hidden="true">
                <i />
              </span>
              <small>1915 Çanakkale Köprüsü</small>
            </a>
            <a href="#surec">
              Kayıt süreci
              <Icon name="arrow-down-right" size={20} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Programs({ onSelect, selectedIndex, onIndexChange }) {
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
            Hangi SRC belgesi
            <br />
            size uygun?
          </h2>
          <p>Taşımacılık türünüze ve sefer bölgenize göre bir eğitim seçin.</p>
        </div>
        <FeatureListShowcase
          selectedIndex={selectedIndex}
          setSelectedIndex={onIndexChange}
          items={courses}
          onSelect={onSelect}
        />
        <div className="course-help">
          <p>Hangi belgeyi seçeceğinize karar veremediniz mi?</p>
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
            Belge seçiminden sınav hazırlığına kadar üç adımda ilerleyin.
          </p>
          <figure className="process-photo">
            <img src="/images/roadmap/training.webp" alt="" loading="lazy" />
            <figcaption>Temsili eğitim görseli</figcaption>
          </figure>
        </div>
        <ol className="process-list">
          {enrollmentSteps.map((step, index) => (
            <li key={step.number}>
              <span className="process-number" aria-hidden="true">
                {step.number}
              </span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <a
                  className="inline-link"
                  href={["#belgeler", "#bilgi-formu", "#sss"][index]}
                >
                  {
                    [
                      "Eğitimleri karşılaştır",
                      "Kayıt bilgisi iste",
                      "Sık sorulan soruları gör",
                    ][index]
                  }
                  <Icon name="arrow-right" size={16} />
                </a>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Reviews() {
  const [current, setCurrent] = useState(0);
  const touch = useRef(null);
  function advance(delta) {
    setCurrent((i) => (i + delta + reviews.length) % reviews.length);
  }
  return (
    <section
      id="yorumlar"
      className="section reviews-section"
      aria-labelledby="reviews-heading"
      tabIndex={-1}
    >
      <div
        className="page-width reviews-layout"
        onTouchStart={(e) => {
          touch.current = e.touches.length === 1 ? e.touches[0] : null;
        }}
        onTouchEnd={(e) => {
          const start = touch.current;
          touch.current = null;
          if (!start) return;
          const dx = e.changedTouches[0].clientX - start.clientX;
          if (
            Math.abs(dx) > 50 &&
            Math.abs(dx) >
              Math.abs(e.changedTouches[0].clientY - start.clientY) * 1.5
          )
            advance(dx < 0 ? 1 : -1);
        }}
      >
        <div className="review-score">
          <h2 id="reviews-heading">
            Kursiyerlerimiz
            <br />
            ne diyor?
          </h2>
          <p>
            <strong>{business.score}</strong>
            <Icon name="star" size={22} />
            <span>{business.reviewCount} değerlendirme</span>
          </p>
          <ExternalLink href={business.googleMaps} className="inline-link">
            Google Haritalar’da görün <Icon name="arrow-up-right" size={17} />
          </ExternalLink>
        </div>
        <div
          className="review-slider"
          role="group"
          aria-label="Kursiyer yorumları"
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
              e.preventDefault();
              advance(e.key === "ArrowLeft" ? -1 : 1);
            }
          }}
        >
          <Icon name="quote" size={38} />
          <div className="review-track" aria-live="polite" aria-atomic="true">
            {reviews.map((review, i) => (
              <figure
                key={review.name}
                className="review"
                aria-hidden={i !== current}
              >
                <blockquote>“{review.quote}”</blockquote>
                <figcaption>
                  <span aria-hidden="true">{review.initials}</span>
                  {review.name}
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="review-controls">
            <span>
              {current + 1} / {reviews.length}
            </span>
            <button
              type="button"
              aria-label="Önceki yorum"
              onClick={() => advance(-1)}
            >
              <Icon name="arrow-left" />
            </button>
            <button
              type="button"
              aria-label="Sonraki yorum"
              onClick={() => advance(1)}
            >
              <Icon name="arrow-right" />
            </button>
          </div>
        </div>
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
            Belge seçimi, kayıt ve muafiyet hakkında en çok sorulan sorular.
          </p>
          <a className="inline-link faq-ask" href="#bilgi-formu">
            Başka bir soru sor <Icon name="arrow-down-right" />
          </a>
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
          <h2 id="contact-heading">Bize ulaşın.</h2>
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
            <span className="map-pin" aria-hidden="true">
              <Icon name="map-pin" size={21} /> Aksiyon SRC
            </span>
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
        <form
          id="bilgi-formu"
          tabIndex={-1}
          aria-labelledby="form-heading"
          className="contact-form"
          onSubmit={submit}
        >
          <h3 id="form-heading">Size nasıl yardımcı olalım?</h3>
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
              className="scope-options grid! w-full!"
            >
              {["SRC 1", "SRC 2", "SRC 3", "SRC 4", "Danışmak istiyorum"].map(
                (item) => (
                  <ToggleGroupItem
                    className="h-11 px-1! data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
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
            <strong>Kurs</strong>
            <a href="#belgeler">SRC eğitimleri</a>
            <a href="#surec">Kayıt süreci</a>
            <a href="#yorumlar">Yorumlar</a>
            <a href="#sss">Sık sorulan sorular</a>
          </nav>
          <nav aria-label="Kaynaklar">
            <strong>Bağlantılar</strong>
            <ExternalLink href={sources.meb}>MEB kurs programları</ExternalLink>
            <ExternalLink href={sources.edevlet}>
              e-Devlet belge sorgulama
            </ExternalLink>
            <ExternalLink href={business.instagram}>Instagram</ExternalLink>
            <a href="#iletisim">İletişim</a>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Aksiyon SRC Kursu</span>
          <a className="inline-link" href="#anasayfa">
            Başa dön <Icon name="arrow-up-right" size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
function MobileContact() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("anasayfa");
    const contact = document.getElementById("iletisim");
    const observer = new IntersectionObserver(() => {
      setVisible(
        hero.getBoundingClientRect().bottom <= 0 &&
          contact.getBoundingClientRect().top >= window.innerHeight,
      );
    });
    observer.observe(hero);
    observer.observe(contact);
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
  const [courseIndex, setCourseIndex] = useState(0);
  const [scope, setScope] = useState("Danışmak istiyorum");
  return (
    <>
      <a className="skip-link" href="#icerik">
        İçeriğe geç
      </a>
      <BrandFilters />
      <Header />
      <main id="icerik" tabIndex={-1}>
        <Hero onChoose={setCourseIndex} />
        <Programs
          selectedIndex={courseIndex}
          onIndexChange={setCourseIndex}
          onSelect={setScope}
        />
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
