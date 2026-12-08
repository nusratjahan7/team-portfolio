import {
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaInstagram,
  FaXTwitter,
  FaDribbble,
  FaBehance,
} from "react-icons/fa6";
import { FiMail, FiGlobe } from "react-icons/fi";

import type { SocialLink, SocialPlatform } from "@/data/team";

/** Platform labels double as accessible names on the icon buttons. */
const PLATFORM_META: Record<
  SocialPlatform,
  { label: string; Icon: React.ComponentType<{ className?: string }> }
> = {
  github: { label: "GitHub", Icon: FaGithub },
  linkedin: { label: "LinkedIn", Icon: FaLinkedin },
  facebook: { label: "Facebook", Icon: FaFacebook },
  instagram: { label: "Instagram", Icon: FaInstagram },
  x: { label: "X", Icon: FaXTwitter },
  dribbble: { label: "Dribbble", Icon: FaDribbble },
  behance: { label: "Behance", Icon: FaBehance },
  email: { label: "Email", Icon: FiMail },
  website: { label: "Website", Icon: FiGlobe },
};

interface SocialLinksProps {
  socials: SocialLink[];
  /** Hex accent used for the hover fill. */
  accent: string;
  /** Right-align the row inside mirrored cards. */
  mirrored?: boolean;
  className?: string;
}

export function SocialLinks({
  socials,
  accent,
  mirrored = false,
  className = "",
}: SocialLinksProps) {
  if (socials.length === 0) return null;

  return (
    <ul
      className={`flex flex-wrap items-center justify-center gap-2.5 ${
        mirrored ? "md:justify-end" : "md:justify-start"
      } ${className}`}
    >
      {socials.map(({ platform, url }) => {
        const meta = PLATFORM_META[platform];
        if (!meta) return null;

        // `mailto:` links keep the same shape as the rest.
        const href = platform === "email" ? `mailto:${url}` : url;
        const isExternal = platform !== "email";

        return (
          <li key={platform}>
            <a
              href={href}
              aria-label={meta.label}
              {...(isExternal
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="social-circle group/social grid h-10 w-10 place-items-center rounded-full border border-hairline text-paper/75 transition-colors duration-200 hover:text-ink focus-visible:text-ink"
              style={
                {
                  "--accent": accent,
                } as React.CSSProperties
              }
            >
              <meta.Icon className="h-[17px] w-[17px]" aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
