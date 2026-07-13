import { useRef, type ReactNode } from "react";

interface SpotlightProps {
  children: ReactNode;
  className?: string;
  /** Glow color (rgba/hex). Defaults to a soft gold. */
  color?: string;
}

/**
 * Wraps content and renders a radial glow that follows the cursor.
 * Pointer position is written to CSS vars to avoid React re-renders.
 */
export function Spotlight({
  children,
  className = "",
  color = "rgba(212,162,60,0.16)",
}: SpotlightProps) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={`group/spot relative ${className}`}
    >
      {children}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        style={{
          background: `radial-gradient(280px circle at var(--mx, 50%) var(--my, 50%), ${color}, transparent 70%)`,
        }}
      />
    </div>
  );
}
