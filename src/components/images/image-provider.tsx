"use client";

import { createContext, useContext, type ReactNode } from "react";
import { imageSlots, type ImageSlot } from "@/config/images";

export type ResolvedSlot = { src: string; alt: string };

const fallback = Object.fromEntries(
  (Object.keys(imageSlots) as ImageSlot[]).map((slot) => [slot, { src: imageSlots[slot].src, alt: imageSlots[slot].alt }]),
) as Record<ImageSlot, ResolvedSlot>;

const ImageSlotsContext = createContext<Record<ImageSlot, ResolvedSlot>>(fallback);

export function ImageSlotsProvider({
  value,
  children,
}: {
  value: Record<ImageSlot, ResolvedSlot>;
  children: ReactNode;
}) {
  return <ImageSlotsContext.Provider value={value}>{children}</ImageSlotsContext.Provider>;
}

export function useImageSlot(slot: ImageSlot): ResolvedSlot {
  return useContext(ImageSlotsContext)[slot] ?? fallback[slot];
}
