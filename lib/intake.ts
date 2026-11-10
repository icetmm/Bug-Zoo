import { parseError } from "./parse";
import { retrieve } from "./retrieve";
import { KNOWLEDGE } from "./knowledge";
import { buildLocalDiagnosis } from "./diagnose";
import { makeCreature } from "./creatures";
import type { Creature, Diagnosis, Language } from "./types";

export interface IntakeResult {
  language: Language;
  errorType: string;
  diagnosis: Diagnosis;
  creature: Creature;
}

export const MAX_ERROR_LENGTH = 20000;

/**
 * 纯浏览器端可运行的收容管线：解析 → 检索 → 本地诊断 → 建档。
 * 静态导出后不再经过服务端接口，逻辑与原先的 /api/diagnose 本地兜底一致。
 */
export function runIntake(rawError: string): IntakeResult {
  const parsed = parseError(rawError);
  const candidates = retrieve(parsed, KNOWLEDGE);
  const diagnosis = buildLocalDiagnosis(parsed, candidates);
  const creature = makeCreature(
    diagnosis.family,
    parsed.errorType,
    diagnosis.entryId,
  );

  return {
    language: parsed.language,
    errorType: parsed.errorType,
    diagnosis,
    creature,
  };
}
