import React, { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Icon } from "./ui/icon.jsx";
import { useSectionMotion } from "./section-motion.js";
import {
  business,
  enrollmentSteps,
  expandableScopes,
  heroStages,
  highlightBadges,
  impactStats,
  marqueeItems,
  navigation,
  programs,
  questions,
  reviews,
  scopeGalleryColumns,
  showcaseSlides,
  sources,
} from "./content.js";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion.jsx";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "./ui/dialog.jsx";

const TourViewer = lazy(() => import("./tour-viewer.jsx"));

function ExternalLink({ href, children, className = "", ...props }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className} {...props}>
      {children}
    </a>
  );
}

function Brand({ href = "#anasayfa" }) {
  return (
    <a className="brand" href={href} aria-label="Aksiyon SRC Kursu ana sayfa">
      <img src="/images/aksiyon-src-logo.webp" width="162" height="66" alt="Aksiyon SRC Kursu" />
    </a>
  );
}

function BracketLink({ href, label, isActive = false, external = false, className = "" }) {
  const chars = [...label];
  const content = (
    <span aria-hidden="true" className="bracket-inner">
      <span className="bracket-char-left">[</span>
      <span className="flip-word">
        {chars.map((char, index) => (
          <span key={`${char}-${index}`} className="flip-char-wrap" style={{ "--char-index": index }}>
            <span className="flip-char-top">{char}</span>
            <span className="flip-char-bottom">{char}</span>
          </span>
        ))}
      </span>
      <span className="bracket-char-right">]</span>
    </span>
  );

  if (external) {
    return (
      <ExternalLink href={href} aria-label={label} className={`bracket-link ${className}`.trim()}>
        {content}
      </ExternalLink>
    );
  }

  return (
    <a
      href={href}
      aria-label={label}
      aria-current={isActive ? "page" : undefined}
      className={`bracket-link ${className}`.trim()}
    >
      {content}
    </a>
  );
}

function Header() {
  const destinationRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function focusDestination(event) {
    const href = destinationRef.current;
    if (!href) return;
    destinationRef.current = null;
    const target = document.getElementById(href.slice(1));
    if (!target) return;
    event.preventDefault();
    if (window.location.hash !== href) window.history.pushState(null, "", href);
    target.focus({ preventScroll: true });
    target.scrollIntoView();
  }

  return (
    <header className="muro-header" data-scrolled={scrolled}>
      <div className="container muro-header-inner">
        <Brand />
        <nav className="muro-nav" aria-label="Ana menü">
          {navigation.map((item, idx) => (
            <BracketLink key={item.href} href={item.href} label={item.label} isActive={idx === 0 && !scrolled} />
          ))}
        </nav>
        <div className="header-actions">
          <a className="header-phone" href={business.phoneHref}>
            <Icon name="phone" size={16} />
            <span>{business.phone}</span>
          </a>
          <a className="btn btn-red" href="#iletisim">
            Bilgi / Ön Kayıt
          </a>
          <Dialog open={menuOpen} onOpenChange={setMenuOpen}>
            <DialogTrigger asChild>
              <button type="button" className="btn btn-outline mobile-menu-trigger" aria-label="Menüyü aç">
                <Icon name="menu-2" size={22} />
              </button>
            </DialogTrigger>
            <DialogContent className="mobile-menu" onCloseAutoFocus={focusDestination}>
              <DialogTitle>Aksiyon SRC Kursu</DialogTitle>
              <DialogDescription className="dialog-description">
                Çanakkale Merkez · Barbaros, Troya Cd. 29/B
              </DialogDescription>
              <nav aria-label="Mobil ana menü">
                {navigation.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(event) => {
                      event.preventDefault();
                      destinationRef.current = item.href;
                      setMenuOpen(false);
                    }}
                  >
                    <span>{item.label}</span>
                    <Icon name="arrow-up-right" size={17} />
                  </a>
                ))}
              </nav>
              <div className="dialog-actions">
                <a className="btn btn-red" href={business.phoneHref} style={{ width: "100%" }}>
                  <Icon name="phone" size={17} />
                  {business.phone}
                </a>
                <ExternalLink className="btn btn-outline" href={business.whatsappHref} style={{ width: "100%" }}>
                  <Icon name="message" size={17} />
                  WhatsApp ile yaz
                </ExternalLink>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </header>
  );
}

function HeroSection() {
  const heroRef = useRef(null);
  const [current, setCurrent] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [inView, setInView] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const stage = heroStages[current];
  const moving = autoplay && !reducedMotion && inView && !isFocused;
  const progressPercent = (current / (heroStages.length - 1)) * 100;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => setReducedMotion(media.matches);
    syncPreference();

    let visible = true;
    const syncVisibility = () => setInView(visible && !document.hidden);
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting && entry.intersectionRatio >= 0.25;
        syncVisibility();
      },
      { threshold: [0, 0.25] }
    );
    if (heroRef.current) observer.observe(heroRef.current);
    document.addEventListener("visibilitychange", syncVisibility);
    media.addEventListener("change", syncPreference);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncVisibility);
      media.removeEventListener("change", syncPreference);
    };
  }, []);

  useEffect(() => {
    if (!moving) return;
    const timer = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % heroStages.length);
    }, 5600);
    return () => clearTimeout(timer);
  }, [current, moving]);

  function selectStage(index) {
    setCurrent(index);
    setAutoplay(false);
  }

  function onTimelineKeyDown(event) {
    const buttons = [...event.currentTarget.querySelectorAll(".timeline-node")];
    const focused = buttons.indexOf(document.activeElement);
    if (focused < 0) return;

    const delta = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!delta && event.key !== "Home" && event.key !== "End") return;
    event.preventDefault();

    const nextIndex = delta
      ? (focused + delta + heroStages.length) % heroStages.length
      : event.key === "Home"
        ? 0
        : heroStages.length - 1;
    selectStage(nextIndex);
    buttons[nextIndex].focus();
  }

  return (
    <section
      id="anasayfa"
      tabIndex={-1}
      className="muro-hero"
      aria-labelledby="hero-title"
      ref={heroRef}
      onFocus={(e) => setIsFocused(Boolean(e.target.closest(".hero-stage-card, .hero-timeline")))}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setIsFocused(false);
      }}
    >
      <div className="hero-backdrop" aria-hidden="true" data-moving={moving}>
        {heroStages.map((item, idx) => (
          <picture key={item.id} data-active={idx === current}>
            {item.imageMobile && <source media="(max-width: 640px)" srcSet={item.imageMobile} />}
            <img src={item.image} alt="" fetchPriority={idx === 0 ? "high" : "low"} decoding="async" />
          </picture>
        ))}
        <div className="hero-scrim" />
      </div>

      <div className="container hero-container">
        <div className="hero-main-row">
          <div className="hero-copy">
            <span className="muro-badge muro-badge--hero">
              <span className="muro-live-pill">ÇANAKKALE</span>
              <span>Barbaros, Troya Cd. 29/B · SRC 1–4</span>
            </span>

            <h1 id="hero-title" className="hero-headline">
              SRC belgenize
              <br />
              <span>güvenle hazırlanın.</span>
            </h1>

            <p className="hero-lead">
              Çanakkale Merkez’de ticari yolcu ve yük taşımacılığı yapan sürücüler için SRC 1, 2, 3 ve 4 eğitim
              programları, süreç danışmanlığı ve e-sınav hazırlığı.
            </p>

            <div className="hero-cta-row">
              <a className="btn btn-white" href="#belgeler">
                Belgeleri incele <Icon name="arrow-down-right" size={17} />
              </a>
              <a className="btn btn-ghost-hero" href={business.phoneHref}>
                <Icon name="phone" size={17} />
                {business.phone}
              </a>
              <ExternalLink className="btn btn-ghost-hero" href={business.whatsappHref}>
                <Icon name="message" size={17} />
                WhatsApp
              </ExternalLink>
            </div>
          </div>

          <aside className="hero-stage-card" id="hero-stage-card" aria-live={moving ? "off" : "polite"}>
            <div className="hero-stage-card-inner" key={stage.id}>
              <div className="stage-meta">
                <span>
                  Aşama {stage.stepCode} / 0{heroStages.length}
                </span>
                <span>{stage.tabLabel}</span>
              </div>
              <h2>{stage.stageTitle}</h2>
              <p>{stage.description}</p>
              <div className="stage-stats-grid">
                {stage.stats.map((st) => (
                  <div className="stage-stat" key={st.label}>
                    <strong>{st.value}</strong>
                    <span>{st.label}</span>
                  </div>
                ))}
              </div>
              <a className="text-link" href={stage.ctaHref}>
                {stage.ctaLabel} <Icon name="arrow-up-right" size={16} />
              </a>
            </div>
          </aside>
        </div>

        <div className="hero-timeline">
          <div className="hero-timeline-head">
            <span className="hero-timeline-hint">Süreç adımlarını incelemek için bir aşamaya tıklayın</span>
            {!reducedMotion && (
              <button
                type="button"
                className="hero-play-btn"
                aria-label={autoplay ? "Otomatik geçişi durdur" : "Otomatik geçişi başlat"}
                onClick={() => setAutoplay((v) => !v)}
              >
                <Icon name={autoplay ? "pause-line" : "play-line"} size={14} />
                <span>{autoplay ? "Duraklat" : "Oynat"}</span>
              </button>
            )}
          </div>

          <div className="timeline-track-wrap" role="tablist" aria-label="SRC süreci aşamaları" onKeyDown={onTimelineKeyDown}>
            <div className="timeline-line-bg" aria-hidden="true">
              <div className="timeline-line-fill" style={{ width: `${progressPercent}%` }} />
            </div>
            {heroStages.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                className="timeline-node"
                aria-selected={idx === current}
                aria-current={idx === current ? "step" : undefined}
                aria-controls="hero-stage-card"
                data-past={idx < current}
                onClick={() => selectStage(idx)}
              >
                <span className="timeline-dot" aria-hidden="true" />
                <span className="timeline-label">{item.tabLabel}</span>
                <span className="timeline-sub">{item.tabSub}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function MarqueeBand() {
  const repeated = [...marqueeItems, ...marqueeItems];
  return (
    <section className="muro-marquee-section" aria-label="SRC belge ve kurum kapsamı">
      <div className="container marquee-row">
        <p className="marquee-title">Kapsamlar</p>
        <div className="marquee-viewport">
          <div className="marquee-track">
            {repeated.map((item, idx) => (
              <span key={`${item.label}-${idx}`} className={`marquee-item marquee-item--${item.style}`}>
                {item.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProgramsSection() {
  return (
    <section id="belgeler" tabIndex={-1} className="muro-section" aria-labelledby="programs-heading">
      <div className="container">
        <div className="section-head-split" data-reveal>
          <div className="section-head-left">
            <span className="muro-badge">Eğitim Programları</span>
            <h2 id="programs-heading" className="muro-section-title">
              Dört SRC kapsamı.
              <br />
              Net başvuru rehberliği.
            </h2>
          </div>
          <p className="section-head-sub">
            Taşıdığınız yolcu ya da yüke ve sefer bölgenize göre doğru belgeyi seçin; ayrıntıları kartlardan inceleyin.
          </p>
        </div>

        <div className="services-grid">
          {programs.map((item) => (
            <article className="service-card" key={item.id} data-reveal>
              <div className="service-thumb">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: item.imagePosition }}
                />
              </div>
              <div className="service-body">
                <div className="service-top">
                  <span className="service-icon-badge">
                    <Icon name={item.icon} size={17} />
                  </span>
                  <span className="service-num">{item.code}</span>
                </div>
                <h3>
                  {item.id} · {item.title}
                </h3>
                <p>{item.summary}</p>
                <Dialog>
                  <DialogTrigger asChild>
                    <button type="button" className="text-link service-trigger">
                      Detayı gör <Icon name="arrow-up-right" size={15} />
                    </button>
                  </DialogTrigger>
                  <DialogContent>
                    <p className="dialog-kicker">{item.id}</p>
                    <DialogTitle>{item.title}</DialogTitle>
                    <DialogDescription>{item.scope}</DialogDescription>
                    <dl className="program-details">
                      <div>
                        <dt>Taşıma türü</dt>
                        <dd>{item.category}</dd>
                      </div>
                      <div>
                        <dt>Kapsam alanı</dt>
                        <dd>{item.range}</dd>
                      </div>
                    </dl>
                    <div className="dialog-actions">
                      <a className="btn btn-red" href={business.phoneHref}>
                        <Icon name="phone" size={17} />
                        Kayıt ve ücret bilgisi için ara
                      </a>
                      {item.externalUrl ? (
                        <ExternalLink className="text-link" href={item.externalUrl}>
                          {item.externalLabel} <Icon name="arrow-up-right" size={15} />
                        </ExternalLink>
                      ) : (
                        <ExternalLink className="text-link" href={sources.meb}>
                          MEB kurs programları <Icon name="arrow-up-right" size={15} />
                        </ExternalLink>
                      )}
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ImpactBand() {
  return (
    <section className="muro-impact-band" aria-label="Google Haritalar değerlendirme özeti">
      <div className="container impact-inner" data-reveal>
        <p className="impact-big-num">{impactStats.heroValue}</p>
        <div className="impact-copy">
          <h2>{impactStats.heroLabel}</h2>
          <p>{impactStats.heroDesc}</p>
          <p className="impact-note">{impactStats.disclaimer}</p>
        </div>
        <div className="impact-metrics">
          {impactStats.metrics.map((m) => (
            <div className="impact-metric" key={m.label}>
              <strong>{m.value}</strong>
              <span>{m.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ExpandableScopePanels() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="sektorler" tabIndex={-1} className="muro-section muro-section--muted" aria-labelledby="scopes-title">
      <div className="container">
        <div className="section-head-split" data-reveal>
          <div className="section-head-left">
            <span className="muro-badge">Taşıma Alanları</span>
            <h2 id="scopes-title" className="muro-section-title">
              Hangi araç ve hat için
              <br />
              hangi SRC gerekir?
            </h2>
          </div>
          <p className="section-head-sub">
            Aşağıdaki panellerden bir taşıma alanını seçerek paneli genişletin ve kapsadığı araç gruplarını görün.
          </p>
        </div>

        <div className="expand-panels" data-reveal>
          {expandableScopes.map((panel, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={panel.id}
                type="button"
                className="expand-panel"
                data-active={isActive}
                aria-expanded={isActive}
                onClick={() => setActiveIndex(index)}
              >
                <img src={panel.image} alt={panel.title} style={{ objectPosition: panel.position }} loading="lazy" />
                <div className="expand-panel-overlay" />
                <span className="expand-panel-num">{panel.number}</span>
                <div className="expand-panel-content">
                  <span className="expand-panel-code">{panel.id}</span>
                  <h3>{panel.title}</h3>
                  <p className="expand-panel-short">{panel.shortDesc}</p>
                  <div className="expand-panel-extra">
                    <div className="expand-panel-extra-inner">
                      <p>{panel.detail}</p>
                      <span className="expand-panel-tag">Araç grubu: {panel.vehicleTypes}</span>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ShowcaseAndTourSection() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [clientMounted, setClientMounted] = useState(false);

  useEffect(() => {
    setClientMounted(true);
  }, []);

  const currentSlide = showcaseSlides[slideIndex];

  return (
    <section id="sanal-tur" tabIndex={-1} className="muro-section" aria-labelledby="tour-heading">
      <div className="container">
        <div className="section-head-split" data-reveal>
          <div className="section-head-left">
            <span className="muro-badge">{currentSlide.badge}</span>
            <h2 id="tour-heading" className="muro-section-title">
              {currentSlide.headline}
            </h2>
          </div>
          <p className="section-head-sub">{currentSlide.subheadline}</p>
        </div>

        <div className="showcase-grid" data-reveal>
          <div className="showcase-media-box">
            <div className="showcase-demo-header">
              <span className="demo-pill">
                <Icon name={currentSlide.isDemo3D ? "box" : "map-pin"} size={15} />
                {currentSlide.isDemo3D
                  ? "İnteraktif 3D Demo · Gerçek iç mekân fotoğrafları eklendiğinde güncellenecek"
                  : "Barbaros, Troya Cd. 29/B · Harita Önizlemesi"}
              </span>
              {currentSlide.isDemo3D && (
                <Dialog>
                  <DialogTrigger asChild>
                    <button type="button" className="btn btn-red" style={{ minHeight: "36px", paddingInline: "13px", fontSize: "0.78rem" }}>
                      Tam ekran 3D demo <Icon name="arrow-up-right" size={15} />
                    </button>
                  </DialogTrigger>
                  <DialogContent className="tour-dialog">
                    <p className="dialog-kicker">İnteraktif 3D Demo</p>
                    <DialogTitle>Örnek Boş Sınıf Modeli</DialogTitle>
                    <DialogDescription>
                      Bu görünüm, kursun gerçek 360° / 3D iç mekân çekimleri eklendiğinde güncellenecek örnek demo sahnesidir. Döndürmek için sürükleyin veya açı butonlarını kullanın.
                    </DialogDescription>
                    <Suspense fallback={<p className="tour-loading">3D sahne yükleniyor…</p>}>
                      <TourViewer />
                    </Suspense>
                  </DialogContent>
                </Dialog>
              )}
            </div>

            {currentSlide.isDemo3D ? (
              <div className="embedded-tour-wrap">
                {clientMounted ? (
                  <Suspense
                    fallback={
                      <div className="tour-loading" style={{ height: "100%" }}>
                        <img src="/images/tur-demo.webp" alt="Örnek 3D oda önizlemesi" style={{ maxHeight: "260px", objectFit: "contain" }} />
                      </div>
                    }
                  >
                    <TourViewer />
                  </Suspense>
                ) : (
                  <div className="tour-stage" style={{ display: "grid", placeItems: "center", padding: "32px" }}>
                    <img src="/images/tur-demo.webp" alt="Örnek 3D oda önizlemesi" />
                  </div>
                )}
              </div>
            ) : (
              <div className="showcase-slide-stage">
                <img
                  className="showcase-slide-img"
                  src={currentSlide.image}
                  alt="Aksiyon SRC Kursu Barbaros Troya Caddesi konumu"
                  loading="lazy"
                />
                <ExternalLink className="map-osm-credit" href="https://www.openstreetmap.org/copyright">
                  © OpenStreetMap
                </ExternalLink>
              </div>
            )}

            <div className="carousel-controls" role="group" aria-label="Görünüm seçimi">
              <button
                type="button"
                className="carousel-arrow"
                aria-label="Önceki görünüm"
                onClick={() => setSlideIndex((i) => (i - 1 + showcaseSlides.length) % showcaseSlides.length)}
              >
                <Icon name="arrow-left" size={15} />
              </button>
              {showcaseSlides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  className="carousel-tab-btn"
                  aria-current={idx === slideIndex ? "true" : undefined}
                  onClick={() => setSlideIndex(idx)}
                >
                  {idx === 0 ? "3D Tur (Demo)" : "Konum Haritası"}
                </button>
              ))}
              <button
                type="button"
                className="carousel-arrow"
                aria-label="Sonraki görünüm"
                onClick={() => setSlideIndex((i) => (i + 1) % showcaseSlides.length)}
              >
                <Icon name="arrow-right" size={15} />
              </button>
            </div>
          </div>

          <div className="facts-card">
            <div>
              <div className="facts-header">
                <h3>{currentSlide.isDemo3D ? "3D / 360° Tur Altyapısı" : "Şube & Ulaşım Bilgileri"}</h3>
                <span className="facts-sub">{currentSlide.isDemo3D ? "Demo hazır" : "Troya Cd. 29/B"}</span>
              </div>
              <p className="facts-desc">{currentSlide.subheadline}</p>
              <dl className="facts-list">
                {currentSlide.facts.map((fact) => (
                  <div className="facts-row" key={fact.key}>
                    <dt>{fact.key}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="facts-actions">
              <ExternalLink className="btn btn-red" href={business.directions}>
                <Icon name="navigation" size={16} />
                Yol tarifi al
              </ExternalLink>
              <a className="btn btn-outline" href={business.phoneHref}>
                <Icon name="phone" size={16} />
                Kursu ara
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ScopeAndProcessSection() {
  return (
    <section id="surec" tabIndex={-1} className="muro-section muro-section--muted" aria-labelledby="process-title">
      <div className="container">
        <div className="section-head-split" data-reveal>
          <div className="section-head-left">
            <span className="muro-badge">Taşıma Kapsamları & Konum</span>
            <h2 id="process-title" className="muro-section-title">
              Kapsam ve kayıt adımları.
            </h2>
          </div>
          <p className="section-head-sub">
            Yurt içi ve uluslararası taşımacılığın farklı kollarına göre hazırlanan eğitim yapımız ve 3 adımlı kayıt akışımız.
          </p>
        </div>

        <div className="masonry-grid" data-reveal>
          {scopeGalleryColumns.map((col, colIdx) => (
            <div className="masonry-col" key={colIdx}>
              {col.map((card) => {
                const heightClass = card.tall
                  ? "masonry-card--tall"
                  : card.medium
                    ? "masonry-card--med"
                    : "masonry-card--short";
                return (
                  <div className={`masonry-card ${heightClass}`} key={card.title}>
                    <img
                      src={card.image}
                      alt={card.title}
                      loading="lazy"
                      decoding="async"
                      style={{ objectPosition: card.position }}
                    />
                    <div className="masonry-scrim" />
                    <div className="masonry-caption">
                      <p>{card.title}</p>
                      <span>{card.subtitle}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        <div className="enrollment-grid" data-reveal>
          <div className="section-head-left">
            <span className="muro-badge">Kayıt Akışı</span>
            <h3 className="muro-section-title" style={{ fontSize: "clamp(1.8rem, 3.2vw, 2.7rem)" }}>
              Üç adımda başvuru süreci.
            </h3>
            <p className="section-head-sub">
              Hangi belgeye ihtiyacınız olduğundan emin değilseniz ekibimiz sizi doğru programa yönlendirir.
            </p>
            <div className="hero-cta-row">
              <a className="btn btn-red" href={business.phoneHref}>
                <Icon name="phone" size={17} />
                Hemen ara
              </a>
              <ExternalLink className="btn btn-outline" href={business.whatsappHref}>
                <Icon name="message" size={17} />
                WhatsApp
              </ExternalLink>
            </div>
          </div>

          <ol className="enrollment-steps">
            {enrollmentSteps.map((step) => (
              <li className="enrollment-step" key={step.number}>
                <span className="step-badge" aria-hidden="true">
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
      </div>
    </section>
  );
}

function ReviewsSection() {
  return (
    <section id="yorumlar" tabIndex={-1} className="muro-section" aria-labelledby="reviews-heading">
      <div className="container">
        <div className="section-head-split" data-reveal>
          <div className="section-head-left">
            <span className="muro-badge">Kursiyer Değerlendirmeleri</span>
            <h2 id="reviews-heading" className="muro-section-title">
              Paylaşılan Google Haritalar
              <br />
              yorumlarından kesitler.
            </h2>
          </div>
          <ExternalLink className="btn btn-outline" href={business.googleMaps}>
            Google Haritalar’da gör <Icon name="arrow-up-right" size={16} />
          </ExternalLink>
        </div>

        <div className="reviews-grid">
          {reviews.map((review) => (
            <figure className="review-card" key={review.name} data-reveal>
              <div>
                <div className="review-card-top">
                  <span className="review-stars">
                    <Icon name="star" size={15} />
                    5,0 / 5
                  </span>
                  <Icon name="quote" size={22} className="review-quote-icon" />
                </div>
                <blockquote style={{ marginTop: "16px" }}>“{review.quote}”</blockquote>
              </div>
              <figcaption className="review-author">
                <span className="review-avatar" aria-hidden="true">
                  {review.initials}
                </span>
                <div>
                  <strong>{review.name}</strong>
                  <small>{review.meta}</small>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function HighlightStrip() {
  return (
    <section className="certs-strip" aria-label="Kurum ve kaynak özetleri">
      <div className="container certs-grid">
        {highlightBadges.map((item) => (
          <div className="cert-item" key={item.title} data-reveal>
            <span className="cert-icon-circle">
              <Icon name={item.icon} size={19} />
            </span>
            <div>
              <strong>{item.title}</strong>
              <span>{item.subtitle}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function FAQSection() {
  return (
    <section id="sss" tabIndex={-1} className="muro-section" aria-labelledby="faq-heading">
      <div className="container faq-block" data-reveal>
        <div className="section-head-left">
          <span className="muro-badge">Sık Sorulan Sorular</span>
          <h2 id="faq-heading" className="muro-section-title">
            Başvuru öncesi merak edilenler.
          </h2>
          <p className="section-head-sub">
            Güncel evraklar, kurs tarihleri ve ücret bilgisi için telefonla ulaşabilir ya da aşağıdaki resmî MEB ve e-Devlet bağlantılarını inceleyebilirsiniz.
          </p>
        </div>

        <Accordion type="single" collapsible className="faq-accordion">
          {questions.map((q, idx) => (
            <AccordionItem key={q.title} value={String(idx)}>
              <AccordionTrigger>{q.title}</AccordionTrigger>
              <AccordionContent>
                <p>{q.answer}</p>
                {q.link &&
                  (q.link.href.startsWith("tel:") ? (
                    <a className="text-link" href={q.link.href}>
                      {q.link.label} <Icon name="phone" size={15} />
                    </a>
                  ) : (
                    <ExternalLink className="text-link" href={q.link.href}>
                      {q.link.label} <Icon name="arrow-up-right" size={15} />
                    </ExternalLink>
                  ))}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

const formScopeOptions = ["SRC 1", "SRC 2", "SRC 3", "SRC 4", "Danışmak istiyorum"];

function ContactSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedScope, setSelectedScope] = useState("SRC 2");
  const [notes, setNotes] = useState("");

  function buildMessageText() {
    const cleanName = name.trim() || "Aday sürücü";
    const cleanPhone = phone.trim();
    const cleanNotes = notes.trim();
    return [
      `Merhaba, Aksiyon SRC Kursu (${selectedScope}) hakkında bilgi almak istiyorum.`,
      `Ad Soyad: ${cleanName}`,
      cleanPhone ? `Telefon: ${cleanPhone}` : null,
      cleanNotes ? `Not: ${cleanNotes}` : null,
    ]
      .filter(Boolean)
      .join("\n");
  }

  const whatsappUrl = `${business.whatsappHref}?text=${encodeURIComponent(buildMessageText())}`;
  const mailtoUrl = `mailto:${business.email}?subject=${encodeURIComponent(
    `${selectedScope} Bilgi Talebi - Aksiyon SRC Kursu`
  )}&body=${encodeURIComponent(buildMessageText())}`;

  function handleFormSubmit(event) {
    event.preventDefault();
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <section id="iletisim" tabIndex={-1} className="muro-section muro-section--muted" aria-labelledby="contact-heading">
      <div className="container contact-grid" data-reveal>
        <div className="contact-info-col">
          <div className="section-head-left">
            <span className="muro-badge">İletişim & Konum</span>
            <h2 id="contact-heading" className="muro-section-title">
              Bize ulaşın.
            </h2>
            <p className="section-head-sub">
              Çanakkale Merkez, Barbaros Mahallesi Troya Caddesi üzerindeki kursumuzdan telefon, WhatsApp veya yüz yüze bilgi alabilirsiniz.
            </p>
          </div>

          <div className="contact-list">
            <div className="contact-item">
              <span className="contact-icon-circle">
                <Icon name="phone" size={18} />
              </span>
              <div>
                <strong>
                  <a href={business.phoneHref}>{business.phone}</a> · <a href={business.landlineHref}>{business.landline}</a>
                </strong>
                <span>Cep telefonu / WhatsApp ve sabit hat</span>
              </div>
            </div>

            <div className="contact-item">
              <span className="contact-icon-circle">
                <Icon name="mail" size={18} />
              </span>
              <div>
                <strong>
                  <a href={`mailto:${business.email}`}>{business.email}</a>
                </strong>
                <span>E-posta adresi</span>
              </div>
            </div>

            <div className="contact-item">
              <span className="contact-icon-circle">
                <Icon name="map-pin" size={18} />
              </span>
              <div>
                <strong>{business.address}</strong>
                <span>{business.district}</span>
              </div>
            </div>

            <div className="contact-item">
              <span className="contact-icon-circle">
                <Icon name="brand-instagram" size={18} />
              </span>
              <div>
                <strong>
                  <ExternalLink href={business.instagram}>{business.instagramHandle}</ExternalLink>
                </strong>
                <span>Instagram hesabı</span>
              </div>
            </div>
          </div>

          <div className="contact-map-mini">
            <img
              src="/images/konum.webp"
              width="800"
              height="480"
              loading="lazy"
              alt="Aksiyon SRC Kursu Barbaros Mahallesi Troya Caddesi çevresi haritası"
            />
            <div className="contact-map-actions">
              <ExternalLink className="btn btn-red" href={business.directions} style={{ minHeight: "36px", fontSize: "0.8rem" }}>
                <Icon name="navigation" size={15} />
                Yol tarifi al
              </ExternalLink>
              <ExternalLink className="btn btn-white" href={business.googleMaps} style={{ minHeight: "36px", fontSize: "0.8rem" }}>
                Google Haritalar
              </ExternalLink>
            </div>
            <ExternalLink className="map-osm-credit" href="https://www.openstreetmap.org/copyright">
              © OpenStreetMap
            </ExternalLink>
          </div>
        </div>

        <div className="quote-card">
          <form className="quote-form" onSubmit={handleFormSubmit}>
            <div>
              <h3 style={{ fontSize: "1.35rem", fontWeight: 600, letterSpacing: "-0.02em" }}>
                Hızlı Bilgi & WhatsApp Mesajı
              </h3>
              <p style={{ fontSize: "0.86rem", color: "var(--muted)", marginTop: "4px" }}>
                İlgilendiğiniz belge türünü seçin; mesajınız doğrudan WhatsApp veya e-posta taslağı olarak hazırlansın.
              </p>
            </div>

            <div className="form-row-2">
              <div className="form-field">
                <label htmlFor="contact-name">Ad Soyad</label>
                <input
                  id="contact-name"
                  className="form-input"
                  type="text"
                  placeholder="Adınız ve soyadınız"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="form-field">
                <label htmlFor="contact-phone">Telefon</label>
                <input
                  id="contact-phone"
                  className="form-input"
                  type="tel"
                  placeholder="05XX XXX XX XX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>

            <div className="form-field">
              <span className="field-label">İlgilendiğiniz SRC Belgesi</span>
              <div className="pill-selector" role="group" aria-label="SRC belge türü seçimi">
                {formScopeOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className="pill-option"
                    aria-pressed={selectedScope === option}
                    onClick={() => setSelectedScope(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-notes">Sorunuz veya Taşıma Türünüz</label>
              <textarea
                id="contact-notes"
                className="form-textarea"
                placeholder="Örn: Kamyonet ile yurt içi kargo taşıyacağım, güncel kayıt evrakları ve eğitim tarihleri hakkında bilgi almak istiyorum."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <div className="form-action-row">
              <button type="submit" className="btn btn-red">
                <Icon name="message" size={17} />
                WhatsApp ile Gönder
              </button>
              <a className="btn btn-outline" href={mailtoUrl}>
                <Icon name="mail" size={17} />
                E-posta Taslağı Aç
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function FooterSection() {
  return (
    <>
      <footer className="muro-footer">
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand-col">
              <Brand />
              <p>
                {business.fullName}. {business.tagline}.
              </p>
            </div>

            <div className="footer-col">
              <h4>Eğitim & Kapsamlar</h4>
              <ul>
                <li>
                  <BracketLink href="#belgeler" label="SRC 1 – SRC 4" />
                </li>
                <li>
                  <BracketLink href="#sektorler" label="Taşıma Alanları" />
                </li>
                <li>
                  <BracketLink href="#sanal-tur" label="3D Demo Tur" />
                </li>
                <li>
                  <BracketLink href="#surec" label="Kayıt Süreci" />
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Bilgi & Kaynaklar</h4>
              <ul>
                <li>
                  <BracketLink href="#yorumlar" label="Yorumlar" />
                </li>
                <li>
                  <BracketLink href="#sss" label="Sık Sorulanlar" />
                </li>
                <li>
                  <BracketLink href={sources.meb} label="MEB Programları" external />
                </li>
                <li>
                  <BracketLink href={sources.edevlet} label="e-Devlet Sorgu" external />
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>İletişim</h4>
              <ul>
                <li>
                  <BracketLink href={business.phoneHref} label={business.phone} />
                </li>
                <li>
                  <BracketLink href={business.landlineHref} label={business.landline} />
                </li>
                <li>
                  <BracketLink href={`mailto:${business.email}`} label="E-posta Gönder" />
                </li>
                <li>
                  <BracketLink href={business.instagram} label="Instagram" external />
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-crimson-bar" aria-hidden="true" />

          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} {business.name} · {business.address}, {business.district}
            </span>
            <div className="footer-legal-links">
              <ExternalLink href={sources.meb}>MEB SRC Programları</ExternalLink>
              <ExternalLink href={sources.waiver}>e-Devlet Muafiyetli Başvuru</ExternalLink>
              <ExternalLink href={business.googleMaps}>Google Haritalar Kaydı</ExternalLink>
            </div>
          </div>
        </div>
      </footer>

      <nav className="mobile-actions" aria-label="Hızlı iletişim çubuğu">
        <a href={business.phoneHref} className="btn btn-red">
          <Icon name="phone" size={17} />
          Kursu Ara
        </a>
        <ExternalLink href={business.directions} className="btn btn-outline">
          <Icon name="navigation" size={17} />
          Yol Tarifi
        </ExternalLink>
      </nav>
    </>
  );
}

export default function App() {
  useSectionMotion();

  return (
    <>
      <a className="skip-link" href="#icerik">
        İçeriğe geç
      </a>
      <Header />
      <main id="icerik" tabIndex={-1}>
        <HeroSection />
        <MarqueeBand />
        <ProgramsSection />
        <ImpactBand />
        <ExpandableScopePanels />
        <ShowcaseAndTourSection />
        <ScopeAndProcessSection />
        <ReviewsSection />
        <HighlightStrip />
        <FAQSection />
        <ContactSection />
      </main>
      <FooterSection />
    </>
  );
}
