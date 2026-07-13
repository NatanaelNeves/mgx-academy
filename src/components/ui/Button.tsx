import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface ButtonProps {
  href: string;
  children: ReactNode;
  size?: "sm" | "md" | "lg";
  variant?: "gold" | "ghost";
  className?: string;
  onClick?: () => void;
  /** Cursor-following magnetic pull. Defaults to true. */
  magnetic?: boolean;
}

const sizes: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "px-5 py-2.5 text-[0.9rem]",
  md: "px-8 py-[17px] text-[1.02rem]",
  lg: "px-10 py-[19px] text-[1.1rem]",
};

const prefersReduced =
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

export function Button({
  href,
  children,
  size = "md",
  variant = "gold",
  className = "",
  onClick,
  magnetic = true,
}: ButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 250, damping: 15 });
  const sy = useSpring(y, { stiffness: 250, damping: 15 });

  const active = magnetic && !prefersReduced;

  const onMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!active) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left - rect.width / 2) * 0.3);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.4);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const base =
    "btn-shine group relative inline-flex items-center justify-center gap-2 rounded-md font-bold tracking-[0.01em] will-change-transform";

  const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
    gold: "bg-gold text-[#10213F] shadow-gold hover:bg-gold-bright",
    ghost:
      "border border-white/25 bg-white/5 text-white backdrop-blur hover:border-gold/60 hover:bg-white/10",
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      onClick={onClick}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={active ? { x: sx, y: sy } : undefined}
      whileHover={active ? { scale: 1.04 } : { y: -2 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
    >
      <span className="relative z-[2] inline-flex items-center gap-2">
        {children}
      </span>
    </motion.a>
  );
}
