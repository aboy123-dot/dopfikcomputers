"use client";

import React from "react";
import { MARQUEE_ITEMS } from "@/data/dopfik";

export function MarqueeBanner() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="relative overflow-hidden border-y border-zinc-200 bg-zinc-950 py-3.5 text-white">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-zinc-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-zinc-950 to-transparent" />

      <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap hover:[animation-play-state:paused]">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8">
            <span className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-100">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
              {item}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
