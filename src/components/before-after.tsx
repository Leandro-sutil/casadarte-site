"use client";

import { useState } from "react";
import { getFinish } from "@/lib/catalog";
import type { Dict } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import { IconArrowLeft, IconArrowRight } from "./icons";
import { RoomScene } from "./wall-scene";

export function BeforeAfter({ locale, dict }: { locale: Locale; dict: Dict }) {
  const [pos, setPos] = useState(50);
  const copy = dict.inspiration.beforeAfter;
  const before = getFinish("white")!;
  const after = getFinish("amber-oak")!;

  return (
    <div>
      <div className="relative aspect-[16/10] select-none overflow-hidden rounded-[1.75rem] border border-line shadow-[0_50px_100px_-45px_rgba(0,0,0,0.95)] sm:aspect-[16/8]">
        {/* depois (fundo) */}
        <div className="absolute inset-0">
          <RoomScene finish={after} pattern="ripado" className="h-full w-full" />
        </div>
        {/* antes (recortado à esquerda) */}
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <RoomScene finish={before} pattern="plano" className="h-full w-full" />
          <div className="absolute inset-0 bg-black/10" />
        </div>

        {/* etiquetas */}
        <span className="pointer-events-none absolute left-4 top-4 rounded-full border border-white/15 bg-ink/70 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-cream backdrop-blur">
          {copy.before}
        </span>
        <span className="pointer-events-none absolute right-4 top-4 rounded-full border border-gold/50 bg-ink/70 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-gold backdrop-blur">
          {copy.after}
        </span>

        {/* handle */}
        <div className="pointer-events-none absolute inset-y-0 z-10 w-px bg-cream/90 shadow-[0_0_20px_rgba(0,0,0,0.6)]" style={{ left: `${pos}%` }}>
          <span className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-cream bg-ink/85 text-cream shadow-2xl backdrop-blur">
            <span className="flex items-center">
              <IconArrowLeft className="h-5 w-5" />
              <IconArrowRight className="-ml-1.5 h-5 w-5" />
            </span>
          </span>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          step={0.1}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={locale === "pt" ? "Arrastar para comparar antes e depois" : "Drag to compare before and after"}
          className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <p className="mt-3 text-center text-xs text-muted">
        {locale === "pt" ? "Arraste para o lado e veja a transformação." : "Drag to the side and see the transformation."}
      </p>
    </div>
  );
}
