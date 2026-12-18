"use client";

import React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  ShieldAlert,
  MapPin,
  Calendar,
  Hash,
  UserCheck,
  ArrowLeft,
  Phone,
  BadgeCheck,
} from "lucide-react";
import { COMPANY_INFO } from "@/data/dopfik";
import {
  decodeVerificationParams,
  formatIssuedDate,
  computeCardChecksum,
} from "@/lib/id-card";
import { DirectorSignature } from "./DirectorSignature";

export function VerifyClient() {
  const searchParams = useSearchParams();

  const result = decodeVerificationParams({
    d: searchParams.get("d"),
    name: searchParams.get("name"),
    position: searchParams.get("position"),
    id: searchParams.get("id"),
    issued: searchParams.get("issued"),
  });

  if (!result.valid || !result.payload) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mx-auto max-w-xl rounded-3xl border border-rose-200 bg-white p-8 shadow-sm"
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
          <ShieldAlert className="h-7 w-7" />
        </div>
        <h1 className="mt-5 text-2xl font-bold tracking-tight text-zinc-950">
          Unable to Verify ID Card
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-zinc-600">
          {result.reason ??
            "This verification link is incomplete or could not be authenticated."}
        </p>

        <div className="mt-6 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 text-xs text-zinc-600">
          To verify a staff member or intern, scan the QR code printed on the front of an
          official <strong>Dopfik Computer Center</strong> ID card, or issue a valid card
          from the ID Card Studio on our homepage.
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="/#id-generator"
            className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-zinc-800"
          >
            Go to ID Card Studio
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-5 py-2.5 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-50"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Dopfik Home
          </Link>
        </div>
      </motion.div>
    );
  }

  const { payload, category } = result;
  const verificationHash = computeCardChecksum(payload);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto max-w-2xl overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-[0_24px_60px_-24px_rgba(15,23,42,0.12)]"
    >
      {/* Verified Banner */}
      <div className="border-b border-emerald-200/80 bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-6 text-white sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
              <ShieldCheck className="h-7 w-7 text-white" />
            </div>
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-100">
                Dopfik Official Verification
              </span>
              <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
                Verified {category} at Dopfik Computer Center
              </h1>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-emerald-700 shadow-xs">
            <BadgeCheck className="h-4 w-4" />
            AUTHENTIC
          </span>
        </div>
      </div>

      {/* Bearer Details */}
      <div className="p-6 sm:p-8">
        <p className="text-sm leading-relaxed text-zinc-600">
          This confirms that <strong className="text-zinc-950">{payload.name}</strong> is
          recognized as an authorized{" "}
          <strong className="text-zinc-950">{payload.position}</strong> affiliated with{" "}
          <strong className="text-zinc-950">{COMPANY_INFO.name}</strong>,{" "}
          {COMPANY_INFO.address}.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              <UserCheck className="h-3.5 w-3.5 text-blue-600" />
              Full Name
            </div>
            <p className="mt-1.5 text-base font-bold text-zinc-950">{payload.name}</p>
          </div>

          <div className="rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              <BadgeCheck className="h-3.5 w-3.5 text-emerald-600" />
              Position / Status
            </div>
            <p className="mt-1.5 text-base font-bold text-zinc-950">
              {payload.position}{" "}
              <span className="ml-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-800">
                {category}
              </span>
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              <Hash className="h-3.5 w-3.5 text-zinc-600" />
              ID Card Number
            </div>
            <p className="mt-1.5 font-mono text-base font-bold text-zinc-950">
              {payload.cardNumber}
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              <Calendar className="h-3.5 w-3.5 text-blue-600" />
              Date of Issue
            </div>
            <p className="mt-1.5 text-base font-bold text-zinc-950">
              {formatIssuedDate(payload.issuedDate)}
            </p>
          </div>
        </div>

        {/* Director Attestation & Office Contact */}
        <div className="mt-6 flex flex-col justify-between gap-6 rounded-2xl border border-zinc-200 bg-zinc-50/50 p-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              Authorized By
            </p>
            <DirectorSignature className="mt-1 h-10 w-40" strokeColor="#0f172a" />
            <p className="mt-1 text-sm font-bold text-zinc-950">
              {COMPANY_INFO.directorName}
            </p>
            <p className="text-xs text-zinc-500">Director • Dopfik Computer Center</p>
          </div>

          <div className="space-y-1.5 text-xs text-zinc-600 sm:text-right">
            <p className="inline-flex items-center gap-1.5 font-medium text-zinc-800 sm:justify-end">
              <MapPin className="h-3.5 w-3.5 text-blue-600" />
              {COMPANY_INFO.address}
            </p>
            <p className="inline-flex items-center gap-1.5 sm:justify-end">
              <Phone className="h-3.5 w-3.5 text-emerald-600" />
              {COMPANY_INFO.directorPhone} / {COMPANY_INFO.managerPhone}
            </p>
            <p className="font-mono text-[10px] text-zinc-400">
              VERIFICATION CODE: {verificationHash}
            </p>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-zinc-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Visit Dopfik Computer Center
          </Link>
          <Link
            href="/#id-generator"
            className="text-xs font-semibold text-blue-700 hover:underline"
          >
            Issue another ID card →
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
