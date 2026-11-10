"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { BugRecord } from "@/lib/types";
import { EXAMPLES } from "@/lib/examples";
import { nextBugId, useBugStore } from "@/lib/store";
import { useHydrated } from "@/lib/use-hydrated";
import { ScanOverlay, ScanStatus, ScanSteps } from "@/components/scan-overlay";
import { Creature as CreatureView } from "@/components/creature";
import { plateForEntry } from "@/lib/catalog";
import { MAX_ERROR_LENGTH, runIntake } from "@/lib/intake";

// 本地管线几乎是瞬时完成，保留最短扫描时长让收容动画能完整播放。
const MIN_SCAN_MS = 900;

export default function HomePage() {
  const router = useRouter();
  const hydrated = useHydrated();
  const records = useBugStore((state) => state.records);
  const addRecord = useBugStore((state) => state.addRecord);
  const recordAgain = useBugStore((state) => state.recordAgain);

  const [raw, setRaw] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const recent = hydrated ? records.slice(-3).reverse() : [];

  async function handleSubmit() {
    if (!raw.trim() || loading) return;
    setLoading(true);
    setError(null);

    try {
      if (!raw.trim()) {
        throw new Error("请先贴入报错");
      }
      if (raw.length > MAX_ERROR_LENGTH) {
        throw new Error("报错太长，请截取关键部分");
      }

      const startedAt = Date.now();
      const data = runIntake(raw);
      const remaining = MIN_SCAN_MS - (Date.now() - startedAt);
      if (remaining > 0) {
        await new Promise((resolve) => setTimeout(resolve, remaining));
      }

      const existing = records.find(
        (record) => record.diagnosis.entryId === data.diagnosis.entryId,
      );

      if (existing) {
        recordAgain(existing.id);
        router.push(`/bug/${existing.id}`);
        return;
      }

      const record: BugRecord = {
        id: nextBugId(records),
        rawError: raw,
        language: data.language,
        diagnosis: data.diagnosis,
        creature: data.creature,
        status: "escaped",
        createdAt: new Date().toISOString(),
      };
      addRecord(record);
      router.push(`/bug/${record.id}`);
    } catch (submitError) {
      setError(
        submitError instanceof Error ? submitError.message : "提交失败，请重试",
      );
      setLoading(false);
    }
  }

  return (
    <div className="pt-8 sm:pt-12">
      <section className="animate-fade-up">
        <span className="label">Shelter · 收容所</span>
        <h1 className="mt-4 font-serif text-[32px] leading-[1.2] tracking-wide text-ink sm:text-[44px] lg:text-[52px]">
          把你最烦的报错，
          <br />
          扔进来。
        </h1>
        <p className="mt-5 max-w-xl text-[14px] leading-7 text-ink/55">
          贴一段报错原文。我们会辨认它的科属、生成一份可验证的病历，
          再把它做成一只只属于你的标本。修好之后，送进图鉴。
        </p>
      </section>

      <section className="mt-10">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="label mr-1">Try</span>
          {EXAMPLES.map((example) => (
            <button
              key={example.label}
              type="button"
              onClick={() => setRaw(example.raw)}
              className="border border-ink/15 px-3 py-1 font-mono text-[11px] text-ink/55 transition-colors hover:border-ink/35 hover:text-ink"
            >
              {example.label}
            </button>
          ))}
        </div>

        <div className="paper-card">
          <div className="hairline flex items-center justify-between border-b px-5 py-3">
            <span className="label">Intake · 收容登记</span>
            {loading ? (
              <ScanStatus />
            ) : (
              <span className="font-mono text-[11px] text-ink/35">
                {raw.length} chars
              </span>
            )}
          </div>

          <div className="relative">
            <textarea
              value={raw}
              onChange={(event) => setRaw(event.target.value)}
              readOnly={loading}
              spellCheck={false}
              placeholder={`Traceback (most recent call last):\n  File "app/main.py", line 3, in <module>\n    import requests\nModuleNotFoundError: No module named 'requests'`}
              className={`min-h-[220px] w-full resize-y bg-transparent px-4 py-4 font-mono text-[16px] leading-6 text-ink outline-none placeholder:text-ink/25 sm:px-5 sm:text-[12.5px] ${
                loading ? "text-ink/55" : ""
              }`}
            />
            {loading && <ScanOverlay />}
          </div>

          <div className="hairline flex flex-wrap items-center justify-between gap-3 border-t px-5 py-3">
            {loading ? (
              <ScanSteps />
            ) : (
              <p className="font-mono text-[10px] leading-5 text-ink/35">
                Python · JavaScript · Node · 环境配置
                <span className="mx-2 text-ink/15">|</span>
                key / token / 用户名会自动脱敏
              </p>
            )}
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!raw.trim() || loading}
              className="btn-primary w-full px-5 py-2.5 text-[13px] tracking-wide sm:w-auto"
            >
              {loading ? "正在收容…" : "收容这只 Bug"}
            </button>
          </div>
        </div>

        {error && (
          <p className="mt-3 font-mono text-[11px] text-rust">{error}</p>
        )}
      </section>

      {recent.length > 0 && (
        <section className="mt-10 sm:mt-16">
          <div className="hairline flex items-baseline justify-between border-b pb-3">
            <h2 className="font-serif text-lg text-ink">最近收容</h2>
            <Link
              href="/zoo"
              className="font-mono text-[11px] text-ink/45 hover:text-ink"
            >
              全部图鉴 →
            </Link>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recent.map((record) => {
              const thumb = plateForEntry(record.diagnosis.entryId)?.replace(
                "/plates/",
                "/plates/thumbs/",
              );

              return (
                <Link
                  key={record.id}
                  href={`/bug/${record.id}`}
                  className="paper-card flex items-center gap-3 px-4 py-3 transition-transform duration-150 hover:-translate-y-0.5"
                >
                  {thumb ? (
                    <img
                      src={thumb}
                      alt={record.creature.name}
                      decoding="async"
                      className={`h-16 w-16 shrink-0 rounded-md object-cover ring-1 ring-ink/10 ${
                        record.status === "retired" ? "opacity-60 grayscale" : ""
                      }`}
                    />
                  ) : (
                    <CreatureView
                      creature={record.creature}
                      size={64}
                      muted={record.status === "retired"}
                    />
                  )}
                  <div className="min-w-0">
                    <p className="truncate font-serif text-[15px] text-ink">
                      {record.creature.name}
                    </p>
                    <p className="mt-0.5 truncate font-mono text-[10px] text-ink/40">
                      {record.id} · {record.diagnosis.family}
                      {(record.count ?? 1) > 1 && ` · ×${record.count}`}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
