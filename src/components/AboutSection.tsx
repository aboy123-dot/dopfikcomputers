"use client";

import React from "react";
import { motion } from "framer-motion";
import { Building2, Clock, Award, ShieldCheck, TrendingUp } from "lucide-react";
import { COMPANY_INFO, VOLUME_CHART_DATA } from "@/data/dopfik";

const HIGHLIGHTS = [
  {
    icon: Building2,
    title: "Deep Roots in DSC Township",
    desc: "Located in White Steel Town, Warri—serving generations of Steel Town families, students, engineers, and SMEs.",
  },
  {
    icon: Clock,
    title: "Dependable Turnaround",
    desc: "Fast, accurate typesetting, binding, and online registrations handled calmly by experienced operators.",
  },
  {
    icon: Award,
    title: "Craftsmanship & Modern Tech",
    desc: "Combines traditional business-center precision with contemporary graphic design and in-house software engineering.",
  },
];

export function AboutSection() {
  // Build SVG path for the EvilCharts-inspired smooth service reliability curve
  const width = 420;
  const height = 140;
  const padX = 16;
  const padY = 16;
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;

  const points = VOLUME_CHART_DATA.map((d, idx) => {
    const x = padX + (idx / (VOLUME_CHART_DATA.length - 1)) * innerW;
    const y = padY + innerH - ((d.cyber - 60) / 45) * innerH;
    return { x, y, ...d };
  });

  const linePath = points
    .map((pt, idx) => `${idx === 0 ? "M" : "L"} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(" ");

  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${height - padY} L ${points[0].x.toFixed(1)} ${height - padY} Z`;

  return (
    <section id="about" className="bg-zinc-50/70 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-zinc-700">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
              About Us
            </div>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
              One of DSC Warri&apos;s longest-running business &amp; digital hubs.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-600">
              Situated in the heart of{" "}
              <strong className="font-semibold text-zinc-900">
                {COMPANY_INFO.address}
              </strong>
              , Dopfik Computer Center has earned a reputation built on trust, speed, and
              accuracy. What began as a dependable neighborhood cyber café and documentation
              desk has grown into a full-spectrum digital center.
            </p>
            <p className="mt-3 text-base leading-relaxed text-zinc-600">
              Whether you are submitting an urgent university thesis, printing corporate bids,
              branding a growing Delta State business, or verifying an authorized staff or
              intern ID card, our team delivers every job with personal accountability.
            </p>

            <div className="mt-8 space-y-4">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex gap-4 rounded-2xl border border-zinc-200/80 bg-white p-4 shadow-2xs"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-zinc-950 text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-zinc-950">{item.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-zinc-600">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right BoardUI / EvilCharts-inspired Trust & Output Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-100 pb-5">
                <div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                    Center Performance &amp; Trust Index
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-zinc-950">
                    White Steel Town Service Metrics
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  <TrendingUp className="h-3.5 w-3.5" />
                  99.4% On-Time Delivery
                </span>
              </div>

              {/* 4 Compact BoardUI Stat Tiles */}
              <div className="mt-6 grid grid-cols-2 gap-3.5">
                <div className="rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-4">
                  <p className="text-xs font-medium text-zinc-500">Legacy in DSC Warri</p>
                  <p className="mt-1.5 font-mono text-2xl font-bold text-zinc-950">10+ Yrs</p>
                  <p className="mt-1 text-[11px] text-zinc-500">Continuous operation</p>
                </div>
                <div className="rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-4">
                  <p className="text-xs font-medium text-zinc-500">Documents Processed</p>
                  <p className="mt-1.5 font-mono text-2xl font-bold text-zinc-950">25,000+</p>
                  <p className="mt-1 text-[11px] text-zinc-500">Typeset, printed &amp; bound</p>
                </div>
                <div className="rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-4">
                  <p className="text-xs font-medium text-zinc-500">Core Specialists</p>
                  <p className="mt-1.5 font-mono text-2xl font-bold text-zinc-950">5 Staff</p>
                  <p className="mt-1 text-[11px] text-zinc-500">Director to Intern team</p>
                </div>
                <div className="rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-4">
                  <p className="text-xs font-medium text-zinc-500">Identity Security</p>
                  <p className="mt-1.5 font-mono text-2xl font-bold text-emerald-600">QR Live</p>
                  <p className="mt-1 text-[11px] text-zinc-500">Instant staff verification</p>
                </div>
              </div>

              {/* EvilCharts-style Animated Gradient Area Chart */}
              <div className="mt-6 rounded-2xl border border-zinc-200/80 bg-zinc-50/50 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-zinc-900">
                      Client Satisfaction &amp; Job Volume Trend
                    </p>
                    <p className="text-[11px] text-zinc-500">
                      Cyber Café, Typesetting &amp; Design throughput
                    </p>
                  </div>
                  <span className="font-mono text-xs font-semibold text-blue-700">
                    JAN — JUN
                  </span>
                </div>

                <div className="relative w-full overflow-hidden">
                  <svg
                    viewBox={`0 0 ${width} ${height}`}
                    className="h-36 w-full overflow-visible"
                    role="img"
                    aria-label="Service reliability and volume trend chart"
                  >
                    <defs>
                      <linearGradient id="dopfikChartGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#2563eb" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#2563eb" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>

                    {[0.25, 0.5, 0.75].map((ratio) => (
                      <line
                        key={ratio}
                        x1={padX}
                        x2={width - padX}
                        y1={padY + innerH * ratio}
                        y2={padY + innerH * ratio}
                        stroke="#e4e4e7"
                        strokeDasharray="4 4"
                        strokeWidth="1"
                      />
                    ))}

                    <motion.path
                      d={areaPath}
                      fill="url(#dopfikChartGrad)"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7 }}
                    />
                    <motion.path
                      d={linePath}
                      fill="none"
                      stroke="#1d4ed8"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.0, ease: "easeOut" }}
                    />

                    {points.map((pt) => (
                      <g key={pt.month}>
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r="4"
                          fill="#ffffff"
                          stroke="#1d4ed8"
                          strokeWidth="2"
                        />
                        <text
                          x={pt.x}
                          y={height - 2}
                          textAnchor="middle"
                          className="fill-zinc-400 font-mono text-[10px]"
                        >
                          {pt.month}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between rounded-2xl bg-zinc-950 px-4 py-3 text-white">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  <span className="text-xs font-medium">
                    Open Monday – Saturday at White Steel Town, DSC
                  </span>
                </div>
                <a
                  href="#team"
                  className="text-xs font-semibold text-blue-300 hover:text-blue-200"
                >
                  Contact Team →
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
