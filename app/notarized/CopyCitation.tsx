"use client";

import { useState } from "react";

export function CopyCitation({ text }: { text: string }) {
  const [label, setLabel] = useState("Copy citation");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setLabel("Copied");
    } catch (error) {
      console.error("Copy failed", error);
      setLabel("Copy failed, select the text above");
    }
    window.setTimeout(() => setLabel("Copy citation"), 2000);
  };

  return (
    <button type="button" className="nz-btn" onClick={copy}>
      {label}
    </button>
  );
}
