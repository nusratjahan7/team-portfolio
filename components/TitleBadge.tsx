import Image from "next/image";

interface TitleBadgeProps {
  /** Text shown inside the badge. */
  label: string;
}

/** Small centered plaque sitting above the team container. */
export function TitleBadge({ label }: TitleBadgeProps) {
  return (
    <div className="flex justify-center">
      <h1 className="inline-flex items-center gap-2.5 rounded-full border border-hairline bg-surface px-6 py-2.5 font-mono text-[0.72rem] font-medium uppercase tracking-[0.24em] text-paper shadow-[0_0_0_1px_rgba(244,242,234,0.03)]">
        <Image
          src="/moon.png"
          alt=""
          width={18}
          height={18}
          aria-hidden="true"
          className="h-[18px] w-[18px]"
        />
        {label}
      </h1>
    </div>
  );
}
