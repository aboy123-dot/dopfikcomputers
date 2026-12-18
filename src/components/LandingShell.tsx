"use client";

import React, { useState } from "react";
import { TeamMember } from "@/data/dopfik";
import type { IdCardPayload } from "@/lib/id-card";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { MarqueeBanner } from "./MarqueeBanner";
import { AboutSection } from "./AboutSection";
import { ServicesSection } from "./ServicesSection";
import { TeamSection } from "./TeamSection";
import { TestimonialsSection } from "./TestimonialsSection";
import { FooterIdStudio } from "./FooterIdStudio";

const DEFAULT_ID_CARD: IdCardPayload = {
  name: "Miss Neche",
  position: "Intern",
  cardNumber: "DOP-DSC-005",
  issuedDate: "2026-01-15",
  photoDataUrl: undefined,
};

export function LandingShell() {
  const [cardPayload, setCardPayload] = useState<IdCardPayload>(DEFAULT_ID_CARD);

  const handleSelectMemberForId = (member: TeamMember) => {
    setCardPayload({
      name: member.name,
      position: member.role,
      cardNumber: member.defaultCardNumber,
      issuedDate: member.defaultIssuedDate,
      photoDataUrl: member.image,
    });
    const el = document.getElementById("id-generator");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-white text-zinc-950">
      <div className="no-print">
        <Navbar />
        <main>
          <HeroSection />
          <MarqueeBanner />
          <AboutSection />
          <ServicesSection />
          <TeamSection onSelectForIdCard={handleSelectMemberForId} />
          <TestimonialsSection />
        </main>
      </div>
      <FooterIdStudio card={cardPayload} onChangeCard={setCardPayload} />
    </div>
  );
}
