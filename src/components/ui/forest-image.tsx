import Image from "next/image";
import { imageSlots, type ImageSlot } from "@/config/images";
import { cn } from "@/lib/utils";

type ForestImageProps = {
  slot: ImageSlot;
  /** Sizing/shape classes for the frame. The frame must have a height or aspect ratio. */
  className?: string;
  sizes?: string;
  preload?: boolean;
  /** Override the slot's default alt text when the context needs it */
  alt?: string;
};

export function ForestImage({
  slot,
  className,
  sizes = "(min-width: 768px) 50vw, 100vw",
  preload = false,
  alt,
}: ForestImageProps) {
  const image = imageSlots[slot];
  return (
    <div className={cn("relative overflow-hidden bg-sage-200", className)}>
      <Image
        src={image.src}
        alt={alt ?? image.alt}
        fill
        sizes={sizes}
        preload={preload}
        className="object-cover"
      />
    </div>
  );
}
