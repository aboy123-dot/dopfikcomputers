"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import QRCode from "qrcode";
import { toPng } from "html-to-image";
import {
  Download,
  Printer,
  QrCode,
  RefreshCw,
  Upload,
  ExternalLink,
  RotateCw,
  Calendar,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { COMPANY_INFO, TEAM_MEMBERS } from "@/data/dopfik";
import {
  IdCardPayload,
  buildVerificationUrl,
  suggestCardNumber,
} from "@/lib/id-card";
import { IdCardBack, IdCardFront } from "./IdCardPreview";

interface FooterIdStudioProps {
  card: IdCardPayload;
  onChangeCard: React.Dispatch<React.SetStateAction<IdCardPayload>>;
}

const POSITION_PRESETS = [
  "Director",
  "Manager",
  "Software Engineer",
  "Operator",
  "Intern",
  "Graphics Designer",
  "Cyber Café Attendant",
];

const emptySubscribe = () => () => {};
const getClientOrigin = () => window.location.origin;
const getServerOrigin = () => "https://dopfikcomputers.vercel.app";

export function FooterIdStudio({ card, onChangeCard }: FooterIdStudioProps) {
  const { name, position, issuedDate, cardNumber, photoDataUrl } = card;
  const [activeSide, setActiveSide] = useState<"both" | "front" | "back">("both");
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [downloading, setDownloading] = useState<string | null>(null);
  const origin = useSyncExternalStore(emptySubscribe, getClientOrigin, getServerOrigin);

  const frontRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  const verifyUrl = buildVerificationUrl(origin, card);

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(verifyUrl, {
      width: 240,
      margin: 1,
      color: {
        dark: "#09090b",
        light: "#ffffff",
      },
      errorCorrectionLevel: "M",
    })
      .then((dataUrl) => {
        if (active) setQrDataUrl(dataUrl);
      })
      .catch(() => {
        if (active) setQrDataUrl("");
      });

    return () => {
      active = false;
    };
  }, [verifyUrl]);

  const updateField = <K extends keyof IdCardPayload>(
    key: K,
    value: IdCardPayload[K]
  ) => {
    onChangeCard((prev) => ({ ...prev, [key]: value }));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        updateField("photoDataUrl", reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDownload = async (
    target: "front" | "back" | "sheet",
    ref: React.RefObject<HTMLDivElement | null>
  ) => {
    if (!ref.current) return;
    setDownloading(target);
    try {
      const dataUrl = await toPng(ref.current, {
        pixelRatio: 3,
        cacheBust: true,
        backgroundColor: "#ffffff",
      });
      const link = document.createElement("a");
      const safeName = (name.trim() || "dopfik-id")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-");
      link.download = `${safeName}-${cardNumber || "id"}-${target}.png`;
      link.href = dataUrl;
      link.click();
    } finally {
      setDownloading(null);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const relativeVerifyPath = verifyUrl.startsWith(origin)
    ? verifyUrl.slice(origin.length) || "/verify"
    : "/verify";

  return (
    <footer
      id="id-generator"
      className="border-t border-zinc-200 bg-zinc-950 text-white"
    >
      {/* Interactive Staff & Intern ID Card Studio */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="no-print flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
              <QrCode className="h-3.5 w-3.5" />
              Official ID Card Generator &amp; QR Verification
            </div>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Generate &amp; verify Dopfik Staff or Intern ID Cards.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Enter staff or intern details below—including back-dated issue dates—to
              preview the front QR code and back Director signature, then download or
              print. Anyone scanning the QR code is directed here to confirm verified
              status.
            </p>
          </div>

          {/* Quick Presets from Team */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-zinc-400">Quick fill:</span>
            {TEAM_MEMBERS.map((member) => (
              <button
                key={member.id}
                type="button"
                onClick={() =>
                  onChangeCard({
                    name: member.name,
                    position: member.role,
                    cardNumber: member.defaultCardNumber,
                    issuedDate: member.defaultIssuedDate,
                    photoDataUrl: member.image,
                  })
                }
                className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-200 transition hover:border-white/30 hover:bg-white/10"
              >
                {member.name.replace("Mr. ", "").replace("Miss ", "")}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-12">
          {/* Form Inputs */}
          <div className="no-print rounded-3xl border border-white/10 bg-zinc-900/80 p-6 sm:p-7 lg:col-span-5">
            <h3 className="text-base font-semibold text-white">
              ID Card Details
            </h3>
            <p className="mt-1 text-xs text-zinc-400">
              All fields update the live QR verification payload instantly.
            </p>

            <div className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="id-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-zinc-300"
                >
                  Full Name
                </label>
                <input
                  id="id-name"
                  type="text"
                  value={name}
                  onChange={(e) => updateField("name", e.target.value)}
                  placeholder="e.g. Miss Neche"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="id-position"
                  className="block text-xs font-semibold uppercase tracking-wider text-zinc-300"
                >
                  Position / Role
                </label>
                <input
                  id="id-position"
                  type="text"
                  value={position}
                  onChange={(e) => updateField("position", e.target.value)}
                  placeholder="e.g. Intern, Operator, Manager"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none"
                />
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {POSITION_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => updateField("position", preset)}
                      className={`rounded-md px-2 py-0.5 text-[11px] font-medium transition ${
                        position === preset
                          ? "bg-blue-600 text-white"
                          : "bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="id-date"
                    className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-300"
                  >
                    <Calendar className="h-3.5 w-3.5 text-blue-400" />
                    Date of Issue
                  </label>
                  <input
                    id="id-date"
                    type="date"
                    value={issuedDate}
                    onChange={(e) => updateField("issuedDate", e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-zinc-950 px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none [color-scheme:dark]"
                  />
                  <span className="mt-1 block text-[11px] text-zinc-400">
                    Back-dating supported for past records
                  </span>
                </div>

                <div>
                  <label
                    htmlFor="id-number"
                    className="block text-xs font-semibold uppercase tracking-wider text-zinc-300"
                  >
                    ID Card Number
                  </label>
                  <div className="mt-1.5 flex gap-1.5">
                    <input
                      id="id-number"
                      type="text"
                      value={cardNumber}
                      onChange={(e) => updateField("cardNumber", e.target.value)}
                      placeholder="DOP-DSC-005"
                      className="w-full rounded-xl border border-white/15 bg-zinc-950 px-3.5 py-2.5 font-mono text-sm text-white placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => updateField("cardNumber", suggestCardNumber())}
                      title="Generate ID number"
                      className="flex shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 px-3 text-zinc-300 transition hover:bg-white/10 hover:text-white"
                    >
                      <RefreshCw className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300">
                  Passport Photo (Optional)
                </label>
                <div className="mt-1.5 flex flex-wrap items-center gap-3">
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-white/25 bg-zinc-950 px-3.5 py-2 text-xs font-semibold text-zinc-200 transition hover:border-blue-400 hover:text-white">
                    <Upload className="h-3.5 w-3.5" />
                    Upload Photo
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>
                  {photoDataUrl && (
                    <button
                      type="button"
                      onClick={() => updateField("photoDataUrl", undefined)}
                      className="text-xs font-medium text-zinc-400 hover:text-rose-300"
                    >
                      Remove photo (use initials)
                    </button>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid gap-2.5 border-t border-white/10 pt-5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => handleDownload("sheet", sheetRef)}
                  disabled={downloading !== null}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-zinc-950 transition hover:bg-zinc-200 disabled:opacity-60"
                >
                  <Download className="h-4 w-4" />
                  {downloading === "sheet" ? "Exporting..." : "Download Full Card (PNG)"}
                </button>
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/10"
                >
                  <Printer className="h-4 w-4" />
                  Print ID Card
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleDownload("front", frontRef)}
                    disabled={downloading !== null}
                    className="text-zinc-400 underline underline-offset-4 hover:text-white"
                  >
                    Front PNG only
                  </button>
                  <span className="text-zinc-600">•</span>
                  <button
                    type="button"
                    onClick={() => handleDownload("back", backRef)}
                    disabled={downloading !== null}
                    className="text-zinc-400 underline underline-offset-4 hover:text-white"
                  >
                    Back PNG only
                  </button>
                </div>

                <Link
                  href={relativeVerifyPath}
                  className="inline-flex items-center gap-1.5 font-semibold text-emerald-400 hover:text-emerald-300"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Test QR Verification
                  <ExternalLink className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </div>

          {/* Live Front & Back ID Card Preview + Printable Sheet */}
          <div className="lg:col-span-7">
            <div className="no-print mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-zinc-900 p-1">
                {(["both", "front", "back"] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setActiveSide(mode)}
                    className={`rounded-full px-3.5 py-1 text-xs font-semibold capitalize transition ${
                      activeSide === mode
                        ? "bg-white text-zinc-950"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {mode === "both" ? "Front & Back" : `${mode} Side`}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() =>
                  setActiveSide((prev) => (prev === "front" ? "back" : "front"))
                }
                className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-white"
              >
                <RotateCw className="h-3.5 w-3.5" />
                Flip Single View
              </button>
            </div>

            {/* Exportable & Printable ID Sheet */}
            <div
              ref={sheetRef}
              className="print-id-sheet overflow-x-auto rounded-3xl border border-white/10 bg-zinc-900/60 p-6 sm:p-8"
            >
              <div className="flex flex-col items-center gap-6">
                {(activeSide === "both" || activeSide === "front") && (
                  <div>
                    <p className="no-print mb-2 text-center font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                      Front Side • Scannable QR Verification
                    </p>
                    <div ref={frontRef} className="inline-block rounded-2xl bg-white">
                      <IdCardFront card={card} qrDataUrl={qrDataUrl} />
                    </div>
                  </div>
                )}

                {(activeSide === "both" || activeSide === "back") && (
                  <div>
                    <p className="no-print mb-2 text-center font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                      Back Side • Director Signature &amp; Official Seal
                    </p>
                    <div ref={backRef} className="inline-block rounded-2xl bg-white">
                      <IdCardBack card={card} />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer Info Strip */}
      <div className="no-print border-t border-white/10 bg-black/40">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 py-8 text-xs text-zinc-400 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="text-sm font-semibold text-white">{COMPANY_INFO.name}</p>
            <p className="mt-1 flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-blue-400" />
              {COMPANY_INFO.address}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href="tel:+2348037137065"
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-emerald-400" />
              Director: +234 803 713 7065
            </a>
            <a
              href="tel:+2347056517705"
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-blue-400" />
              Manager: +234 705 651 7705
            </a>
          </div>

          <p className="text-zinc-500">
            © 2026 Dopfik Computer Center. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
