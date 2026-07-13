interface EyebrowProps {
  children: React.ReactNode;
  tone?: "gold" | "dark";
  className?: string;
}

export function Eyebrow({
  children,
  tone = "gold",
  className = "",
}: EyebrowProps) {
  const color = tone === "gold" ? "text-gold" : "text-[#A9742B]";
  return (
    <div
      className={`mb-4 inline-flex items-center gap-2.5 text-[0.74rem] font-semibold uppercase tracking-[0.2em] ${color} ${className}`}
    >
      <span className="h-px w-7 bg-current opacity-60" aria-hidden />
      {children}
    </div>
  );
}
