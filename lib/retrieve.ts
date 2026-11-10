import type { KBEntry, ParsedError, Retrieved } from "./types";

export function scoreEntry(
  entry: KBEntry,
  parsed: ParsedError,
): { score: number; hits: string[] } {
  const haystack = parsed.cleaned.toLowerCase();
  let score = 0;
  const hits: string[] = [];

  for (const pattern of entry.patterns) {
    const needle = pattern.toLowerCase();
    if (haystack.includes(needle)) {
      score += 40;
      hits.push(pattern);
    }
  }

  let keywordHits = 0;
  for (const keyword of entry.keywords) {
    if (haystack.includes(keyword.toLowerCase())) {
      score += 8;
      keywordHits += 1;
      if (keywordHits >= 5) break;
    }
  }

  if (entry.languages.includes(parsed.language)) score += 10;

  for (const frame of entry.frames ?? []) {
    if (haystack.includes(frame.toLowerCase())) score += 5;
  }

  if (entry.errorType.toLowerCase() === parsed.errorType.toLowerCase()) {
    score += 20;
  }

  return { score, hits };
}

export function retrieve(
  parsed: ParsedError,
  knowledge: KBEntry[],
  limit = 3,
): Retrieved[] {
  const ranked = knowledge.map((entry) => {
    const { score, hits } = scoreEntry(entry, parsed);
    return { entry, score, hits };
  });

  ranked.sort((a, b) => b.score - a.score || a.entry.id.localeCompare(b.entry.id));
  return ranked.slice(0, limit);
}
