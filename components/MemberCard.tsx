"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { ACCENTS, TEXT_COLORS, type TeamMember } from "@/data/team";
import { SocialLinks } from "./SocialLinks";

interface MemberCardProps {
  member: TeamMember;
  /** Put the portrait on the right and right-align the text. */
  mirrored?: boolean;
  /** Index within the page, used for the reveal stagger. */
  index: number;
}

export function MemberCard({ member, mirrored = false, index }: MemberCardProps) {
  const accent = ACCENTS[member.accent];
  const nameColor = TEXT_COLORS[member.nameColor ?? "ink"];
  const prefersReducedMotion = useReducedMotion();
  const initials = member.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.65,
        delay: 0.2 + (index % 2) * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex flex-col items-center gap-5 md:flex-row md:gap-6"
      style={
        {
          "--accent": accent,
        } as React.CSSProperties
      }
    >
      {/* Portrait — first in DOM so it sits on top when stacked on mobile. */}
      <div
        className={`relative shrink-0 ${
          mirrored ? "md:order-2" : "md:order-1"
        }`}
      >
        <div className="relative h-[228px] w-[196px] overflow-hidden rounded-[26px] border border-hairline sm:h-[256px] sm:w-[220px]">
          {/* Solid accent backdrop for the transparent portrait. */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background: `linear-gradient(165deg, ${accent}38 0%, ${accent}14 55%, #111111 100%)`,
            }}
          />
          {/* Soft accent circle sitting behind the subject's head. */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-[16%] h-[58%] w-[70%] -translate-x-1/2 rounded-full opacity-80 transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none"
            style={{ backgroundColor: `${accent}55` }}
          />
          {member.image ? (
            <Image
              src={member.image}
              alt={`Portrait of ${member.name}`}
              fill
              quality={92}
              sizes="(max-width: 768px) 392px, 440px"
              className="relative object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transform-none motion-reduce:transition-none"
            />
          ) : (
            <span
              className="absolute inset-0 grid place-items-center font-display text-5xl font-extrabold tracking-tight text-ink"
            >
              {initials}
            </span>
          )}
        </div>
      </div>

      {/* Text stack — centered when stacked, aligned when side-by-side. */}
      <div
        className={`flex w-full min-w-0 flex-col items-center gap-4 text-center ${
          mirrored
            ? "md:order-1 md:items-end md:text-right"
            : "md:order-2 md:items-start md:text-left"
        }`}
      >
        {/* Name bar — solid accent, sized to the text. */}
        <h2
          className={`max-w-full rounded-xl px-3.5 py-2 font-display text-[1.12rem] font-extrabold leading-[1.1] tracking-tight sm:text-[1.25rem] ${
            mirrored ? "self-center md:self-end" : "self-center md:self-start"
          }`}
          style={{ backgroundColor: accent, color: nameColor }}
        >
          {member.name}
        </h2>

        <p className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.22em] text-muted">
          {member.position ?? "Team member"}
        </p>

        <a
          href={member.portfolioUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="accent-pill group/portfolio inline-flex items-center gap-2 rounded-full border border-hairline px-4 py-2 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-paper transition-colors duration-200 focus-visible:text-ink"
          style={
            {
              "--accent": accent,
            } as React.CSSProperties
          }
        >
          <span>Portfolio</span>
          <ArrowUpRight
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover/portfolio:-translate-y-0.5 group-hover/portfolio:translate-x-0.5 motion-reduce:transform-none"
            aria-hidden="true"
          />
          <span className="sr-only">(opens in a new tab)</span>
        </a>

        <SocialLinks socials={member.socials} accent={accent} mirrored={mirrored} />
      </div>
    </motion.article>
  );
}
