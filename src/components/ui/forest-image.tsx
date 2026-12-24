"use client";

import Image from "next/image";
import type { ImageSlot } from "@/config/images";
import { useImageSlot } from "@/components/images/image-provider";
import { cn } from "@/lib/utils";

type ForestImageProps = {
  slot?: ImageSlot;
  src?: string;
  /** Sizing/shape classes for the frame. The frame must have a height or aspect ratio. */
  className?: string;
  sizes?: string;
  preload?: boolean;
  /** Override the slot's default alt text when the context needs it */
  alt?: string;
};

export function ForestImage({
  slot,
  src,
  className,
  sizes = "(min-width: 768px) 50vw, 100vw",
  preload = false,
  alt,
}: ForestImageProps) {
  const resolved = useImageSlot(slot ?? "heroCanopy");
  const imageSrc = src ?? resolved.src;
  const imageAlt = alt ?? (slot ? resolved.alt : "Estate photograph");
  return (
    <div className={cn("relative overflow-hidden bg-sage-200", className)}>
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        sizes={sizes}
        preload={preload}
        className="object-cover"
      />
    </div>
  );
}
