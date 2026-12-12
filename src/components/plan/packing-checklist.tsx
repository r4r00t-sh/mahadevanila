"use client";

import { useMemo, useSyncExternalStore } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { packingList } from "@/content/packing";

const STORAGE_KEY = "maha-devanila:packing:v1";
const CHANGE_EVENT = "maha-devanila:packing-change";

const allIds = packingList.flatMap((group) => group.items.map((item) => item.id));

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function getSnapshot() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

const getServerSnapshot = () => "";

function parse(raw: string): Set<string> {
  if (!raw) return new Set();
  try {
    const value: unknown = JSON.parse(raw);
    return new Set(Array.isArray(value) ? value.filter((id): id is string => allIds.includes(id)) : []);
  } catch {
    return new Set();
  }
}

function save(ids: Set<string>) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...ids]));
  } catch {
    // Storage can be unavailable (private mode, quota); the list still works for this visit.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function PackingChecklist() {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const checked = useMemo(() => parse(raw), [raw]);
  const total = allIds.length;
  const done = checked.size;

  function toggle(id: string) {
    const next = new Set(checked);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    save(next);
  }

  return (
    <div>
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="w-full max-w-sm">
          <p className="text-sm text-forest-900/70" aria-live="polite">
            {done === total ? "All packed. See you in the forest." : `${done} of ${total} packed`}
          </p>
          <div
            className="mt-2 h-1.5 overflow-hidden rounded-full bg-forest-900/10"
            role="progressbar"
            aria-label="Packing progress"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={done}
          >
            <div
              className="h-full rounded-full bg-moss-500 transition-[width] duration-500"
              style={{ width: `${(done / total) * 100}%` }}
            />
          </div>
        </div>
        {done > 0 && (
          <button
            type="button"
            onClick={() => save(new Set())}
            className="self-start text-sm font-medium text-forest-800 underline decoration-moss-500/40 underline-offset-4 hover:decoration-clay-500 sm:self-auto"
          >
            Clear checklist
          </button>
        )}
      </div>

      <div className="grid gap-x-[var(--site-gap)] gap-y-10 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {packingList.map((group) => (
          <fieldset key={group.id} className="border-t border-forest-900/10 pt-6">
            <legend className="float-left mb-4 w-full font-display text-xl text-forest-900">{group.title}</legend>
            <ul className="clear-left space-y-3">
              {group.items.map((item) => {
                const id = `pack-${item.id}`;
                const isChecked = checked.has(item.id);
                return (
                  <li key={item.id} className="flex items-start gap-3">
                    <Checkbox id={id} checked={isChecked} onChange={() => toggle(item.id)} className="mt-0.5" />
                    <label
                      htmlFor={id}
                      className={`cursor-pointer leading-snug transition-colors ${
                        isChecked ? "text-forest-900/45 line-through decoration-forest-900/30" : "text-forest-900/85"
                      }`}
                    >
                      {item.label}
                    </label>
                  </li>
                );
              })}
            </ul>
          </fieldset>
        ))}
      </div>
    </div>
  );
}
