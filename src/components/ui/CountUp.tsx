import { useEffect, useRef } from "react";
import { animate, useInView } from "framer-motion";

interface CountUpProps {
  to: number;
  suffix?: string;
  /** Render the number raw (e.g. a year) without thousands grouping. */
  isYear?: boolean;
  className?: string;
}

export function CountUp({
  to,
  suffix = "",
  isYear = false,
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });

  useEffect(() => {
    if (!inView || !ref.current) return;
    const node = ref.current;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate(value) {
        const rounded = Math.round(value);
        node.textContent = isYear
          ? String(rounded)
          : rounded.toLocaleString("pt-BR");
      },
    });
    return () => controls.stop();
  }, [inView, to, isYear]);

  return (
    <span className={className}>
      <span ref={ref}>0</span>
      {suffix}
    </span>
  );
}
