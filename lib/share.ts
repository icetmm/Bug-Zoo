import type { BugRecord } from "./types";

interface SharePayload {
  v: 1;
  ids: string[];
}

function encodeBase64Url(value: string): string {
  const base64 = btoa(value);
  return base64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decodeBase64Url(value: string): string {
  return atob(value.replace(/-/g, "+").replace(/_/g, "/"));
}

export function encodeCollection(records: BugRecord[]): string {
  const ids = Array.from(
    new Set(records.map((record) => record.diagnosis.entryId)),
  ).slice(0, 30);
  const payload: SharePayload = { v: 1, ids };
  return encodeBase64Url(JSON.stringify(payload));
}

export function decodeCollection(raw: string | null): string[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(decodeBase64Url(raw)) as SharePayload;
    if (!parsed || parsed.v !== 1 || !Array.isArray(parsed.ids)) return [];
    return parsed.ids.filter((id) => typeof id === "string").slice(0, 30);
  } catch {
    return [];
  }
}
