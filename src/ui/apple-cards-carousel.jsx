// Aceternity UI / Manu Arora — Apple Cards Carousel.
// Source: https://ui.aceternity.com/registry/apple-cards-carousel.json
// Original registry saved in vendor/aceternity. Tailwind classes translated to
// local CSS, Next Image replaced with img, overlay handled by Radix for focus.
import React, { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { useMotionPreference } from "./use-motion-preference.js";
import { Icon } from "./icon.jsx";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "./dialog.jsx";
import "./apple-cards-carousel.css";

export function Carousel({ items }) {
  const carouselRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const reducedMotion = useMotionPreference();

  function checkScrollability() {
    const node = carouselRef.current;
    if (!node) return;
    setCanScrollLeft(node.scrollLeft > 2);
    setCanScrollRight(node.scrollLeft < node.scrollWidth - node.clientWidth - 2);
  }

  useEffect(() => {
    checkScrollability();
    const observer = new ResizeObserver(checkScrollability);
    observer.observe(carouselRef.current);
    return () => observer.disconnect();
  }, []);

  function scroll(direction) {
    const node = carouselRef.current;
    const card = node?.querySelector(".apple-card-item");
    node?.scrollBy({ left: direction * ((card?.offsetWidth || 300) + 20), behavior: reducedMotion ? "instant" : "smooth" });
  }

  return (
    <div className="apple-carousel">
      <div className="apple-carousel-viewport" ref={carouselRef} onScroll={checkScrollability}>
        <div className="apple-carousel-track">
          {items.map((item, index) => (
            <motion.div className="apple-card-item" key={item.key || index}
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.5, delay: 0.12 * index, ease: "easeOut" }}>
              {item}
            </motion.div>
          ))}
        </div>
      </div>
      <div className="apple-carousel-controls" aria-label="Eğitim kartlarını kaydır">
        <span>Dört belge. Size uygun kapsam.</span>
        <div>
          <button type="button" onClick={() => scroll(-1)} disabled={!canScrollLeft} aria-label="Önceki eğitimler"><Icon name="arrow-left" size={21} /></button>
          <button type="button" onClick={() => scroll(1)} disabled={!canScrollRight} aria-label="Sonraki eğitimler"><Icon name="arrow-right" size={21} /></button>
        </div>
      </div>
    </div>
  );
}

export function Card({ card }) {
  const reducedMotion = useMotionPreference();
  return (
    <Dialog>
      <DialogTrigger asChild>
        <motion.button type="button" className="apple-card" aria-label={card.label || `${card.category} eğitimi hakkında bilgi al`}
          whileHover={reducedMotion ? undefined : { scale: 1.015 }} transition={{ duration: 0.25 }}>
          <img src={card.src} alt="" loading="lazy" decoding="async" style={{ objectPosition: card.position }} />
          <div className="apple-card-shade" />
          <div className="apple-card-heading"><p>{card.category}</p><h3>{card.title}</h3></div>
          <span className="apple-card-open" aria-hidden="true"><Icon name="plus" size={21} /></span>
        </motion.button>
      </DialogTrigger>
      <DialogContent className="apple-card-dialog sm:max-w-[850px]">
        <img className="apple-detail-photo" src={card.src} alt="" style={{ objectPosition: card.position }} />
        <div className="apple-detail-content">
          <p className="dialog-kicker">{card.category}</p>
          <DialogTitle>{card.title}</DialogTitle>
          <DialogDescription>{card.description}</DialogDescription>
          {card.content}
        </div>
      </DialogContent>
    </Dialog>
  );
}
