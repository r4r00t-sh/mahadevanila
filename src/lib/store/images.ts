import { randomUUID } from "node:crypto";
import { writeFile } from "node:fs/promises";
import path from "node:path";
import { unstable_noStore as noStore } from "next/cache";
import { imageSlots, type ImageSlot } from "@/config/images";
import { heroPlaces } from "@/content/hero-places";
import { prisma } from "@/lib/db";
import { UPLOAD_DIR, ensureDataDirs } from "@/lib/store/fs";

const MAX_BYTES = 8 * 1024 * 1024;

export type GalleryCategory = "stay" | "water" | "estate" | "forest" | "dining" | "evenings";

export type ExtraGalleryImage = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
  createdAt: string;
};

export type ImageStore = {
  slots: Partial<Record<ImageSlot, { src: string; alt: string; updatedAt: string }>>;
  hero: Partial<Record<string, { src?: string; thumb?: string; updatedAt: string }>>;
  extras: ExtraGalleryImage[];
};

const emptyStore = (): ImageStore => ({ slots: {}, hero: {}, extras: [] });

export type ResolvedSlot = { src: string; alt: string };

async function load(): Promise<ImageStore> {
  noStore();
  try {
    const [slots, hero, extras] = await Promise.all([
      prisma.imageSlotOverride.findMany(),
      prisma.heroImageOverride.findMany(),
      prisma.galleryExtra.findMany({ orderBy: { createdAt: "desc" } }),
    ]);
    const store = emptyStore();
    for (const row of slots) {
      if (row.slot in imageSlots) {
        store.slots[row.slot as ImageSlot] = {
          src: row.src,
          alt: row.alt,
          updatedAt: row.updatedAt.toISOString(),
        };
      }
    }
    for (const row of hero) {
      store.hero[row.placeId] = {
        src: row.src ?? undefined,
        thumb: row.thumb ?? undefined,
        updatedAt: row.updatedAt.toISOString(),
      };
    }
    store.extras = extras.map((row) => ({
      id: row.id,
      src: row.src,
      alt: row.alt,
      caption: row.caption,
      category: row.category as GalleryCategory,
      createdAt: row.createdAt.toISOString(),
    }));
    return store;
  } catch {
    return emptyStore();
  }
}

export async function getImageStore(): Promise<ImageStore> {
  return load();
}

export async function resolveImageSlots(): Promise<Record<ImageSlot, ResolvedSlot>> {
  const store = await load();
  const resolved = {} as Record<ImageSlot, ResolvedSlot>;
  for (const slot of Object.keys(imageSlots) as ImageSlot[]) {
    const override = store.slots[slot];
    resolved[slot] = {
      src: override?.src ?? imageSlots[slot].src,
      alt: override?.alt ?? imageSlots[slot].alt,
    };
  }
  return resolved;
}

export async function resolveHeroPlaces() {
  const store = await load();
  return heroPlaces.map((place) => ({
    ...place,
    src: store.hero[place.id]?.src ?? place.src,
    thumb: store.hero[place.id]?.thumb ?? place.thumb,
  }));
}

function sniffImage(bytes: Buffer): { ext: "jpg" | "png" | "webp"; mime: string } | null {
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return { ext: "jpg", mime: "image/jpeg" };
  }
  if (
    bytes.length >= 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    return { ext: "png", mime: "image/png" };
  }
  if (
    bytes.length >= 12 &&
    bytes.toString("ascii", 0, 4) === "RIFF" &&
    bytes.toString("ascii", 8, 12) === "WEBP"
  ) {
    return { ext: "webp", mime: "image/webp" };
  }
  return null;
}

export async function saveUploadedImage(file: File): Promise<{ src: string; mime: string }> {
  if (file.size <= 0 || file.size > MAX_BYTES) {
    throw new Error("Images must be between 1 byte and 8 MB.");
  }
  const bytes = Buffer.from(await file.arrayBuffer());
  const kind = sniffImage(bytes);
  if (!kind) throw new Error("Only JPEG, PNG, or WebP photos are allowed.");
  await ensureDataDirs();
  const name = `${randomUUID()}.${kind.ext}`;
  await writeFile(path.join(UPLOAD_DIR, name), bytes);
  return { src: `/media/${name}`, mime: kind.mime };
}

export async function updateSlotImage(slot: ImageSlot, src: string, alt: string) {
  const row = await prisma.imageSlotOverride.upsert({
    where: { slot },
    create: { slot, src, alt },
    update: { src, alt },
  });
  return { src: row.src, alt: row.alt, updatedAt: row.updatedAt.toISOString() };
}

export async function updateHeroImage(placeId: string, patch: { src?: string; thumb?: string }) {
  if (!heroPlaces.some((p) => p.id === placeId)) throw new Error("Unknown hero place.");
  const row = await prisma.heroImageOverride.upsert({
    where: { placeId },
    create: { placeId, src: patch.src, thumb: patch.thumb },
    update: patch,
  });
  return {
    src: row.src ?? undefined,
    thumb: row.thumb ?? undefined,
    updatedAt: row.updatedAt.toISOString(),
  };
}

export async function addGalleryExtra(input: Omit<ExtraGalleryImage, "id" | "createdAt">) {
  const row = await prisma.galleryExtra.create({ data: input });
  return {
    id: row.id,
    src: row.src,
    alt: row.alt,
    caption: row.caption,
    category: row.category as GalleryCategory,
    createdAt: row.createdAt.toISOString(),
  };
}

export async function removeGalleryExtra(id: string) {
  try {
    await prisma.galleryExtra.delete({ where: { id } });
    return true;
  } catch {
    return false;
  }
}

export function uploadPathForMedia(file: string): string | null {
  if (!/^[0-9a-f-]{36}\.(jpg|png|webp)$/.test(file)) return null;
  return path.join(UPLOAD_DIR, file);
}
