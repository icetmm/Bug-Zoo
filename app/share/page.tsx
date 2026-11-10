"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CATALOG, plateForEntry } from "@/lib/catalog";
import { FAMILY_META } from "@/lib/creatures";
import { decodeCollection } from "@/lib/share";
import type { Family } from "@/lib/types";

const FAMILIES = Object.keys(FAMILY_META) as Family[];

export default function SharedCollectionPage() {
  const [ids, setIds] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setIds(decodeCollection(params.get("d")));
    setLoaded(true);
  }, []);

  const collected = new Set(ids);

  return (
    <div className="pt-8 sm:pt-10">
      <div className="hairline border-b pb-5">
        <span className="label">Shared collection · 分享的图鉴</span>
        <h1 className="mt-3 font-serif text-[26px] leading-tight text-ink sm:text-[32px]">
          有人寄来了一份报错图鉴
        </h1>
        <p className="mt-2 text-[13px] leading-6 text-ink/50">
          已收容 {collected.size} / {CATALOG.length} 个图鉴位。虚线格代表还没被抓到的错误。
        </p>
      </div>

      {loaded && (
        <div className="mt-8 space-y-8">
          {FAMILIES.map((family) => {
            const meta = FAMILY_META[family];
            const entries = CATALOG.filter((entry) => entry.family === family);
            const owned = entries.filter((entry) => collected.has(entry.entryId));

            return (
              <section key={family}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-3">
                    <h2 className="font-serif text-[18px] text-ink">
                      {meta.label}
                    </h2>
                    <span className="label" style={{ color: meta.color }}>
                      {meta.latin}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-ink/40">
                    {owned.length} / {entries.length}
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
                  {entries.map((entry) => {
                    const owned = collected.has(entry.entryId);
                    const plate = plateForEntry(entry.entryId);
                    return (
                      <div
                        key={entry.code}
                        className={`relative overflow-hidden border ${
                          owned
                            ? "border-ink/20 bg-card"
                            : "border-dashed border-ink/20 bg-paper-2/30"
                        }`}
                      >
                        <div className="relative aspect-square w-full bg-paper-2">
                          {owned && plate ? (
                            <img
                              src={plate}
                              alt={entry.title}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center">
                              <span className="font-serif text-[22px] text-ink/25">
                                ?
                              </span>
                            </div>
                          )}
                          <span className="absolute left-1.5 top-1.5 font-mono text-[9px] tracking-[0.08em] text-ink/45">
                            {entry.code}
                          </span>
                        </div>
                        <div className="px-2 py-2">
                          <p className="truncate font-serif text-[13px] text-ink/80">
                            {owned ? entry.title : "未收容"}
                          </p>
                          <p className="mt-0.5 truncate font-mono text-[9px] text-ink/35">
                            {owned ? entry.errorType : "—"}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}

      <div className="paper-card mt-10 px-5 py-6 sm:px-7 sm:py-7">
        <p className="label">Invitation · 邀请</p>
        <h2 className="mt-3 font-serif text-[20px] leading-tight text-ink sm:text-[24px]">
          你的报错，也值得被做成标本
        </h2>
        <p className="mt-2 max-w-xl text-[13px] leading-6 text-ink/55">
          贴一段报错，Bug 动物园会辨认它属于哪一科，做成标本收进你的图鉴。
        </p>
        <Link href="/" className="btn-primary mt-5 inline-block px-5 py-2.5 text-[13px]">
          去抓一只 →
        </Link>
      </div>
    </div>
  );
}
