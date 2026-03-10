"use client";

import { useState } from "react";

export default function PlaygroundEmbed({ src, title, height = 600 }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2.5 bg-surface border-b border-border">
        <span className="text-sm font-semibold text-text truncate">{title}</span>
        <div className="flex gap-2 shrink-0">
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-xs px-3 py-1 rounded-md bg-primary/20 text-primary-light hover:bg-primary/30 transition-colors"
          >
            {expanded ? "Reducir" : "Expandir"}
          </button>
          <a
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs px-3 py-1 rounded-md bg-accent/20 text-accent hover:bg-accent/30 transition-colors"
          >
            Abrir ↗
          </a>
        </div>
      </div>
      <iframe
        src={src}
        title={title}
        className="w-full border-0 bg-surface"
        style={{ height: expanded ? "90vh" : `${height}px` }}
      />
    </div>
  );
}
