import type { CSSProperties } from "react";

/**
 * `--rail-inset`: distance from the viewport edge to the Container's content edge.
 * Lets full-bleed rows (scrollers, edge images) line their first item up with Container content,
 * including on screens wider than `--site-max`.
 */
export const railStyle = {
  "--rail-inset": "calc(max(0px, (100vw - var(--site-max)) / 2) + var(--site-pad))",
} as CSSProperties;
