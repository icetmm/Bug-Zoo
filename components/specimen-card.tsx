"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { toPng } from "html-to-image";
import type { BugRecord } from "@/lib/types";
import { FAMILY_META } from "@/lib/creatures";
import { plateForEntry } from "@/lib/catalog";
import { Creature } from "./creature";
import { DiagnosisCard } from "./diagnosis-card";
import { ShareCard } from "./share-card";

interface SpecimenCardProps {
  record: BugRecord;
  onRetire: (lesson: string) => void;
  onKeep: () => void;
}

export function SpecimenCard({ record, onRetire, onKeep }: SpecimenCardProps) {
  const meta = FAMILY_META[record.creature.family];
  const retired = record.status === "retired";
  const plate = plateForEntry(record.diagnosis.entryId);
  const shareRef = useRef<HTMLDivElement>(null);
  const [sharing, setSharing] = useState(false);
  const createdAt = new Date(record.createdAt);

  async function handleShare() {
    if (!shareRef.current || sharing) return;
    setSharing(true);
    try {
      const dataUrl = await toPng(shareRef.current, {
        width: 900,
        height: 1200,
        pixelRatio: 1,
        cacheBust: true,
        backgroundColor: "#F4EFE5",
      });
      const link = document.createElement("a");
      link.download = `${record.id}-${record.creature.name}.png`;
      link.href = dataUrl;
      link.click();
    } catch {
      // 分享卡生成失败不影响主流程
    } finally {
      setSharing(false);
    }
  }

  return (
    <>
      <section className="paper-card relative overflow-hidden">
        <div className="h-1.5 w-full" style={{ backgroundColor: meta.color }} />

        <header className="hairline flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3 sm:px-5">
          <span className="label">Specimen · 标本</span>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-ink/45">
            <span>{record.id}</span>
            <span>{createdAt.toLocaleString("zh-CN", { hour12: false })}</span>
            <span className="rounded-sm border border-ink/15 px-1.5 py-0.5">
              {record.language}
            </span>
          </div>
        </header>

        <div className="flex items-center gap-4 px-4 py-4 sm:gap-5 sm:px-5 sm:py-5">
          <div
            className={`relative shrink-0 overflow-hidden bg-paper ${
              retired ? "opacity-60 grayscale" : ""
            } h-[96px] w-[96px] sm:h-[132px] sm:w-[132px]`}
          >
            {plate ? (
              <img
                src={plate}
                alt={`${record.creature.name} 标本图`}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center">
                <Creature
                  creature={record.creature}
                  size={96}
                  muted={retired}
                />
              </div>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="font-serif text-[22px] leading-tight text-ink sm:text-[26px]">
              {record.creature.name}
            </h2>
            <p className="label mt-1.5 truncate">{record.creature.species}</p>
            <p
              className="mt-1 font-mono text-[10px] tracking-[0.18em]"
              style={{ color: meta.color }}
            >
              {meta.label} · {meta.latin}
            </p>
            <p className="mt-1 font-mono text-[10px] text-ink/40">
              {retired ? "已送别" : "还在逃"}
              {record.count && record.count > 1 ? ` · ×${record.count}` : ""}
            </p>
          </div>

          {retired && (
            <div className="animate-stamp shrink-0 border-2 border-rust/70 px-3 py-1 font-serif text-sm tracking-[0.2em] text-rust/80">
              已送别
            </div>
          )}
        </div>

        <div className="px-4 pb-4 sm:px-5 sm:pb-5">
          <div className="flex flex-wrap gap-2">
            {record.creature.traits.map((trait) => (
              <span
                key={trait}
                className="border border-ink/15 px-2 py-0.5 font-mono text-[10px] text-ink/55"
              >
                {trait}
              </span>
            ))}
          </div>
          <p className="mt-3 font-serif text-[14px] italic leading-6 text-ink/70">
            「{record.creature.quote}」
          </p>
          <p className="mt-1 font-mono text-[10px] leading-5 text-ink/40">
            {retired
              ? record.lesson ?? record.creature.epitaph
              : record.creature.epitaph}
          </p>
        </div>

        <div className="hairline border-t px-4 py-5 sm:px-5">
          <DiagnosisCard record={record} bare />
        </div>

        <div className="hairline grid gap-2 border-t px-4 py-4 sm:px-5">
          {retired ? (
            <div className="text-center">
              <p className="font-serif text-sm text-ink/60">
                它已经被送进图鉴。
              </p>
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                <Link
                  href="/zoo"
                  className="btn-ghost px-4 py-2 text-[13px]"
                >
                  去看看图鉴
                </Link>
                <Link
                  href="/"
                  className="btn-primary px-4 py-2 text-[13px]"
                >
                  再抓一个
                </Link>
              </div>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onRetire(record.creature.epitaph)}
                  className="btn-primary min-w-0 flex-1 px-4 py-2.5 text-[13px]"
                >
                  我修好了
                </button>
                <button
                  type="button"
                  onClick={onKeep}
                  className="btn-ghost min-w-0 flex-1 px-4 py-2.5 text-[13px]"
                >
                  {record.keptAt ? "再确认：它还在逃" : "它还在逃"}
                </button>
              </div>
              {record.keptAt && (
                <p className="text-center font-mono text-[10px] text-ink/40">
                  还在逃 ·{" "}
                  {new Date(record.keptAt).toLocaleString("zh-CN", {
                    hour12: false,
                  })}{" "}
                  已记录
                </p>
              )}
              <Link
                href="/"
                className="w-full px-4 py-2 text-center font-mono text-[12px] text-ink/50 transition-colors hover:text-ink"
              >
                再抓一个 →
              </Link>
            </>
          )}
          <button
            type="button"
            onClick={handleShare}
            disabled={sharing}
            className="w-full px-4 py-2 text-[12px] text-ink/45 transition-colors hover:text-ink disabled:opacity-50"
          >
            {sharing ? "正在生成分享卡…" : "下载分享卡"}
          </button>
        </div>
      </section>

      <div
        style={{
          position: "fixed",
          inset: 0,
          overflow: "hidden",
          pointerEvents: "none",
          zIndex: -1,
        }}
        aria-hidden="true"
      >
        <div style={{ position: "absolute", left: -4000, top: 0, opacity: 0 }}>
          <ShareCard ref={shareRef} record={record} />
        </div>
      </div>
    </>
  );
}
