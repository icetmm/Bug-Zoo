import { KNOWLEDGE } from "./knowledge";
import type { BugRecord, Family } from "./types";

export type Rarity = "common" | "uncommon" | "rare";

export interface CatalogEntry {
  code: string;
  entryId: string;
  family: Family;
  title: string;
  errorType: string;
  rarity: Rarity;
}

export interface CatalogSlot {
  entry: CatalogEntry;
  records: BugRecord[];
}

export const RARITY_LABEL: Record<Rarity, string> = {
  common: "常见",
  uncommon: "少见",
  rare: "稀有",
};

export const RARITY_LEVEL: Record<Rarity, number> = {
  common: 1,
  uncommon: 2,
  rare: 3,
};

const PREFIX: Record<Family, string> = {
  env: "ENV",
  null: "NUL",
  syntax: "SYN",
  async: "ASY",
  network: "NET",
  memory: "MEM",
};

export const CATALOG: CatalogEntry[] = KNOWLEDGE.map((entry) => {
  const familyIndex = KNOWLEDGE.filter(
    (item) => item.family === entry.family,
  ).findIndex((item) => item.id === entry.id);

  const rarity: Rarity =
    familyIndex >= 4 ? "rare" : familyIndex === 3 ? "uncommon" : "common";

  return {
    code: `${PREFIX[entry.family]}-${String(familyIndex + 1).padStart(2, "0")}`,
    entryId: entry.id,
    family: entry.family,
    title: entry.title,
    errorType: entry.errorType,
    rarity,
  };
});

export function plateForEntry(entryId: string): string | undefined {
  const entry = CATALOG.find((item) => item.entryId === entryId);
  return entry ? `/plates/${entry.code.toLowerCase()}.jpg` : undefined;
}

export function collectCatalog(records: BugRecord[]): CatalogSlot[] {
  return CATALOG.map((entry) => ({
    entry,
    records: records.filter(
      (record) => record.diagnosis.entryId === entry.entryId,
    ),
  }));
}
