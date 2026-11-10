import type { Diagnosis, ParsedError, Retrieved } from "./types";
import { KNOWLEDGE } from "./knowledge";

export function buildLocalDiagnosis(
  parsed: ParsedError,
  candidates: Retrieved[],
): Diagnosis {
  const top = candidates[0];
  const entry = top?.entry ?? KNOWLEDGE[0];
  const evidence = parsed.evidence
    .slice(0, 3)
    .map((item) => `L${item.line} · ${item.text}`);

  return {
    entryId: entry.id,
    family: entry.family,
    errorType: parsed.errorType || entry.errorType,
    summary: entry.summary,
    causes: entry.causes.slice(0, 3).map((cause) => ({
      title: cause.title,
      evidence: cause.evidence,
      fix: cause.fix,
      confidence: cause.confidence ?? 0.55,
    })),
    firstChecks: entry.checks,
    uncertainty: !top || top.score < 30,
    evidence,
  };
}
