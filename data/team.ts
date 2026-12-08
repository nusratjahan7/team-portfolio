/**
 * Single source of truth for the Shordindu development team.
 *
 * To add a member, append one object to the `team` array below.
 * Order matters: members are laid out two per row, alternating orientation.
 */

/** Accent palette. Pick one name per member so neighbouring cards differ. */
export const ACCENTS = {
  lime: "#D9FF3F",
  pink: "#FF4FB0",
  lavender: "#C9B3FF",
  orange: "#FF6B1F",
  blue: "#2F3BFF",
} as const;

export type AccentName = keyof typeof ACCENTS;

/** Text colours available to the name bar. Defaults to ink. */
export const TEXT_COLORS = {
  ink: "#0A0A0A",
  paper: "#F4F2EA",
  lime: "#D9FF3F",
  pink: "#FF4FB0",
  lavender: "#C9B3FF",
  orange: "#FF6B1F",
  blue: "#2F3BFF",
  white: "#ffff",
} as const;

export type TextColorName = keyof typeof TEXT_COLORS;

/** Supported social platforms, mapped to icons in `SocialLinks`. */
export type SocialPlatform =
  | "github"
  | "linkedin"
  | "facebook"
  | "instagram"
  | "x"
  | "dribbble"
  | "behance"
  | "email"
  | "website";

export interface SocialLink {
  platform: SocialPlatform;
  /** Full URL, or a bare address when `platform` is "email". */
  url: string;
}

export interface TeamMember {
  /** Display name, shown on the accent name bar. */
  name: string;
  /** Role / position. Hidden when omitted. */
  position?: string;
  /** Portrait in /public. Omit to render an initials placeholder. */
  image?: string;
  accent: AccentName;
  /** Name bar text colour. Omit for ink. */
  nameColor?: TextColorName;
  /** Portfolio link. Opens in a new tab. */
  portfolioUrl: string;
  socials: SocialLink[];
}

export const team: TeamMember[] = [
  {
    name: "Md Fazlah Karim Alvee",
    position: "Backend Developer",
    image: "/team/alvee.png",
    accent: "orange",
    nameColor: "ink",
    portfolioUrl: "https://alveeportfolio.vercel.app",
    socials: [
      { platform: "github", url: "https://github.com/alvee3120" },
      { platform: "linkedin", url: "https://www.linkedin.com/in/alvee3120" },
      { platform: "email", url: "fazlah.alvee20@gmail.com" },
    ],
  },
  {
    name: "Nusrat Jahan",
    position: "Frontend Developer",
    image: "/team/nusrat.png",
    accent: "lime",
    portfolioUrl: "https://nusrat.dev.cv",
    socials: [
      { platform: "github", url: "https://github.com/nusratjahan7" },
      {
        platform: "linkedin",
        url: "https://www.linkedin.com/in/nusratjahan77",
      },
      { platform: "email", url: "nusratjahan77222@gmail.com" },
    ],
  },
];
