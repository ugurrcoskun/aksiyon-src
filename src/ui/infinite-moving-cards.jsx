// Aceternity UI / Manu Arora — Infinite Moving Cards.
// Source: https://ui.aceternity.com/registry/infinite-moving-cards.json
// CSS translation; declarative duplicates replace cloneNode for React lifecycle
// safety. Adds pause, focus, reduced-motion and offscreen handling.
import React, { useEffect, useRef, useState } from "react";
import { useMotionPreference } from "./use-motion-preference.js";
import { Icon } from "./icon.jsx";
import "./infinite-moving-cards.css";

export function InfiniteMovingCards({ items }) {
  const root = useRef(null);
  const reducedMotion = useMotionPreference();
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={root} className="moving-cards-block">
      <div className="moving-cards-window" data-paused={paused || !visible || reducedMotion}>
        <ul className="moving-cards-track">
          {[0, 1].map(copy => items.map(item => (
            <li key={`${copy}-${item.name}`} className="moving-quote" aria-hidden={copy === 1 ? true : undefined}>
              <figure>
                <blockquote>{item.quote}</blockquote>
                <figcaption><strong>{item.name}</strong><span>{item.title}</span></figcaption>
              </figure>
            </li>
          )))}
        </ul>
      </div>
      {!reducedMotion && <button className="moving-cards-pause" type="button" onClick={() => setPaused(!paused)} aria-pressed={paused}>
        <Icon name={paused ? "play-line" : "pause-line"} size={15} />{paused ? "Yorumları oynat" : "Yorumları duraklat"}
      </button>}
    </div>
  );
}
