"use client";

import React from "react";
import { ShieldCheck, MapPin, Phone } from "lucide-react";
import { DirectorSignature } from "./DirectorSignature";
import { COMPANY_INFO, IdCardPayload } from "@/lib/id-card-types";
import { classifyPosition, formatIssuedDate } from "@/lib/id-card";

interface IdCardSideProps {
  card: IdCardPayload;
  qrDataUrl: string;
}

function getInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "DC";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function IdCardFront({ card, qrDataUrl }: IdCardSideProps) {
  const category = classifyPosition(card.position);

  return (
    <div className="relative flex h-[270px] w-[428px] shrink-0 flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200 bg-white text-zinc-950 shadow-md select-none">
      {/* Top Official Header Band */}
      <div className="relative flex items-center justify-between bg-zinc-950 px-5 py-3.5 text-white">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-xs font-extrabold tracking-tighter text-zinc-950">
            DC
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider leading-none">
              {COMPANY_INFO.name}
            </p>
            <p className="mt-1 text-[9px] font-medium text-zinc-300 leading-none">
              DSC Township • White Steel Town, Warri
            </p>
          </div>
        </div>

        <span className="rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-emerald-300">
          {category} ID
        </span>
      </div>

      {/* Subtle watermark accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-12 h-36 w-36 rounded-full bg-blue-50/70 blur-2xl"
      />

      {/* Middle Identity Content */}
      <div className="relative flex items-center justify-between gap-4 px-5 py-3">
        <div className="flex items-center gap-3.5 min-w-0">
          {/* Passport / Portrait Frame */}
          <div className="h-22 w-20 shrink-0 overflow-hidden rounded-xl border-2 border-zinc-200 bg-zinc-100 shadow-2xs">
            {card.photoDataUrl ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={card.photoDataUrl}
                alt={card.name || "Cardholder"}
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-800 to-blue-700 text-white">
                <span className="text-lg font-bold tracking-tight">
                  {getInitials(card.name)}
                </span>
                <span className="mt-0.5 text-[8px] uppercase tracking-widest text-blue-200">
                  Dopfik
                </span>
              </div>
            )}
          </div>

          <div className="min-w-0">
            <p className="text-[9px] font-semibold uppercase tracking-widest text-blue-700">
              Official Personnel Card
            </p>
            <h4 className="mt-0.5 truncate text-base font-bold tracking-tight text-zinc-950">
              {card.name.trim() || "Full Name"}
            </h4>
            <div className="mt-1 inline-flex items-center rounded-md bg-zinc-100 px-2 py-0.5 text-[11px] font-semibold text-zinc-800">
              {card.position.trim() || "Staff / Intern"}
            </div>

            <div className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-1 text-[10px]">
              <div>
                <span className="block text-[8px] font-semibold uppercase tracking-wider text-zinc-400">
                  ID Number
                </span>
                <span className="font-mono font-bold text-zinc-900">
                  {card.cardNumber.trim() || "DOP-DSC-000"}
                </span>
              </div>
              <div>
                <span className="block text-[8px] font-semibold uppercase tracking-wider text-zinc-400">
                  Issued Date
                </span>
                <span className="font-semibold text-zinc-900">
                  {formatIssuedDate(card.issuedDate)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Live Scannable QR Code */}
        <div className="flex shrink-0 flex-col items-center rounded-xl border border-zinc-200 bg-white p-1.5 shadow-2xs">
          {qrDataUrl ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={qrDataUrl}
              alt="Scan to verify Dopfik ID card"
              className="h-[78px] w-[78px]"
            />
          ) : (
            <div className="flex h-[78px] w-[78px] items-center justify-center bg-zinc-100 text-[9px] text-zinc-400">
              QR
            </div>
          )}
          <span className="mt-0.5 font-mono text-[8px] font-semibold uppercase tracking-wider text-zinc-500">
            Scan Verify
          </span>
        </div>
      </div>

      {/* Bottom Verification Strip */}
      <div className="flex items-center justify-between border-t border-zinc-100 bg-zinc-50 px-5 py-2 text-[9px] text-zinc-600">
        <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
          <ShieldCheck className="h-3 w-3" />
          Scan QR to verify active status
        </span>
        <span className="font-mono font-semibold text-zinc-500">WARRI • DELTA STATE</span>
      </div>
    </div>
  );
}

export function IdCardBack({ card }: { card: IdCardPayload }) {
  return (
    <div className="relative flex h-[270px] w-[428px] shrink-0 flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200 bg-white text-zinc-950 shadow-md select-none">
      {/* Top Magnetic / Security Stripe */}
      <div className="bg-zinc-950 px-5 py-2.5 text-white">
        <div className="flex items-center justify-between text-[9px] font-mono uppercase tracking-widest text-zinc-300">
          <span>Authorization &amp; Verification Notice</span>
          <span>{card.cardNumber.trim() || "DOP-DSC-000"}</span>
        </div>
      </div>

      {/* Middle Attestation & Contact */}
      <div className="flex-1 px-5 py-3.5">
        <p className="text-[10.5px] leading-relaxed text-zinc-700">
          This identification card is the official property of{" "}
          <strong className="font-semibold text-zinc-950">
            Dopfik Computer Center
          </strong>
          . It certifies that{" "}
          <strong className="font-semibold text-zinc-950">
            {card.name.trim() || "the bearer"}
          </strong>{" "}
          serves as{" "}
          <strong className="font-semibold text-zinc-950">
            {card.position.trim() || "Personnel"}
          </strong>{" "}
          and may be verified anytime by scanning the QR code on the front of this card.
        </p>

        <div className="mt-3 grid grid-cols-2 gap-3 rounded-xl border border-zinc-100 bg-zinc-50/80 p-2.5 text-[9.5px] text-zinc-700">
          <div className="flex items-start gap-1.5">
            <MapPin className="mt-0.5 h-3 w-3 shrink-0 text-blue-700" />
            <span>DSC Township, White Steel Town, Warri, Delta State</span>
          </div>
          <div className="flex items-start gap-1.5">
            <Phone className="mt-0.5 h-3 w-3 shrink-0 text-blue-700" />
            <span>
              Director: +234 803 713 7065
              <br />
              Manager: +234 705 651 7705
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Director Signature & Official Seal */}
      <div className="flex items-end justify-between border-t border-zinc-100 bg-zinc-50/60 px-5 py-2.5">
        <div>
          <DirectorSignature className="h-9 w-36" strokeColor="#0f172a" />
          <div className="mt-0.5 border-t border-zinc-300 pt-0.5">
            <p className="text-[10px] font-bold text-zinc-950">Mr. Domkpa Dominic</p>
            <p className="text-[8.5px] font-medium uppercase tracking-wider text-zinc-500">
              Director • Dopfik Computer Center
            </p>
          </div>
        </div>

        {/* Crisp Official Stamp Seal */}
        <div className="flex h-14 w-14 flex-col items-center justify-center rounded-full border-2 border-dashed border-blue-700/50 bg-blue-50/50 text-center">
          <span className="font-mono text-[7px] font-bold uppercase tracking-wider text-blue-800">
            VERIFIED
          </span>
          <span className="text-[8px] font-extrabold text-zinc-950">DOPFIK</span>
          <span className="font-mono text-[6.5px] text-zinc-500">DSC WARRI</span>
        </div>
      </div>
    </div>
  );
}
