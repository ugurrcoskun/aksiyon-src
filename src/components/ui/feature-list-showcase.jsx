// Adapted from Feature List Showcase / Felipe Menezes (ui.flexnative.com).
// Retrieved through 21st MCP, component 27506. Original: vendor/21st/.
// Keeps selection, expanding description and crossfading media. Adds native
// disclosure labels and keyboard navigation; uses the project's Button/tokens.
import React, { useState } from "react";
import { Button } from "./button.jsx";

export function FeatureListShowcase({ items, onSelect }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selected = items[selectedIndex];

  function handleKeyDown(event) {
    const movement = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (!movement && event.key !== "Home" && event.key !== "End") return;
    event.preventDefault();
    const next = movement
      ? (selectedIndex + movement + items.length) % items.length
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
        aria-label="SRC eğitimleri"
        onKeyDown={handleKeyDown}
      >
        {items.map((item, index) => {
          const active = index === selectedIndex;
          return (
            <div className="course-option" key={item.id} data-active={active}>
              <Button
                type="button"
                variant="ghost"
                className="course-select h-auto w-full justify-start whitespace-normal rounded-none px-0 py-6 hover:bg-transparent dark:hover:bg-transparent"
                id={`course-${index}`}
                onClick={() => setSelectedIndex(index)}
                aria-expanded={active}
                aria-controls={`course-description-${index}`}
              >
                <span className="course-code">{item.id}</span>
                <span className="course-name">{item.title}</span>
              </Button>
              <div
                className="course-disclosure"
                id={`course-description-${index}`}
                hidden={!active}
              >
                <p>{item.scope}</p>
                <a
                  className="inline-link"
                  href="#iletisim"
                  onClick={() => onSelect(item.id)}
                >
                  {item.id} için bilgi al
                </a>
              </div>
            </div>
          );
        })}
      </div>
      <figure className="course-visual" aria-labelledby="course-caption">
        <div className="course-photo-stack">
          {items.map((item, index) => (
            <img
              key={item.id}
              src={item.image}
              alt=""
              width="800"
              height="1000"
              loading="lazy"
              decoding="async"
              data-active={index === selectedIndex}
              style={{ objectPosition: item.imagePosition }}
            />
          ))}
        </div>
        <figcaption id="course-caption">
          <span>{selected.category}</span>
          <span>{selected.range}</span>
        </figcaption>
      </figure>
    </div>
  );
}
