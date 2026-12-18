"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/dopfik";

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-zinc-700">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
              Testimonials
            </div>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
              Trusted across DSC Township &amp; Warri.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-zinc-600">
            Feedback from students, engineers, and businesses who rely on Dopfik Computer
            Center daily.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <motion.blockquote
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="flex flex-col justify-between rounded-3xl border border-zinc-200/90 bg-zinc-50/50 p-6 shadow-2xs sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-500">
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="h-5 w-5 text-zinc-300" />
                </div>

                <p className="mt-5 text-sm leading-relaxed text-zinc-700 sm:text-base">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <footer className="mt-6 flex items-center justify-between border-t border-zinc-200/70 pt-4">
                <div>
                  <div className="text-sm font-bold text-zinc-950">{item.author}</div>
                  <div className="text-xs text-zinc-500">{item.context}</div>
                </div>
                <span className="rounded-full border border-zinc-200 bg-white px-2.5 py-1 text-[11px] font-medium text-zinc-700">
                  {item.serviceTag}
                </span>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
