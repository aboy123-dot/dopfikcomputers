"use client";

import React from "react";
import { motion } from "framer-motion";
import { Phone, BadgeCheck, IdCard } from "lucide-react";
import { TEAM_MEMBERS, TeamMember } from "@/data/dopfik";

interface TeamSectionProps {
  onSelectForIdCard?: (member: TeamMember) => void;
}

export function TeamSection({ onSelectForIdCard }: TeamSectionProps) {
  return (
    <section id="team" className="bg-zinc-50/75 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-zinc-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Our People
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
            Meet the team behind Dopfik Computer Center.
          </h2>
          <p className="mt-3 text-base text-zinc-600">
            Reach out directly to our Director, Manager, Software Engineer, Operator, or
            Intern at our DSC Township, White Steel Town office.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM_MEMBERS.map((member, idx) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-md"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="relative h-20 w-20 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 shadow-xs">
                    {member.image ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={member.image}
                        alt={`${member.name} — ${member.role}`}
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-blue-800 text-white">
                        <span className="text-xl font-bold tracking-tight">
                          {member.initials}
                        </span>
                        <span className="mt-0.5 font-mono text-[9px] uppercase tracking-widest text-blue-200">
                          Intern
                        </span>
                      </div>
                    )}
                  </div>

                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${member.badgeColor}`}
                  >
                    <BadgeCheck className="h-3.5 w-3.5" />
                    {member.role}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold text-zinc-950">{member.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">{member.bio}</p>
              </div>

              <div className="mt-6 space-y-2.5 border-t border-zinc-100 pt-4">
                <a
                  href={member.telHref}
                  className="flex items-center justify-between rounded-xl border border-zinc-200/80 bg-zinc-50 px-3.5 py-2.5 text-sm font-semibold text-zinc-900 transition hover:border-blue-200 hover:bg-blue-50/60 hover:text-blue-800"
                >
                  <span className="inline-flex items-center gap-2">
                    <Phone className="h-4 w-4 text-blue-600" />
                    <span className="font-mono text-xs sm:text-sm">{member.phone}</span>
                  </span>
                  <span className="text-[11px] font-medium text-zinc-500">Call</span>
                </a>

                {onSelectForIdCard && (
                  <button
                    type="button"
                    onClick={() => onSelectForIdCard(member)}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-zinc-300 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-700 transition hover:border-zinc-950 hover:bg-zinc-950 hover:text-white"
                  >
                    <IdCard className="h-3.5 w-3.5" />
                    Load into ID Card Studio
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
