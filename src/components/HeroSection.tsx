"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  MapPin,
  QrCode,
} from "lucide-react";
import { HERO_SLIDES, TEAM_MEMBERS } from "@/data/dopfik";

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused]);

  const current = HERO_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative overflow-hidden bg-white pb-12 pt-10 sm:pb-16 sm:pt-16 lg:pt-20"
    >
      {/* Crisp white architectural grid backdrop (kobra.systems / uiarc.dev inspired) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_65%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-gradient-to-b from-blue-50/80 via-slate-50/50 to-transparent blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top White Slide Status Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/90 px-3.5 py-1.5 text-xs font-medium text-zinc-700 shadow-xs">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
            <span>One of DSC Warri&apos;s Longest-Standing Business Centers</span>
            <span className="hidden text-zinc-300 sm:inline">|</span>
            <span className="hidden items-center gap-1 font-semibold text-zinc-900 sm:inline-flex">
              <MapPin className="h-3 w-3 text-blue-600" />
              White Steel Town
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-2.5 py-1 shadow-xs">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}: ${slide.highlight}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? "w-7 bg-zinc-950"
                      : "w-2 bg-zinc-300 hover:bg-zinc-400"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous slide"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-50"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next slide"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-50"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* White Framer Motion Slide Deck */}
        <div className="rounded-3xl border border-zinc-200/90 bg-white/95 p-6 shadow-[0_20px_60px_-24px_rgba(15,23,42,0.08)] sm:p-10 lg:p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12"
            >
              {/* Left Column: Crisp Editorial White Slide Copy */}
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50/70 px-3 py-1 text-xs font-semibold text-blue-700">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{current.eyebrow}</span>
                </div>

                <h1 className="mt-5 text-3xl font-bold tracking-tight text-zinc-950 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
                  {current.headline}
                </h1>

                <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg">
                  {current.subheadline}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href={current.ctaHref}
                    className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-zinc-800"
                  >
                    {current.ctaLabel}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#id-generator"
                    className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-5 py-3 text-sm font-semibold text-zinc-800 transition hover:border-zinc-300 hover:bg-zinc-50"
                  >
                    <QrCode className="h-4 w-4 text-blue-600" />
                    Staff &amp; Intern ID Studio
                  </a>
                </div>

                {/* Slide Quick Metrics */}
                <div className="mt-9 grid max-w-md grid-cols-2 gap-4 border-t border-zinc-100 pt-6">
                  {current.metrics.map((metric) => (
                    <div key={metric.label} className="flex flex-col">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                        {metric.label}
                      </span>
                      <span className="mt-1 text-base font-semibold text-zinc-900">
                        {metric.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Framed White Slide Visual Card */}
              <div className="lg:col-span-5">
                <div className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50 p-2 shadow-sm">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-zinc-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={current.image}
                      alt={current.imageAlt}
                      className="h-full w-full object-cover object-center transition-transform duration-700"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-zinc-950/75 via-zinc-950/25 to-transparent p-4">
                      <div className="flex items-center justify-between text-white">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                          <span className="text-xs font-semibold tracking-wide">
                            {current.highlight}
                          </span>
                        </div>
                        <span className="rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[11px] backdrop-blur-sm">
                          0{activeIndex + 1} / 0{HERO_SLIDES.length}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slide Quick Selector Tabs */}
          <div className="mt-8 grid grid-cols-2 gap-2 border-t border-zinc-100 pt-5 sm:grid-cols-4">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`group flex flex-col rounded-xl border px-3.5 py-2.5 text-left transition ${
                    isActive
                      ? "border-zinc-900 bg-zinc-950 text-white"
                      : "border-zinc-200/80 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50"
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] font-semibold uppercase tracking-wider ${
                      isActive ? "text-blue-300" : "text-zinc-400"
                    }`}
                  >
                    Slide 0{idx + 1}
                  </span>
                  <span className="mt-0.5 truncate text-xs font-semibold sm:text-sm">
                    {slide.highlight}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Team Circle Image Cluster anchored near the bottom of the Hero Page */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="mt-8 flex flex-col items-center justify-center"
        >
          <a
            href="#team"
            className="group inline-flex flex-col items-center gap-3 rounded-full border border-zinc-200 bg-white px-5 py-3 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md sm:flex-row sm:gap-4 sm:pr-6"
          >
            <div className="flex -space-x-3">
              {TEAM_MEMBERS.map((member) => (
                <div
                  key={member.id}
                  title={`${member.name} — ${member.role}`}
                  className="relative h-11 w-11 overflow-hidden rounded-full border-2 border-white bg-zinc-100 shadow-xs ring-1 ring-zinc-200 transition-transform duration-300 group-hover:scale-105"
                >
                  {member.image ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={member.image}
                      alt={member.name}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-800 to-blue-700 text-xs font-bold text-white">
                      {member.initials}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2 text-center sm:text-left">
              <div>
                <p className="text-xs font-semibold text-zinc-950">
                  Meet Our DSC Township Team
                </p>
                <p className="text-[11px] text-zinc-500">
                  Director, Manager, Software Engineer, Operator &amp; Intern
                </p>
              </div>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-zinc-700 transition group-hover:bg-zinc-950 group-hover:text-white">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
