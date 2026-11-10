"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useBugStore } from "@/lib/store";
import { useHydrated } from "@/lib/use-hydrated";
import { CATALOG, collectCatalog } from "@/lib/catalog";
import { FAMILY_META } from "@/lib/creatures";
import type { Family } from "@/lib/types";
import { encodeCollection } from "@/lib/share";
import { ZooGrid } from "@/components/zoo-grid";
import { Celebration } from "@/components/celebration";
import type { CelebrationItem } from "@/components/celebration";

const CELEBRATED_KEY = "bz-celebrated-v2";
const LEGACY_CELEBRATED_KEY = "bz-celebrated-v1";

interface CelebratedState {
  families: Family[];
  all: boolean;
}

function readCelebrated(): CelebratedState {
  try {
    const current = localStorage.getItem(CELEBRATED_KEY);
    if (current) {
      const parsed = JSON.parse(current);
      return {
        families: Array.isArray(parsed?.families) ? parsed.families : [],
        all: Boolean(parsed?.all),
      };
    }

    // 旧版“点一次收下全部”会把 all 一起置为 true，导致最终卡片不再出现。
    // 这里只保留已庆祝的科，把最终卡片重新放出来。
    const legacy = localStorage.getItem(LEGACY_CELEBRATED_KEY);
    if (legacy) {
      const parsed = JSON.parse(legacy);
      const state: CelebratedState = {
        families: Array.isArray(parsed?.families) ? parsed.families : [],
        all: false,
      };
      localStorage.setItem(CELEBRATED_KEY, JSON.stringify(state));
      return state;
    }

    return { families: [], all: false };
  } catch {
    return { families: [], all: false };
  }
}

export default function ZooPage() {
  const hydrated = useHydrated();
  const records = useBugStore((state) => state.records);
  const [celebrations, setCelebrations] = useState<CelebrationItem[] | null>(
    null,
  );
  const [reviewing, setReviewing] = useState(false);
  const [copied, setCopied] = useState(false);

  const slots = collectCatalog(records);
  const collected = slots.filter((slot) => slot.records.length > 0).length;
  const completedFamilies = (Object.keys(FAMILY_META) as Family[]).filter(
    (name) =>
      slots
        .filter((slot) => slot.entry.family === name)
        .every((slot) => slot.records.length > 0),
  );
  const reviewItems: CelebrationItem[] = [
    ...(collected === CATALOG.length ? [{} as CelebrationItem] : []),
    ...completedFamilies.map((family) => ({ family })),
  ];
  const retired = records.filter((record) => record.status === "retired").length;
  const individuals = records.reduce(
    (sum, record) => sum + (record.count ?? 1),
    0,
  );

  useEffect(() => {
    if (!hydrated || celebrations) return;
    const celebrated = readCelebrated();
    const items: CelebrationItem[] = [];

    if (collected === CATALOG.length && !celebrated.all) {
      items.push({});
    }

    (Object.keys(FAMILY_META) as Family[]).forEach((name) => {
      const familySlots = slots.filter((slot) => slot.entry.family === name);
      const complete = familySlots.every((slot) => slot.records.length > 0);
      if (complete && !celebrated.families.includes(name)) {
        items.push({ family: name });
      }
    });

    if (items.length > 0) setCelebrations(items);
  }, [hydrated, celebrations, collected, slots]);

  function persistCelebrated(items: CelebrationItem[]) {
    if (items.length === 0) return;
    const celebrated = readCelebrated();
    const families = new Set<Family>(celebrated.families);
    let all = celebrated.all;
    items.forEach((item) => {
      if (item.family) {
        families.add(item.family);
      } else {
        all = true;
        (Object.keys(FAMILY_META) as Family[]).forEach((name) =>
          families.add(name),
        );
      }
    });
    try {
      localStorage.setItem(
        CELEBRATED_KEY,
        JSON.stringify({ families: Array.from(families), all }),
      );
    } catch {
      // 忽略存储失败
    }
  }

  function collectOne(item: CelebrationItem) {
    persistCelebrated([item]);
    setCelebrations((current) => {
      const remaining = (current ?? []).filter((entry) => entry !== item);
      return remaining.length > 0 ? remaining : null;
    });
  }

  function collectAll() {
    persistCelebrated(celebrations ?? []);
    setCelebrations(null);
  }

  async function handleShare() {
    const code = encodeCollection(records);
    const url = `${window.location.origin}/share?d=${code}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt("复制这条图鉴链接发给朋友", url);
    }
  }

  return (
    <div className="pt-8 sm:pt-10">
      {celebrations && (
        <Celebration
          items={celebrations}
          onCollect={collectOne}
          onCollectAll={collectAll}
        />
      )}
      {!celebrations && reviewing && (
        <Celebration
          items={reviewItems}
          review
          onClose={() => setReviewing(false)}
        />
      )}
      <div className="hairline flex flex-wrap items-end justify-between gap-4 border-b pb-4">
        <div>
          <span className="label">Collection · 图鉴</span>
          <h1 className="mt-3 font-serif text-[26px] leading-tight text-ink sm:text-[32px]">
            错误自然史图鉴
          </h1>
          <p className="mt-2 text-[13px] text-ink/50">
            6 科 · {CATALOG.length} 个图鉴位。同一种错误只点亮一格。
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-[11px] text-ink/45">
          <span>
            收录 {collected} / {CATALOG.length}
          </span>
          <span>个体 {individuals}</span>
          <span>已送别 {retired}</span>
          <button
            type="button"
            onClick={handleShare}
            className="text-ink/70 transition-colors hover:text-ink"
          >
            {copied ? "链接已复制 ✓" : "分享图鉴 →"}
          </button>
          {reviewItems.length > 0 ? (
            <button
              type="button"
              onClick={() => setReviewing(true)}
              className="text-ink/70 transition-colors hover:text-ink"
            >
              重览卡片 ↻
            </button>
          ) : (
            <Link href="/" className="text-ink/70 hover:text-ink">
              再收容一只 →
            </Link>
          )}
        </div>
      </div>

      <div className="mt-5">
        <div className="h-1 w-full bg-ink/10">
          <div
            className="h-1 bg-ink/60 transition-[width] duration-300"
            style={{ width: `${Math.round((collected / CATALOG.length) * 100)}%` }}
          />
        </div>
        <div className="mt-2 flex justify-between font-mono text-[10px] text-ink/35">
          <span>COLLECTION PROGRESS</span>
          <span>{Math.round((collected / CATALOG.length) * 100)}%</span>
        </div>
      </div>

      {records.length === 0 && (
        <div className="mt-8 border border-dashed border-ink/20 bg-paper-2/20 px-5 py-4">
          <p className="font-serif text-[15px] text-ink/60">
            图鉴还是空的，去收容第一只 Bug 吧。
          </p>
          <Link href="/" className="mt-2 inline-block font-mono text-[11px] text-ink/60 underline">
            去收容所 →
          </Link>
        </div>
      )}

      <div className="mt-10">
        {hydrated ? (
          <ZooGrid records={records} />
        ) : (
          <div className="paper-card h-48 animate-pulse" />
        )}
      </div>
    </div>
  );
}
