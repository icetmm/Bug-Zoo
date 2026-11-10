"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { specimenName } from "./creatures";
import type { BugRecord } from "./types";

interface BugState {
  records: BugRecord[];
  addRecord: (record: BugRecord) => void;
  recordAgain: (id: string) => void;
  retire: (id: string, lesson?: string) => void;
  keepEscaped: (id: string) => void;
}

export const useBugStore = create<BugState>()(
  persist(
    (set) => ({
      records: [],
      addRecord: (record) =>
        set((state) => ({ records: [...state.records, record] })),
      recordAgain: (id) =>
        set((state) => ({
          records: state.records.map((record) =>
            record.id === id
              ? {
                  ...record,
                  count: (record.count ?? 1) + 1,
                  lastSeenAt: new Date().toISOString(),
                }
              : record,
          ),
        })),
      retire: (id, lesson) =>
        set((state) => ({
          records: state.records.map((record) =>
            record.id === id
              ? {
                  ...record,
                  status: "retired",
                  retiredAt: new Date().toISOString(),
                  lesson: lesson ?? record.creature.epitaph,
                }
              : record,
          ),
        })),
      keepEscaped: (id) =>
        set((state) => ({
          records: state.records.map((record) =>
            record.id === id
              ? {
                  ...record,
                  status: "escaped",
                  keptAt: new Date().toISOString(),
                  retiredAt: undefined,
                }
              : record,
          ),
        })),
    }),
    {
      name: "bug-zoo-v1",
      // 旧记录的名字来自随机词库，可能与插画里的动物不一致，这里统一按图鉴位纠正。
      version: 1,
      migrate: (persisted) => {
        const state = persisted as { records?: BugRecord[] };
        const records = (state.records ?? []).map((record) => ({
          ...record,
          creature: {
            ...record.creature,
            name:
              specimenName(record.diagnosis.entryId) ?? record.creature.name,
          },
        }));
        return { records } as BugState;
      },
      partialize: (state) => ({ records: state.records }),
    },
  ),
);

export function nextBugId(records: BugRecord[]): string {
  return `BZ-${String(records.length + 1).padStart(4, "0")}`;
}
