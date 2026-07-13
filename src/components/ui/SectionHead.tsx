import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";

interface SectionHeadProps {
  eyebrow: string;
  title: React.ReactNode;
  text?: React.ReactNode;
  tone?: "gold" | "dark";
  center?: boolean;
}

export function SectionHead({
  eyebrow,
  title,
  text,
  tone = "dark",
  center = false,
}: SectionHeadProps) {
  return (
    <Reveal className={center ? "mx-auto max-w-[62ch] text-center" : "max-w-[62ch]"}>
      <Eyebrow tone={tone} className={center ? "justify-center" : ""}>
        {eyebrow}
      </Eyebrow>
      <h2 className="text-[clamp(1.7rem,3.2vw,2.45rem)]">{title}</h2>
      {text && (
        <p
          className={`mt-4 text-[1.08rem] ${
            tone === "gold" ? "text-white/75" : "text-muted"
          }`}
        >
          {text}
        </p>
      )}
    </Reveal>
  );
}
