import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { VerifyClient } from "@/components/VerifyClient";

export const metadata: Metadata = {
  title: "Verify Staff & Intern ID | Dopfik Computer Center",
  description:
    "Official QR verification portal for staff and interns of Dopfik Computer Center, DSC Township, White Steel Town, Warri, Delta State.",
};

export default function VerifyPage() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
        <Suspense
          fallback={
            <div className="mx-auto max-w-xl rounded-3xl border border-zinc-200 bg-white p-8 text-center text-sm text-zinc-500">
              Verifying Dopfik Computer Center ID credentials...
            </div>
          }
        >
          <VerifyClient />
        </Suspense>
      </main>
    </div>
  );
}
