"use client";
import { useEffect } from "react";
import Icon from "./svg-icon";
import { MODE_KEY } from "./mode";

export default function ModeToggle() {
  // Follow the system until the visitor picks a mode.
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const follow = () => {
      let saved = null;
      try { saved = localStorage.getItem(MODE_KEY); } catch {}
      if (!saved) document.documentElement.dataset.mode = media.matches ? "dark" : "light";
    };
    media.addEventListener("change", follow);
    return () => media.removeEventListener("change", follow);
  }, []);

  const toggle = () => {
    const root = document.documentElement;
    const mode = root.dataset.mode === "dark" ? "light" : "dark";
    root.dataset.mode = mode;
    try { localStorage.setItem(MODE_KEY, mode); } catch {}
  };

  return (
    <button className="mode-toggle" type="button" onClick={toggle} aria-label="Switch between light and dark mode" title="Light / dark mode">
      <span className="mode-toggle__icon mode-toggle__icon--sun"><Icon name="sun" /></span>
      <span className="mode-toggle__icon mode-toggle__icon--moon"><Icon name="moon" /></span>
    </button>
  );
}
