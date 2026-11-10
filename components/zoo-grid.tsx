"use client";

import { useState } from "react";
import Link from "next/link";
import type { BugRecord } from "@/lib/types";
import { FAMILY_META, FAMILY_ORDER } from "@/lib/creatures";
import {
  CATALOG,
  RARITY_LABEL,
  RARITY_LEVEL,
  collectCatalog,
  plateForEntry,
  type CatalogEntry,
  type CatalogSlot,
} from "@/lib/catalog";
import { Creature } from "./creature";

type Filter = "all" | "collected" | "empty" | "retired";

const FILTERS: { key: Filter; label: string }[] = [
  { key: "all", label: "全部" },
  { key: "collected", label: "已收容" },
  { key: "empty", label: "未收容" },
  { key: "retired", label: "已送别" },
];

const ROMAN = ["I", "II", "III", "IV", "V", "VI"];

function matchesFilter(slot: CatalogSlot, filter: Filter): boolean {
  if (filter === "all") return true;
  if (filter === "empty") return slot.records.length === 0;
  if (filter === "collected") return slot.records.length > 0;
  return slot.records.length > 0 && slot.records.every((r) => r.status === "retired");
}

export function ZooGrid({ records }: { records: BugRecord[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const slots = collectCatalog(records);
  const collectedCount = slots.filter((slot) => slot.records.length > 0).length;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setFilter(item.key)}
              className={`border px-3 py-1 font-mono text-[11px] transition-colors ${
                filter === item.key
                  ? "border-ink bg-ink text-paper"
                  : "border-ink/15 text-ink/55 hover:border-ink/35 hover:text-ink"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <span className="font-mono text-[11px] text-ink/40">
          收录 {collectedCount} / {CATALOG.length}
        </span>
      </div>

      <div className="mt-10 space-y-12">
        {FAMILY_ORDER.map((family, familyIndex) => {
          const familySlots = slots.filter(
            (slot) => slot.entry.family === family,
          );
          const visible = familySlots.filter((slot) =>
            matchesFilter(slot, filter),
          );
          if (visible.length === 0) return null;

          const meta = FAMILY_META[family];
          const got = familySlots.filter((slot) => slot.records.length > 0).length;

          return (
            <section key={family}>
              <div className="hairline flex items-baseline justify-between border-b pb-3">
                <div className="flex items-center gap-3">
                  <img
                    src={`/plates/thumbs/${familySlots[0].entry.code.toLowerCase()}.jpg`}
                    alt={meta.label}
                    decoding="async"
                    className="h-9 w-9 rounded-md object-cover ring-1 ring-ink/10"
                  />
                  <span className="font-mono text-[10px] tracking-[0.2em] text-ink/30">
                    {ROMAN[familyIndex]}
                  </span>
                  <span
                    className="inline-block h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: meta.color }}
                  />
                  <h2 className="font-serif text-xl text-ink">{meta.label}</h2>
                  <span className="hidden font-mono text-[10px] tracking-[0.2em] text-ink/40 sm:inline">
                    {meta.latin}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-ink/40">
                  {got} / {familySlots.length}
                </span>
              </div>
              <p className="mt-2 font-serif text-xs italic text-ink/40">
                {meta.note}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
                {visible.map((slot) => (
                  <Slot key={slot.entry.entryId} slot={slot} color={meta.color} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

function Slot({ slot, color }: { slot: CatalogSlot; color: string }) {
  const { entry, records } = slot;

  if (records.length === 0) {
    const ghost = plateForEntry(entry.entryId);
    return (
      <div className="group relative flex flex-col items-center overflow-hidden border border-dashed border-ink/20 bg-card/50 px-2 pb-4 pt-6 transition-colors duration-150 hover:border-ink/35 hover:bg-card/80">
        <span className="absolute left-2 top-2 font-mono text-[9px] text-ink/30">
          {entry.code}
        </span>
        <span className="absolute right-2 top-2 font-mono text-[9px] tracking-[0.12em] text-ink/25">
          空位
        </span>

        <div className="relative mb-1.5 aspect-square w-full overflow-hidden">
          {ghost && (
            <img
              src={`/plates/thumbs/${entry.code.toLowerCase()}.jpg`}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover opacity-[0.13] grayscale transition-opacity duration-200 group-hover:opacity-[0.24]"
            />
          )}
          <div className="absolute inset-0 bg-paper/25" />
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-[9deg] whitespace-nowrap border border-ink/25 bg-paper/80 px-1.5 py-[3px] font-mono text-[9px] tracking-[0.16em] text-ink/45">
            待收容
          </span>
        </div>

        <span className="mt-1.5 font-serif text-[13px] text-ink/35">— 空缺 —</span>
        <span className="mt-0.5 font-mono text-[8px] tracking-[0.22em] text-ink/25">
          NOT COLLECTED
        </span>
        <div className="mt-1.5 flex items-center gap-1.5">
          <RarityMark rarity={entry.rarity} />
          <span className="font-mono text-[9px] text-ink/30">
            {RARITY_LABEL[entry.rarity]}
          </span>
        </div>
      </div>
    );
  }

  const first = records[0];
  const times = records.reduce((sum, record) => sum + (record.count ?? 1), 0);
  const allRetired = records.every((record) => record.status === "retired");
  const plate = plateForEntry(entry.entryId);

  return (
    <Link
      href={`/bug/${first.id}`}
      className="paper-card group relative flex flex-col items-center px-2 pb-4 pt-6 transition-transform duration-150 hover:-translate-y-0.5"
    >
      <span className="absolute left-2 top-2 font-mono text-[9px] text-ink/35">
        {entry.code}
      </span>
      {times > 1 && (
        <span className="absolute right-2 top-2 font-mono text-[9px] text-ink/35">
          ×{times}
        </span>
      )}
      <div className="relative mb-1.5 aspect-square w-full overflow-hidden">
        {plate ? (
          <img
            src={`/plates/thumbs/${entry.code.toLowerCase()}.jpg`}
            alt={first.creature.name}
            loading="lazy"
            decoding="async"
            className={`h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03] ${
              allRetired ? "opacity-60 grayscale" : ""
            }`}
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <Creature creature={first.creature} size={92} muted={allRetired} />
          </div>
        )}
      </div>
      <span className="mt-1.5 line-clamp-2 w-full text-center font-serif text-[14px] leading-snug text-ink">
        {first.creature.name}
      </span>
      <span className="mt-0.5 max-w-full truncate font-mono text-[9px] text-ink/40">
        {entry.errorType}
      </span>
      <div className="mt-1.5 flex items-center gap-1.5">
        <RarityMark rarity={entry.rarity} />
        <span className="font-mono text-[9px] text-ink/30">
          {RARITY_LABEL[entry.rarity]}
        </span>
      </div>
      {allRetired && (
        <span className="absolute bottom-2 right-2 rotate-[-8deg] border border-rust/60 px-1 py-0.5 font-mono text-[9px] text-rust/70">
          已送别
        </span>
      )}
      <span
        className="absolute inset-x-0 bottom-0 h-0.5 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
        style={{ backgroundColor: color }}
      />
    </Link>
  );
}

function RarityMark({ rarity }: { rarity: CatalogEntry["rarity"] }) {
  const level = RARITY_LEVEL[rarity];
  return (
    <span className="flex items-center gap-0.5" aria-hidden="true">
      {[1, 2, 3].map((step) => (
        <span
          key={step}
          className="inline-block h-1 w-1"
          style={{
            backgroundColor:
              step <= level ? "rgba(15,18,16,0.55)" : "rgba(15,18,16,0.12)",
          }}
        />
      ))}
    </span>
  );
}
