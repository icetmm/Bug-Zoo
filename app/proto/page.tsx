"use client";

import Link from "next/link";
import { useMemo } from "react";
import type { ReactNode } from "react";
import { DiagnosisCard } from "@/components/diagnosis-card";
import { plateForEntry } from "@/lib/catalog";
import { FAMILY_META, makeCreature } from "@/lib/creatures";
import { buildLocalDiagnosis } from "@/lib/diagnose";
import { EXAMPLES } from "@/lib/examples";
import { KNOWLEDGE } from "@/lib/knowledge";
import { parseError } from "@/lib/parse";
import { retrieve } from "@/lib/retrieve";
import type { BugRecord } from "@/lib/types";

function useSampleRecord(): BugRecord {
  return useMemo(() => {
    const raw = EXAMPLES[0].raw;
    const parsed = parseError(raw);
    const diagnosis = buildLocalDiagnosis(parsed, retrieve(parsed, KNOWLEDGE));
    return {
      id: "BZ-0001",
      rawError: raw,
      language: parsed.language,
      diagnosis,
      creature: makeCreature(
        diagnosis.family,
        diagnosis.errorType,
        diagnosis.entryId,
      ),
      status: "escaped",
      createdAt: new Date().toISOString(),
      count: 1,
    };
  }, []);
}

function Frame({
  width,
  height,
  children,
}: {
  width: number;
  height: number;
  children: ReactNode;
}) {
  return (
    <div
      className="shrink-0 overflow-hidden border border-ink/15 bg-paper-2"
      style={{ width }}
    >
      <div
        className="overflow-y-auto px-3 py-3"
        style={{ height }}
      >
        {children}
      </div>
    </div>
  );
}

function Specimen({
  record,
  compact = false,
}: {
  record: BugRecord;
  compact?: boolean;
}) {
  const plate = plateForEntry(record.diagnosis.entryId);
  const meta = FAMILY_META[record.diagnosis.family];

  if (compact) {
    return (
      <div className="paper-card flex items-center gap-3 p-3">
        <div className="h-[72px] w-[72px] shrink-0 overflow-hidden bg-paper-2">
          {plate && (
            <img
              src={plate}
              alt={record.creature.name}
              className="h-full w-full object-cover"
            />
          )}
        </div>
        <div className="min-w-0">
          <p className="truncate font-serif text-[17px] leading-tight text-ink">
            {record.creature.name}
          </p>
          <p className="mt-1 truncate font-mono text-[10px] text-ink/45">
            {record.creature.species}
          </p>
          <p
            className="mt-1 font-mono text-[10px] tracking-[0.12em]"
            style={{ color: meta.color }}
          >
            {meta.label} · 还在逃
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="paper-card overflow-hidden">
      <div className="aspect-square w-full bg-paper-2">
        {plate && (
          <img
            src={plate}
            alt={record.creature.name}
            className="h-full w-full object-cover"
          />
        )}
      </div>
      <div className="px-4 py-4 text-center">
        <p className="font-serif text-[24px] leading-tight text-ink">
          {record.creature.name}
        </p>
        <p className="mt-2 break-all font-mono text-[10px] tracking-[0.16em] text-ink/45">
          {record.creature.species}
        </p>
        <p
          className="mt-2 font-mono text-[10px] tracking-[0.12em]"
          style={{ color: meta.color }}
        >
          {meta.label} · {meta.latin}
        </p>
        <p className="mt-3 border-t border-ink/10 pt-3 text-[13px] leading-6 text-ink/60">
          「{record.creature.quote}」
        </p>
        <div className="mt-4 flex gap-2">
          <button type="button" className="btn-primary flex-1 py-2 text-[12px]">
            修复好了，送别
          </button>
          <button type="button" className="btn-ghost px-3 py-2 text-[12px]">
            还在逃
          </button>
        </div>
      </div>
    </div>
  );
}

function MergedCard({ record }: { record: BugRecord }) {
  const plate = plateForEntry(record.diagnosis.entryId);
  const meta = FAMILY_META[record.diagnosis.family];

  return (
    <div className="paper-card overflow-hidden">
      <div
        className="h-1 w-full"
        style={{ backgroundColor: meta.color }}
      />
      <div className="flex items-center gap-3 border-b border-ink/10 p-3">
        <div className="h-[76px] w-[76px] shrink-0 overflow-hidden bg-paper-2">
          {plate && (
            <img
              src={plate}
              alt={record.creature.name}
              className="h-full w-full object-cover"
            />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate font-serif text-[18px] leading-tight text-ink">
            {record.creature.name}
          </p>
          <p className="mt-1 font-mono text-[10px] tracking-[0.1em]" style={{ color: meta.color }}>
            {meta.label} · {record.diagnosis.errorType}
          </p>
          <p className="mt-1 font-mono text-[10px] text-ink/40">
            {record.id} · 还在逃
          </p>
        </div>
      </div>

      <div className="px-4 py-4">
        <p className="text-[10px] tracking-[0.18em] text-ink/35">DIAGNOSIS · 病历</p>
        <p className="mt-2 text-[15px] leading-[1.6] text-ink">
          {record.diagnosis.summary}
        </p>

        <p className="mt-4 text-[10px] tracking-[0.18em] text-ink/35">
          CAUSES · 病因排序
        </p>
        <div className="mt-2 space-y-3">
          {record.diagnosis.causes.slice(0, 2).map((cause, index) => (
            <div key={cause.title} className="border-t border-ink/10 pt-2">
              <div className="flex items-baseline justify-between gap-2">
                <p className="font-serif text-[13px] text-ink">
                  {String(index + 1).padStart(2, "0")} {cause.title}
                </p>
                <span className="font-mono text-[10px] text-ink/35">
                  {Math.round(cause.confidence * 100)}%
                </span>
              </div>
              <p className="mt-1 break-all font-mono text-[10px] leading-4 text-ink/50">
                {cause.evidence}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-4 text-[10px] tracking-[0.18em] text-ink/35">
          FIRST CHECKS · 先跑这三条
        </p>
        <ul className="mt-2 space-y-1 font-mono text-[10px] text-ink/55">
          {record.diagnosis.firstChecks.slice(0, 3).map((check) => (
            <li key={check} className="break-words">→ {check}</li>
          ))}
        </ul>
      </div>

      <div className="flex gap-2 border-t border-ink/10 px-4 py-3">
        <button type="button" className="btn-primary flex-1 py-2 text-[12px]">
          修复好了，送别
        </button>
        <button type="button" className="btn-ghost px-3 py-2 text-[12px]">
          还在逃
        </button>
      </div>
    </div>
  );
}

function Variant({
  tag,
  title,
  note,
  children,
}: {
  tag: string;
  title: string;
  note: string;
  children: ReactNode;
}) {
  return (
    <section className="border-t border-ink/10 pt-6">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="label">{tag}</span>
        <h2 className="font-serif text-[20px] text-ink">{title}</h2>
      </div>
      <p className="mt-1 max-w-2xl text-[12px] leading-6 text-ink/50">{note}</p>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export default function ProtoPage() {
  const record = useSampleRecord();

  return (
    <div className="pt-8 sm:pt-10">
      <div className="hairline flex flex-wrap items-center justify-between gap-3 border-b pb-4">
        <div>
          <span className="label">Layout prototypes · 布局原型</span>
          <h1 className="mt-3 font-serif text-[26px] leading-tight text-ink sm:text-[32px]">
            病历与标本，怎么放在一起
          </h1>
          <p className="mt-2 max-w-2xl text-[13px] leading-6 text-ink/50">
            四个方案，用的都是同一份真实诊断数据（Python 模块找不到）。B、C、D 放在
            390px 的手机框里，A 放在 760px 的平板框里，直接对比即可。
          </p>
        </div>
        <Link href="/" className="font-mono text-[11px] text-ink/45 hover:text-ink">
          回到线上版 →
        </Link>
      </div>

      <div className="mt-8 space-y-10">
        <Variant
          tag="A"
          title="并排两栏"
          note="断点从 768 降到 620px：左侧病历可滚动阅读，右侧标本吸顶。手机上仍然上下堆叠。适合平板横屏与桌面，手机不适用。"
        >
          <Frame width={760} height={620}>
            <div className="grid grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-4">
              <DiagnosisCard record={record} />
              <Specimen record={record} />
            </div>
          </Frame>
        </Variant>

        <Variant
          tag="B"
          title="手机顶部标本条"
          note="手机上把标本压成一条：72px 缩略图、名字、科属、状态，置顶在病历上方。同屏既能看见标本，也能读诊断，完整大图仍然留在页面底部。"
        >
          <Frame width={390} height={720}>
            <div className="space-y-3">
              <Specimen record={record} compact />
              <DiagnosisCard record={record} />
            </div>
          </Frame>
        </Variant>

        <Variant
          tag="C"
          title="合并为一张卡"
          note="标本与病历合成一张卡：顶部是标本摘要，往下直接是诊断内容，底部是送别按钮。信息最紧凑，但一屏内信息密度也最高。"
        >
          <Frame width={390} height={720}>
            <MergedCard record={record} />
          </Frame>
        </Variant>

        <Variant
          tag="D"
          title="标本在前"
          note="保持上下堆叠，但顺序调换：先看到标本全身，再往下读诊断。代价是要滚动才能读到病因，适合更看重「收集感」的场景。"
        >
          <Frame width={390} height={720}>
            <div className="space-y-3">
              <Specimen record={record} />
              <DiagnosisCard record={record} />
            </div>
          </Frame>
        </Variant>
      </div>

      <p className="mt-10 border-t border-ink/10 pt-4 font-mono text-[11px] text-ink/40">
        原型页不会写入你的收容记录。选好之后告诉我 A / B / C / D，我再接到 /bug/[id] 的正式页面。
      </p>
    </div>
  );
}
