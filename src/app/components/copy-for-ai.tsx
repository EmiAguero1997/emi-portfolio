"use client";
import { useEffect, useRef, useState } from "react";
import Icon from "./svg-icon";

export default function CopyForAi({ text }: { text: string }) {
  const [label, setLabel] = useState("Copy for AI");
  const timer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setLabel("Copied!");
    } catch {
      setLabel("Copy failed");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setLabel("Copy for AI"), 2000);
  };

  return (
    <button type="button" className="button button--ghost" onClick={copy}>
      <Icon name="copy" />
      <span aria-live="polite">{label}</span>
    </button>
  );
}
