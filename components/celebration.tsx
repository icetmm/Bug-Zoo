"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { CATALOG, plateForEntry } from "@/lib/catalog";
import { FAMILY_META } from "@/lib/creatures";
import type { Family } from "@/lib/types";

const CONFETTI_COLORS = ["#D99A45", "#7C9A76", "#D65A4A", "#0F1210"];

const FAMILY_TILT = [
  { rotate: -1.8, y: 10 },
  { rotate: 1.2, y: -6 },
  { rotate: -1.1, y: 16 },
  { rotate: 1.6, y: -10 },
  { rotate: -1.4, y: 8 },
  { rotate: 0.9, y: -4 },
];

// 大屏下小卡围绕居中的最终卡散开：位置、倾角、宽度各不相同，
// 但都卡在最终卡四周的缝隙锚点上，最多压到侧边空白，不挡科名和按钮。
const SCATTER = [
  { left: "3%", top: "3%", rot: -6, w: 290 },
  { left: "39%", top: "-6%", rot: 4.5, w: 230 },
  { left: "70%", top: "2%", rot: -3, w: 285 },
  { left: "-1%", top: "48%", rot: 5.5, w: 265 },
  { left: "68%", top: "50%", rot: -4, w: 295 },
  { left: "35%", top: "75%", rot: 2.5, w: 275 },
];

// 散开布局里的空隙，用博物馆小纸条补齐（仅大屏显示，纯装饰）。
const DECOR = [
  { left: "56%", top: "8%", rot: -8, text: "馆藏 30 / 30" },
  {
    left: "72%",
    top: "38%",
    rot: 3,
    text: "馆长批注 · 全部个体已完成防腐处理",
  },
  { left: "50%", top: "78%", rot: -6, text: "终期报告 · FINAL REPORT" },
  { left: "6%", top: "40%", rot: 5, text: "SPECIMEN No. 017" },
  { left: "20%", top: "36%", rot: -6, text: "已防腐" },
  { left: "58%", top: "88%", rot: -4, text: "夜行个体 · 已移除光源" },
  { left: "22%", top: "62%", rot: 9, text: "请勿投喂" },
];

export interface CelebrationItem {
  family?: Family;
}

interface CelebrationProps {
  items: CelebrationItem[];
  onCollect?: (item: CelebrationItem) => void;
  onCollectAll?: () => void;
  review?: boolean;
  onClose?: () => void;
}

function FamilyCard({ family }: { family: Family }) {
  const meta = FAMILY_META[family];
  const entries = CATALOG.filter((entry) => entry.family === family);

  return (
    <>
      <div className="h-1.5 w-full" style={{ backgroundColor: meta.color }} />
      <div className="px-5 pb-5 pt-4 text-center">
        <p className="label">Family complete</p>
        <h2 className="mt-2 font-serif text-[21px] leading-tight text-ink">
          {meta.label} · 全科收录
        </h2>
        <p
          className="mt-1 font-mono text-[10px] tracking-[0.18em]"
          style={{ color: meta.color }}
        >
          {meta.latin}
        </p>

        <div className="mt-4 flex justify-center gap-1.5">
          {entries.map((entry) => {
            const plate = plateForEntry(entry.entryId);
            return (
              <div
                key={entry.code}
                className="h-11 w-11 overflow-hidden border border-ink/15 bg-paper-2"
              >
                {plate && (
                  <img
                    src={plate}
                    alt={entry.title}
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
            );
          })}
        </div>

        <p className="mt-3 font-mono text-[10px] text-ink/40">
          {entries.length} / {entries.length} · 已入册
        </p>
        <p className="mt-2 text-[12px] leading-5 text-ink/55">
          这一科的五个标本都收齐了，翻到下一科吧。
        </p>
      </div>
    </>
  );
}

function AllCard() {
  const families = Object.keys(FAMILY_META) as Family[];

  return (
    <div className="relative px-5 pb-5 pt-7 text-ink sm:px-7 sm:pb-6 sm:pt-8">
      <p className="font-mono text-[10px] tracking-[0.24em] text-ink/45">
        FINAL ENTRY · 终期档案
      </p>
      <h2 className="mt-3 font-serif text-[30px] leading-tight">
        全馆收录
      </h2>
      <p className="mt-1.5 font-mono text-[10px] tracking-[0.2em] text-rust/80">
        30 / 30 SPECIMENS CATALOGUED
      </p>

      <div className="mt-5 grid grid-cols-6 gap-[3px] sm:grid-cols-10">
        {CATALOG.map((entry) => {
          const plate = plateForEntry(entry.entryId);
          return (
            <div
              key={entry.code}
              className="aspect-square overflow-hidden border border-ink/15 bg-paper-2"
              title={entry.title}
            >
              {plate && (
                <img
                  src={plate}
                  alt={entry.title}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5">
        {families.map((family) => (
          <span
            key={family}
            className="inline-flex items-center gap-1.5 font-mono text-[9px] tracking-[0.12em] text-ink/55"
          >
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ backgroundColor: FAMILY_META[family].color }}
            />
            {FAMILY_META[family].latin}
          </span>
        ))}
      </div>

      <div className="mt-5 h-px w-full bg-ink/15" />

      <div className="mt-4 flex items-center justify-between gap-4">
        <p className="text-left font-serif text-[13px] italic leading-6 text-ink/65">
          这座报错标本馆，
          <br />
          现在归你了。
        </p>
        <span className="shrink-0 rotate-[-8deg] border-2 border-rust/60 px-3 py-1.5 font-serif text-[10px] leading-[1.5] tracking-[0.18em] text-rust/75">
          已归档
          <br />
          ARCHIVED
        </span>
      </div>
    </div>
  );
}

function CardFrame({
  children,
  review,
  onCollect,
  plaque = false,
}: {
  children: ReactNode;
  review: boolean;
  onCollect?: () => void;
  plaque?: boolean;
}) {
  if (plaque) {
    return (
      <div className="relative border-2 border-ink bg-card text-center shadow-[0_22px_60px_rgba(15,18,16,0.4)]">
        <div className="pointer-events-none absolute inset-[5px] border border-ink/25" />
        <div className="relative">{children}</div>
        <div className="relative border-t border-ink/20 px-6 py-3.5">
          {review ? (
            <p className="font-mono text-[10px] tracking-[0.2em] text-ink/45">
              已入册 · CATALOGUED
            </p>
          ) : (
            <button
              type="button"
              onClick={onCollect}
              className="btn-primary w-full px-4 py-2.5 text-[12px]"
            >
              收下这张
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className="overflow-hidden border bg-paper text-center shadow-[0_14px_38px_rgba(15,18,16,0.2)]"
      style={{ borderColor: "rgba(15,18,16,0.2)" }}
    >
      {children}
      <div className="border-t border-ink/10 px-5 py-3">
        {review ? (
          <p className="font-mono text-[10px] tracking-[0.18em] text-ink/45">
            已入册 · CATALOGUED
          </p>
        ) : (
          <button
            type="button"
            onClick={onCollect}
            className="btn-primary w-full px-4 py-2 text-[12px]"
          >
            收下这张
          </button>
        )}
      </div>
    </div>
  );
}

export function Celebration({
  items,
  onCollect,
  onCollectAll,
  review = false,
  onClose,
}: CelebrationProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [replay, setReplay] = useState(0);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const update = () =>
      setScale(Math.min(1, (el.clientWidth - 32) / 1080));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  if (items.length === 0) return null;

  const allCard = items.find((item) => !item.family);
  const familyCards = items.filter(
    (item): item is CelebrationItem & { family: Family } =>
      Boolean(item.family),
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="fixed inset-0 bg-ink/45" aria-hidden="true" />

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        {Array.from({ length: 24 }).map((_, index) => (
          <span
            key={index}
            className="confetti-piece"
            style={{
              left: `${(index * 4.2 + 2) % 96}%`,
              backgroundColor: CONFETTI_COLORS[index % CONFETTI_COLORS.length],
              animationDelay: `${(index % 7) * 0.18}s`,
              animationDuration: `${2 + (index % 4) * 0.35}s`,
            }}
          />
        ))}
      </div>

      <div
        ref={wrapRef}
        className="relative flex min-h-full justify-center px-4 pb-44 pt-12 lg:pt-24"
      >
        {allCard ? (
          <div
            key={`stage-${replay}`}
            className="scatter-stage relative m-auto h-[900px] w-[1080px] shrink-0"
            style={{ zoom: scale }}
            role="dialog"
            aria-modal="true"
          >
            <div className="animate-card-in absolute left-1/2 top-1/2 z-10 w-[420px] -translate-x-1/2 -translate-y-1/2">
              <div style={{ transform: "rotate(-0.7deg)" }}>
                <CardFrame
                  plaque
                  review={review}
                  onCollect={onCollect ? () => onCollect(allCard) : undefined}
                >
                  <AllCard />
                </CardFrame>
              </div>
            </div>

            <div className="contents">
              {familyCards.map((item, index) => {
                const pos = SCATTER[index % SCATTER.length];
                return (
                  <div
                    key={item.family}
                    className="scatter-card animate-card-in"
                    style={
                      {
                        "--sx": pos.left,
                        "--sy": pos.top,
                        "--sw": `${pos.w}px`,
                        animationDelay: `${index * 90}ms`,
                      } as CSSProperties
                    }
                  >
                    <div style={{ transform: `rotate(${pos.rot}deg)` }}>
                      <CardFrame
                        review={review}
                        onCollect={
                          onCollect ? () => onCollect(item) : undefined
                        }
                      >
                        <FamilyCard family={item.family} />
                      </CardFrame>
                    </div>
                  </div>
                );
              })}
            </div>

            {DECOR.map((d, i) => (
              <div
                key={i}
                aria-hidden="true"
                className="decor-tag animate-card-in"
                style={{ left: d.left, top: d.top, animationDelay: `${700 + i * 130}ms` }}
              >
                <div
                  className="flex items-center gap-2 border border-ink/25 bg-paper px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-ink/60 shadow-[0_10px_24px_rgba(15,18,16,0.25)]"
                  style={{ transform: `rotate(${d.rot}deg)` }}
                >
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-rust/70" />
                  {d.text}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div
            key={`grid-${replay}`}
            className="celebration-body grid m-auto w-full max-w-[1000px] grid-cols-1 justify-items-center gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
            role="dialog"
            aria-modal="true"
          >
            {familyCards.map((item, index) => {
              const tilt = FAMILY_TILT[index % FAMILY_TILT.length];
              return (
                <div
                  key={item.family}
                  className="animate-card-in w-full max-w-[300px]"
                  style={{ animationDelay: `${index * 60}ms` }}
                >
                  <div
                    style={{
                      transform: `rotate(${tilt.rotate}deg) translateY(${tilt.y}px)`,
                    }}
                  >
                    <CardFrame
                      review={review}
                      onCollect={onCollect ? () => onCollect(item) : undefined}
                    >
                      <FamilyCard family={item.family} />
                    </CardFrame>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-10">
        <div className="pointer-events-auto flex flex-col items-center gap-3 bg-gradient-to-t from-ink/85 via-ink/65 to-transparent px-4 pb-8 pt-12">
          {review ? (
            <button
              type="button"
              onClick={onClose}
              className="border border-paper/35 px-5 py-2 text-[12px] text-paper/85 transition-colors hover:border-paper/70 hover:text-paper"
            >
              关闭
            </button>
          ) : (
            <button
              type="button"
              onClick={onCollectAll}
              className="border border-paper/35 px-5 py-2 text-[12px] text-paper/85 transition-colors hover:border-paper/70 hover:text-paper"
            >
              全部收下（{items.length} 张）
            </button>
          )}
          {review ? (
            <button
              type="button"
              onClick={() => setReplay((value) => value + 1)}
              className="font-mono text-[11px] text-paper/60 transition-colors hover:text-paper"
            >
              重览卡片 ↻
            </button>
          ) : (
            <Link
              href="/"
              className="font-mono text-[11px] text-paper/60 transition-colors hover:text-paper"
            >
              再抓一只 →
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
