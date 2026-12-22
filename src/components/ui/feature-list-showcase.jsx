// Adapted from Feature List Showcase / Felipe Menezes (21st, 27506).
// Keep the controls stationary while the adjacent panel changes.
import React from "react";
import { Button } from "./button.jsx";
import { Icon } from "../../ui/icon.jsx";

export function FeatureListShowcase({
  items,
  onSelect,
  selectedIndex,
  setSelectedIndex,
}) {
  function handleKeyDown(event) {
    const delta = { ArrowDown: 1, ArrowUp: -1, ArrowRight: 1, ArrowLeft: -1 }[
      event.key
    ];
    if (!delta && event.key !== "Home" && event.key !== "End") return;
    event.preventDefault();
    const next = delta
      ? (selectedIndex + delta + items.length) % items.length
      : event.key === "Home"
        ? 0
        : items.length - 1;
    setSelectedIndex(next);
    event.currentTarget.querySelectorAll("button")[next].focus();
  }

  return (
    <div className="course-showcase">
      <div
        className="course-list"
        role="group"
        aria-label="SRC eğitimleri"
        onKeyDown={handleKeyDown}
      >
        {items.map((item, index) => (
          <button
            type="button"
            key={item.id}
            className="course-select"
            id={`course-${index}`}
            aria-pressed={index === selectedIndex}
            aria-controls="course-panel"
            onClick={() => setSelectedIndex(index)}
          >
            <span className="course-code">{item.id}</span>
            <span className="course-name">{item.title}</span>
            <Icon name="arrow-right" size={20} />
          </button>
        ))}
      </div>
      <div
        id="course-panel"
        className="course-visual"
        aria-live="polite"
        aria-atomic="true"
      >
        <div className="course-photo-stack">
          {items.map((item, index) => (
            <img
              key={item.id}
              src={item.image}
              alt=""
              loading="lazy"
              decoding="async"
              data-active={index === selectedIndex}
              style={{ objectPosition: item.imagePosition }}
            />
          ))}
        </div>
        <div className="course-panels">
          {items.map((selected, i) => (
            <div
              className="course-disclosure"
              key={selected.id}
              inert={i !== selectedIndex}
              aria-hidden={i !== selectedIndex}
            >
              <h3>
                {selected.id} · {selected.title}
              </h3>
              <p>{selected.scope}</p>
              <Button asChild className="h-12 px-5">
                <a href="#bilgi-formu" onClick={() => onSelect(selected.id)}>
                  {selected.id} için bilgi al <Icon name="arrow-down-right" />
                </a>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
