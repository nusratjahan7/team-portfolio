import { team, type TeamMember } from "@/data/team";
import { MemberCard } from "./MemberCard";

/** Group members two-per-row; each row shares one vertical divider. */
function chunk(members: TeamMember[], size: number): TeamMember[][] {
  const rows: TeamMember[][] = [];
  for (let i = 0; i < members.length; i += size) {
    rows.push(members.slice(i, i + size));
  }
  return rows;
}

export function TeamSection() {
  const rows = chunk(team, 2);

  return (
    <div className="relative overflow-hidden rounded-[32px] border border-hairline bg-surface">
      {/* Very soft vignette so the big panel has depth. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(244,242,234,0.045),transparent_60%)]"
      />

      {rows.map((row, rowIndex) => {
        const isSolo = row.length === 1;

        return (
        <div
          key={rowIndex}
          className={`relative grid grid-cols-1 md:grid-cols-2 ${
            rowIndex > 0 ? "border-t border-hairline" : ""
          }`}
        >
          {/* Vertical divider between the two halves (horizontal when stacked). */}
          {row.length === 2 && (
            <span
              aria-hidden="true"
              className="absolute left-1/2 hidden h-[calc(100%-4rem)] w-px -translate-x-1/2 bg-hairline md:block"
            />
          )}

          {row.map((member, cellIndex) => {
            // Alternate orientation per row: even rows lead with a left image.
            const isMirrored = (cellIndex + rowIndex) % 2 === 1;

            return (
              <div
                key={member.name}
                className={`px-5 py-8 sm:px-7 md:px-8 md:py-10 ${
                  cellIndex > 0 ? "border-t border-hairline md:border-t-0" : ""
                } ${isSolo ? "md:col-span-2" : ""}`}
              >
                <MemberCard
                  member={member}
                  mirrored={isMirrored}
                  index={rowIndex * 2 + cellIndex}
                />
              </div>
            );
          })}
        </div>
        );
      })}
    </div>
  );
}
