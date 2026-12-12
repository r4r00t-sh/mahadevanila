"use client";

import { Plus } from "lucide-react";
import { useId, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type AccordionItem = {
  id: string;
  title: ReactNode;
  content: ReactNode;
};

type AccordionProps = {
  items: AccordionItem[];
  /** Allow more than one panel open at a time */
  multiple?: boolean;
  defaultOpen?: string[];
  className?: string;
};

export function Accordion({ items, multiple = false, defaultOpen = [], className }: AccordionProps) {
  const baseId = useId();
  const [open, setOpen] = useState<string[]>(defaultOpen);

  function toggle(id: string) {
    setOpen((current) => {
      if (current.includes(id)) return current.filter((v) => v !== id);
      return multiple ? [...current, id] : [id];
    });
  }

  return (
    <div className={cn("divide-y divide-forest-900/10 border-y border-forest-900/10", className)}>
      {items.map((item) => {
        const isOpen = open.includes(item.id);
        const triggerId = `${baseId}-${item.id}-trigger`;
        const panelId = `${baseId}-${item.id}-panel`;
        return (
          <div key={item.id}>
            <h3>
              <button
                type="button"
                id={triggerId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className="group flex w-full items-center justify-between gap-6 py-5 text-left font-display text-lg text-forest-900 transition-colors hover:text-forest-700 md:text-xl"
              >
                <span>{item.title}</span>
                <Plus
                  aria-hidden
                  className={cn(
                    "size-5 shrink-0 text-moss-500 transition-transform duration-300",
                    isOpen && "rotate-45",
                  )}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isOpen}
              className="pb-6 pr-10 leading-relaxed text-forest-900/80"
            >
              {item.content}
            </div>
          </div>
        );
      })}
    </div>
  );
}
