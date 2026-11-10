"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useBugStore } from "@/lib/store";
import { useHydrated } from "@/lib/use-hydrated";
import { SpecimenCard } from "@/components/specimen-card";

export default function BugDetail({ id }: { id: string }) {
  const hydrated = useHydrated();
  const records = useBugStore((state) => state.records);
  const retire = useBugStore((state) => state.retire);
  const keepEscaped = useBugStore((state) => state.keepEscaped);

  const record = records.find((item) => item.id === id);

  if (!hydrated) {
    return (
      <div className="pt-8 sm:pt-12">
        <div className="paper-card h-64 animate-pulse" />
      </div>
    );
  }

  if (!record) {
    return (
      <div className="pt-16 text-center">
        <p className="font-serif text-xl text-ink/60">没有找到这只标本。</p>
        <p className="mt-2 font-mono text-[11px] text-ink/40">
          它可能还没被收容，或者换了设备。
        </p>
        <Link
          href="/"
          className="btn-primary mt-6 inline-block px-5 py-2.5 text-[13px]"
        >
          去收容所
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-8 sm:pt-10">
      <div className="hairline flex flex-wrap items-center justify-between gap-3 border-b pb-4">
        <Link
          href="/"
          className="font-mono text-[11px] text-ink/45 hover:text-ink"
        >
          ← 收容所
        </Link>
        <div className="flex items-center gap-4">
          <span className="label">Diagnosis complete</span>
          <Link
            href="/zoo"
            className="font-mono text-[11px] text-ink/45 hover:text-ink"
          >
            图鉴 →
          </Link>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mt-6 w-full max-w-[860px] sm:mt-8"
      >
        <SpecimenCard
          record={record}
          onRetire={(lesson) => retire(record.id, lesson)}
          onKeep={() => keepEscaped(record.id)}
        />
        {record.status === "retired" && (
          <p className="mt-3 text-center font-mono text-[11px] text-ink/40">
            已入图鉴。想再收容一只，回{" "}
            <Link href="/" className="text-ink/70 underline">
              收容所
            </Link>
            。
          </p>
        )}
      </motion.div>
    </div>
  );
}
