"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, Terminal, Globe, FileText, Palette, ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/dopfik";

const SERVICE_ICONS = {
  "cyber-cafe": Globe,
  "typesetting-documentation": FileText,
  "graphics-design": Palette,
  "software-tech": Terminal,
} as const;

export function ServicesSection() {
  return (
    <section id="services" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-zinc-200 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-zinc-700">
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-950" />
              Our Services
            </div>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
              Everything you need from paper to production code.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-600">
            Walk into our DSC Township office for everyday cyber café access, polished
            documentation, standout graphics, or modern digital engineering.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {SERVICES.map((service, idx) => {
            const Icon =
              SERVICE_ICONS[service.id as keyof typeof SERVICE_ICONS] ?? Globe;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group flex flex-col overflow-hidden rounded-3xl border border-zinc-200/90 bg-white shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-lg"
              >
                {/* Visual Top */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-zinc-100 bg-zinc-50">
                  {service.image ? (
                    <>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={service.image}
                        alt={service.imageAlt ?? service.title}
                        className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                      <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1 font-mono text-[11px] font-semibold text-zinc-900 shadow-xs backdrop-blur-sm">
                        {service.category}
                      </div>
                    </>
                  ) : (
                    /* Interactive Kobra/UIarc-style Software Engineering visual card */
                    <div className="relative flex h-full w-full flex-col justify-between bg-zinc-950 p-6 text-white">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-[11px] font-semibold text-blue-300">
                          {service.category}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                        </div>
                      </div>

                      <div className="my-3 rounded-2xl border border-white/10 bg-zinc-900/90 p-4 font-mono text-xs leading-relaxed text-zinc-300 shadow-inner">
                        <div className="text-zinc-500">{`// Dopfik Digital & Verification Stack`}</div>
                        <div className="mt-1">
                          <span className="text-blue-400">const</span>{" "}
                          <span className="text-emerald-300">dopfikStudio</span> = {"{"}
                        </div>
                        <div className="pl-4">
                          location:{" "}
                          <span className="text-amber-300">&quot;DSC White Steel Town&quot;</span>,
                        </div>
                        <div className="pl-4">
                          engineer:{" "}
                          <span className="text-amber-300">&quot;Mr. Emmanuel .I&quot;</span>,
                        </div>
                        <div className="pl-4">
                          capabilities: [
                          <span className="text-emerald-300">&quot;Next.js&quot;</span>,{" "}
                          <span className="text-emerald-300">&quot;QR IDs&quot;</span>,{" "}
                          <span className="text-emerald-300">&quot;IT&quot;</span>],
                        </div>
                        <div>{"};"}</div>
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-zinc-400">
                        <span>In-house Web &amp; Business Automation</span>
                        <span className="font-mono text-emerald-400">READY</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Body Content */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-900">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600">
                        {service.turnaround}
                      </span>
                    </div>

                    <h3 className="mt-4 text-xl font-bold tracking-tight text-zinc-950">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                      {service.description}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {service.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-sm text-zinc-700">
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-700">
                            <Check className="h-3 w-3" />
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-zinc-100 pt-4">
                    <a
                      href="#team"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-950 transition hover:text-blue-700"
                    >
                      Speak with an operator
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <span className="font-mono text-[11px] text-zinc-400">
                      DSC • WARRI
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
