import { useEffect, type RefObject } from "react";

/** Each Cartier GTM direction has one theme colour; the page around it takes that colour on. */
export const THEME = {
  rogue: "#170709",
  concours: "#0f0d0c",
  genesis: "#060505",
} as const;

/** Paint the enclosing page (trail, chapter tabs and all) in a direction's colour; null returns it to paper. */
export function usePageTheme(color: string | null, ref: RefObject<HTMLElement>) {
  useEffect(() => {
    const page = ref.current?.closest(".page") as HTMLElement | null;
    if (!page) return;
    page.style.transition = "background-color 0.45s cubic-bezier(0.23, 1, 0.32, 1)";
    page.style.backgroundColor = color ?? "";
    page.classList.toggle("page--themed", Boolean(color));
  }, [color, ref]);
}
