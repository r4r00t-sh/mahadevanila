"use client";

import { useEffect, useState } from "react";
import { adminApiPath } from "@/config/admin-path";

type SlotRow = { slot: string; src: string; alt: string };
type HeroRow = { id: string; label: string; src: string; thumb: string };
type ExtraRow = { id: string; src: string; caption: string; category: string };

export function ImageManager() {
  const [slots, setSlots] = useState<SlotRow[]>([]);
  const [hero, setHero] = useState<HeroRow[]>([]);
  const [extras, setExtras] = useState<ExtraRow[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function reload() {
    const res = await fetch(adminApiPath("/images"));
    if (!res.ok) {
      setError("Could not load images.");
      return;
    }
    const data = (await res.json()) as { slots: SlotRow[]; hero: HeroRow[]; extras: ExtraRow[] };
    setSlots(data.slots);
    setHero(data.hero);
    setExtras(data.extras);
  }

  useEffect(() => {
    void reload();
  }, []);

  async function submit(form: HTMLFormElement) {
    setError(null);
    setMessage(null);
    const res = await fetch(adminApiPath("/images"), { method: "POST", body: new FormData(form) });
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    if (!res.ok) {
      setError(data.error ?? "Could not save that photo.");
      return;
    }
    form.reset();
    setMessage("Saved. Refresh the public site to see the change.");
    await reload();
  }

  return (
    <div className="space-y-10">
      {message && <p className="rounded-xl bg-sage-100 px-4 py-3 text-sm">{message}</p>}
      {error && <p className="rounded-xl bg-clay-500/10 px-4 py-3 text-sm text-clay-600">{error}</p>}

      <section>
        <h2 className="font-display text-xl">Homepage hero</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {hero.map((place) => (
            <div key={place.id} className="rounded-2xl border border-forest-900/10 bg-white p-4">
              <p className="font-medium">{place.label}</p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={place.src} alt="" className="mt-3 h-32 w-full rounded-xl object-cover" />
              <form
                className="mt-3 grid gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  void submit(e.currentTarget);
                }}
              >
                <input type="hidden" name="intent" value="hero" />
                <input type="hidden" name="placeId" value={place.id} />
                <input type="hidden" name="field" value="src" />
                <input name="file" type="file" accept="image/jpeg,image/png,image/webp" required className="text-sm" />
                <button type="submit" className="rounded-full border px-3 py-1.5 text-sm">
                  Replace background
                </button>
              </form>
              <form
                className="mt-2 grid gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  void submit(e.currentTarget);
                }}
              >
                <input type="hidden" name="intent" value="hero" />
                <input type="hidden" name="placeId" value={place.id} />
                <input type="hidden" name="field" value="thumb" />
                <input name="file" type="file" accept="image/jpeg,image/png,image/webp" required className="text-sm" />
                <button type="submit" className="rounded-full border px-3 py-1.5 text-sm">
                  Replace circle thumbnail
                </button>
              </form>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-display text-xl">Website photo slots</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {slots.map((slot) => (
            <form
              key={slot.slot}
              className="rounded-2xl border border-forest-900/10 bg-white p-4"
              onSubmit={(e) => {
                e.preventDefault();
                void submit(e.currentTarget);
              }}
            >
              <p className="font-medium">{slot.slot}</p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={slot.src} alt={slot.alt} className="mt-3 h-32 w-full rounded-xl object-cover" />
              <input type="hidden" name="intent" value="slot" />
              <input type="hidden" name="slot" value={slot.slot} />
              <label className="mt-3 block text-sm">
                Alt text
                <input name="alt" defaultValue={slot.alt} className="mt-1 w-full rounded-lg border px-3 py-2" />
              </label>
              <input
                name="file"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                required
                className="mt-3 text-sm"
              />
              <button type="submit" className="mt-3 rounded-full border px-3 py-1.5 text-sm">
                Replace photo
              </button>
            </form>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-display text-xl">Add a gallery photo</h2>
        <form
          className="mt-4 grid max-w-lg gap-3 rounded-2xl border border-forest-900/10 bg-white p-4"
          onSubmit={(e) => {
            e.preventDefault();
            void submit(e.currentTarget);
          }}
        >
          <input type="hidden" name="intent" value="gallery" />
          <input name="caption" required placeholder="Caption" className="rounded-lg border px-3 py-2 text-sm" />
          <input name="alt" placeholder="Alt text" className="rounded-lg border px-3 py-2 text-sm" />
          <select name="category" className="rounded-lg border px-3 py-2 text-sm" defaultValue="stay">
            <option value="stay">Stay</option>
            <option value="water">Waterfalls & pool</option>
            <option value="estate">Estate & farm</option>
            <option value="forest">Forest & wildlife</option>
            <option value="dining">Dining</option>
            <option value="evenings">Evenings</option>
          </select>
          <input name="file" type="file" accept="image/jpeg,image/png,image/webp" required className="text-sm" />
          <button type="submit" className="rounded-full border px-3 py-1.5 text-sm">
            Add to gallery
          </button>
        </form>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {extras.map((extra) => (
            <li key={extra.id} className="rounded-2xl border border-forest-900/10 bg-white p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={extra.src} alt="" className="h-32 w-full rounded-xl object-cover" />
              <p className="mt-2 text-sm">{extra.caption}</p>
              <form
                className="mt-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  void submit(e.currentTarget);
                }}
              >
                <input type="hidden" name="intent" value="delete-extra" />
                <input type="hidden" name="id" value={extra.id} />
                <button type="submit" className="text-sm underline">
                  Remove
                </button>
              </form>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
