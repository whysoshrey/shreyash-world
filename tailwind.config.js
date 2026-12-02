/** Tailwind is used only by the Concours de Formes case study (src/concours).
 *  Utilities are scoped under .cdf and preflight is off, so the rest of the site is untouched. */
export default {
  content: ["./src/concours/**/*.{ts,tsx}"],
  important: ".cdf",
  corePlugins: { preflight: false },
  theme: { extend: {} },
};
