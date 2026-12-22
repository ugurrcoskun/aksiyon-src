import React, { useEffect, useRef, useState } from "react";
import { business } from "./content.js";
import { Icon } from "./ui/icon.jsx";

const interval = 5400;
const stages = [
  {
    label: "Belge seçimi",
    title: "Doğru SRC türünü seçin.",
    description: "Yolcu veya yük taşımanıza ve sefer bölgenize göre SRC 1, 2, 3 ve 4 programlarını karşılaştırın.",
    image: "/images/src-karayolu.webp",
    imageMobile: "/images/src-karayolu-small.webp",
    link: "#egitimler",
    action: "Eğitimleri karşılaştır",
  },
  {
    label: "Kayıt",
    title: "Kurs ekibiyle görüşün.",
    description: "Evrak listenizi, güncel kurs ücretini ve size uygun eğitim dönemini öğrenin.",
    image: "/images/roadmap/coach.webp",
    imageMobile: "/images/roadmap/coach-small.webp",
    link: business.phoneHref,
    action: "Kayıt için ara",
  },
  {
    label: "Eğitim",
    title: "Ders programına katılın.",
    description: "Belge türünüze göre hazırlanan mesleki yeterlilik eğitimini takip edin.",
    image: "/images/roadmap/training.webp",
    imageMobile: "/images/roadmap/training-small.webp",
    link: "#kayit",
    action: "Süreci incele",
  },
  {
    label: "Sınav",
    title: "Sınava hazırlanın.",
    description: "Eğitiminizi tamamlayın ve sınav takvimine ilişkin bilgileri kurs ekibinden öğrenin.",
    image: "/images/roadmap/study.webp",
    link: "#sss",
    action: "Sık sorulan sorular",
  },
];

export function RoadmapHero() {
  const heroRef = useRef(null);
  const [current, setCurrent] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [reduced, setReduced] = useState(true);
  const [inView, setInView] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const stage = stages[current];
  const moving = autoplay && !reduced && inView && !isFocused;

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => setReduced(media.matches);
    syncPreference();
    let visible = false;
    const syncVisibility = () => setInView(visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.3;
      syncVisibility();
    }, { threshold: [0, 0.3] });
    observer.observe(heroRef.current);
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
    const timer = setTimeout(() => setCurrent(value => (value + 1) % stages.length), interval);
    return () => clearTimeout(timer);
  }, [current, moving]);

  function selectStage(index) {
    setCurrent(index);
    setAutoplay(false);
  }

  function navigateStages(event) {
    const buttons = [...event.currentTarget.querySelectorAll(".roadmap-step")];
    const focused = buttons.indexOf(document.activeElement);
    if (focused < 0) return;

    const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!direction && event.key !== "Home" && event.key !== "End") return;
    event.preventDefault();
    const next = direction
      ? (focused + direction + stages.length) % stages.length
      : event.key === "Home" ? 0 : stages.length - 1;
    selectStage(next);
    buttons[next].focus();
  }

  return (
    <section className="roadmap-hero" aria-labelledby="hero-title" ref={heroRef}
      onFocus={event => setIsFocused(Boolean(event.target.closest(".roadmap-detail, .roadmap-steps")))}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setIsFocused(false); }}
    >
      <div className="roadmap-images" aria-hidden="true" data-moving={moving}>
        {stages.map((item, index) => (
          <picture key={item.label} data-active={index === current}>
            {item.imageMobile && <source media="(max-width: 680px)" srcSet={item.imageMobile} />}
            <img src={item.image} alt="" fetchPriority={index === 0 ? "high" : "low"} decoding="async" />
          </picture>
        ))}
      </div>
      <div className="site-container roadmap-layout">
        <div className="roadmap-main">
          <div className="roadmap-copy">
            <p className="roadmap-location"><Icon name="map-pin" size={17} />Çanakkale Merkez</p>
            <h1 id="hero-title">SRC belgenize<br /> <span>ilk adımı atın.</span></h1>
            <p className="roadmap-description">Yolcu ve yük taşımacılığı için uygun eğitimi seçin. Kayıt ve sınav sürecini Aksiyon SRC ile planlayın.</p>
            <div className="roadmap-actions">
              <a className="button button-primary" href="#egitimler">Eğitimleri incele <Icon name="arrow-down-right" size={18} /></a>
              <a className="button button-outline" href={business.phoneHref}><Icon name="phone" size={17} />Kursu ara</a>
            </div>
          </div>
          <div className="roadmap-detail" id="roadmap-detail" aria-live={autoplay && !reduced ? "off" : "polite"}>
            <div className="roadmap-detail-body" key={stage.label}>
              <p className="roadmap-detail-label">Aşama {String(current + 1).padStart(2, "0")} / {String(stages.length).padStart(2, "0")}</p>
              <h2>{stage.title}</h2>
              <p>{stage.description}</p>
              <a className="text-link" href={stage.link}>{stage.action}<Icon name="arrow-up-right" size={16} /></a>
            </div>
          </div>
        </div>
        <div className="roadmap-bar">
          <div className="roadmap-bar-head">
            <p>Kayıt yol haritası</p>
            {!reduced && (
              <button type="button" className="roadmap-toggle"
                aria-label={autoplay ? "Otomatik geçişi durdur" : "Otomatik geçişi başlat"}
                onClick={() => setAutoplay(value => !value)}
              >
                <Icon name={autoplay ? "pause-line" : "play-line"} size={16} />
                <span>{autoplay ? "Duraklat" : "Oynat"}</span>
              </button>
            )}
          </div>
          <div className="roadmap-steps" role="group" aria-label="Kayıt adımları" onKeyDown={navigateStages}>
            {stages.map((item, index) => (
              <button key={item.label} type="button" className="roadmap-step"
                aria-controls="roadmap-detail" aria-current={index === current ? "step" : undefined}
                data-past={index < current} onClick={() => selectStage(index)}
              >
                <span className="roadmap-step-track" aria-hidden="true">
                  {moving && index === current && <span key={current} style={{ "--stage-duration": `${interval}ms` }} />}
                </span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
