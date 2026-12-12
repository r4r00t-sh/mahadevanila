import type { Metadata } from "next";
import { NotFoundContent } from "@/components/layout/not-found-content";

export const metadata: Metadata = {
  title: "Page not found",
};

/** Rendered inside the (site) layout when a page calls notFound(). */
export default function SiteNotFound() {
  return <NotFoundContent />;
}
