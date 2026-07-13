import { useEffect, useState } from "react";

/**
 * Returns the id of the section currently in view, based on scroll position.
 * The "active" section is the last one whose top has passed the reference line
 * (a bit below the fixed header). Robust even when there are unobserved
 * sections between the tracked anchors.
 */
export function useActiveSection(ids: string[], offset = 140): string {
  const [active, setActive] = useState("");

  useEffect(() => {
    const compute = () => {
      const line = offset;
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top - line <= 0) {
          current = id;
        }
      }
      // near the bottom of the page, force the last id active
      if (
        window.innerHeight + window.scrollY >=
        document.body.scrollHeight - 4
      ) {
        current = ids[ids.length - 1] ?? current;
      }
      setActive(current);
    };

    compute();
    window.addEventListener("scroll", compute, { passive: true });
    window.addEventListener("resize", compute);
    return () => {
      window.removeEventListener("scroll", compute);
      window.removeEventListener("resize", compute);
    };
  }, [ids, offset]);

  return active;
}
