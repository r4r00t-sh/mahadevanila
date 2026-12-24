import { NextResponse } from "next/server";
import { isSameOriginRequest } from "@/lib/admin/csrf";
import { getAdminSession } from "@/lib/admin/guard";
import { imageSlots, type ImageSlot } from "@/config/images";
import { heroPlaces } from "@/content/hero-places";
import {
  addGalleryExtra,
  getImageStore,
  removeGalleryExtra,
  resolveHeroPlaces,
  resolveImageSlots,
  saveUploadedImage,
  updateHeroImage,
  updateSlotImage,
  type GalleryCategory,
} from "@/lib/store/images";

const CATEGORIES = new Set<GalleryCategory>(["stay", "water", "estate", "forest", "dining", "evenings"]);

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const [slots, hero, store] = await Promise.all([resolveImageSlots(), resolveHeroPlaces(), getImageStore()]);
  return NextResponse.json({
    slots: (Object.keys(imageSlots) as ImageSlot[]).map((slot) => ({
      slot,
      src: slots[slot].src,
      alt: slots[slot].alt,
      defaultSrc: imageSlots[slot].src,
    })),
    hero: hero.map((place) => ({
      id: place.id,
      label: place.label,
      src: place.src,
      thumb: place.thumb,
    })),
    extras: store.extras,
  });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Invalid request." }, { status: 403 });
  }

  const form = await request.formData();
  const intent = String(form.get("intent") ?? "");
  const file = form.get("file");

  try {
    if (intent === "slot") {
      const slot = String(form.get("slot") ?? "") as ImageSlot;
      if (!(slot in imageSlots)) return NextResponse.json({ error: "Unknown image slot." }, { status: 400 });
      const alt = String(form.get("alt") ?? imageSlots[slot].alt).trim().slice(0, 180) || imageSlots[slot].alt;
      if (!(file instanceof File)) return NextResponse.json({ error: "Choose a photo." }, { status: 400 });
      const uploaded = await saveUploadedImage(file);
      await updateSlotImage(slot, uploaded.src, alt);
      return NextResponse.json({ ok: true, src: uploaded.src });
    }

    if (intent === "hero") {
      const placeId = String(form.get("placeId") ?? "");
      const field = String(form.get("field") ?? "src");
      if (!heroPlaces.some((p) => p.id === placeId)) {
        return NextResponse.json({ error: "Unknown hero photo." }, { status: 400 });
      }
      if (field !== "src" && field !== "thumb") {
        return NextResponse.json({ error: "Unknown hero field." }, { status: 400 });
      }
      if (!(file instanceof File)) return NextResponse.json({ error: "Choose a photo." }, { status: 400 });
      const uploaded = await saveUploadedImage(file);
      await updateHeroImage(placeId, { [field]: uploaded.src });
      return NextResponse.json({ ok: true, src: uploaded.src });
    }

    if (intent === "gallery") {
      const caption = String(form.get("caption") ?? "").trim().slice(0, 180);
      const alt = String(form.get("alt") ?? caption).trim().slice(0, 180);
      const category = String(form.get("category") ?? "stay") as GalleryCategory;
      if (!caption) return NextResponse.json({ error: "Add a caption." }, { status: 400 });
      if (!CATEGORIES.has(category)) return NextResponse.json({ error: "Choose a gallery category." }, { status: 400 });
      if (!(file instanceof File)) return NextResponse.json({ error: "Choose a photo." }, { status: 400 });
      const uploaded = await saveUploadedImage(file);
      const extra = await addGalleryExtra({
        src: uploaded.src,
        alt: alt || caption,
        caption,
        category,
      });
      return NextResponse.json({ ok: true, extra });
    }

    if (intent === "delete-extra") {
      const id = String(form.get("id") ?? "");
      const removed = await removeGalleryExtra(id);
      if (!removed) return NextResponse.json({ error: "Photo not found." }, { status: 404 });
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ error: "Unknown image action." }, { status: 400 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not save that photo.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
