import React, { useEffect, useSyncExternalStore } from "react";
import { Button } from "../components/ui/button.jsx";
import { Icon } from "./icon.jsx";

const storageKey = "aksiyon-theme";
const eventName = "aksiyon-theme-change";
function savedTheme() {
  try { return localStorage.getItem(storageKey); } catch { return null; }
}
function applyTheme(theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  document.documentElement.style.colorScheme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#101010" : "#ffffff");
  window.dispatchEvent(new Event(eventName));
}
function subscribe(listener) {
  window.addEventListener(eventName, listener);
  return () => window.removeEventListener(eventName, listener);
}
const getSnapshot = () => document.documentElement.classList.contains("dark");
const getServerSnapshot = () => true;

export function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () => {
      const saved = savedTheme();
      applyTheme(saved === "light" || saved === "dark" ? saved : media.matches ? "dark" : "light");
    };
    sync();
    media.addEventListener("change", sync);
    window.addEventListener("storage", sync);
    return () => {
      media.removeEventListener("change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  function toggle() {
    const theme = dark ? "light" : "dark";
    try { localStorage.setItem(storageKey, theme); } catch { /* Theme still works without storage. */ }
    applyTheme(theme);
  }

  return <Button type="button" variant="outline" size="icon" className="theme-toggle"
    onClick={toggle} aria-label={dark ? "Açık moda geç" : "Koyu moda geç"} title={dark ? "Açık moda geç" : "Koyu moda geç"}>
    <span className="theme-sun"><Icon name="sun" size={19} /></span>
    <span className="theme-moon"><Icon name="moon" size={19} /></span>
  </Button>;
}
