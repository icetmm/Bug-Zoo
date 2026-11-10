import { diagnosisSchema, personaSchema } from "./schema";
import { KNOWLEDGE } from "./knowledge";
import type { Creature, Diagnosis, Family, Retrieved } from "./types";

const BASE_URL =
  process.env.LLM_BASE_URL ?? "https://api.deepseek.com/v1";
const API_KEY = process.env.LLM_API_KEY;
const MODEL = process.env.LLM_MODEL ?? "deepseek-chat";

export const llmEnabled = Boolean(API_KEY);

const DIAGNOSE_SYSTEM = `你是报错诊断助手。只能从给定的候选条目中选择一个 entryId，不允许发明新的条目。
输出 JSON，字段：
- entryId: 候选中的 id
- summary: 一句话说明真正原因，不要复述报错
- causes: 1-3 条，按可能性从高到低排序。每条含 title（不超过 30 字）、evidence（必须引用报错里的具体文本或行号）、fix（1-3 条可执行的验证/修复动作）、confidence（0-1）
- firstChecks: 1-3 条最先运行的命令
- uncertainty: 候选证据不足时为 true。此时不要编造原因，只给验证步骤。
不要输出 Markdown，不要输出解释性前后缀。`;

const PERSONA_SYSTEM = `你是自然史博物馆的标本命名员。根据报错科属和错误类型，为这只 Bug 写一份标本档案。
输出 JSON，字段：
- name: 2-6 个字的中文名，有生物感但不卖萌
- species: 拉丁学名风格，2-3 个单词，全大写
- traits: 2-3 条特征，每条不超过 10 个字
- quote: 一句第一人称台词，不超过 24 个字
- epitaph: 一句送别语或教训，不超过 20 个字
语气克制、像博物馆标签，不煽情。不要输出 Markdown。`;

async function chatJSON(
  system: string,
  user: string,
  temperature: number,
): Promise<unknown | null> {
  if (!API_KEY) return null;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(`${BASE_URL.replace(/\/$/, "")}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: MODEL,
        temperature,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: system },
          { role: "user", content: user },
        ],
      }),
      signal: controller.signal,
      cache: "no-store",
    });

    if (!response.ok) return null;
    const data = await response.json();
    const content = data?.choices?.[0]?.message?.content;
    if (typeof content !== "string") return null;
    return JSON.parse(content);
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function diagnoseWithLLM(
  cleaned: string,
  candidates: Retrieved[],
  evidence: string[],
): Promise<Diagnosis | null> {
  if (!API_KEY || candidates.length === 0) return null;

  const payload = {
    error: cleaned.slice(0, 3000),
    evidence,
    candidates: candidates.map((candidate) => ({
      entryId: candidate.entry.id,
      family: candidate.entry.family,
      title: candidate.entry.title,
      summary: candidate.entry.summary,
      causes: candidate.entry.causes.map((cause) => ({
        title: cause.title,
        evidence: cause.evidence,
        fix: cause.fix,
      })),
      checks: candidate.entry.checks,
    })),
  };

  const raw = await chatJSON(
    DIAGNOSE_SYSTEM,
    JSON.stringify(payload),
    0.1,
  );
  const parsed = diagnosisSchema.safeParse(raw);
  if (!parsed.success) return null;

  const matched = candidates.find(
    (candidate) => candidate.entry.id === parsed.data.entryId,
  );
  if (!matched) return null;

  return {
    entryId: matched.entry.id,
    family: matched.entry.family,
    errorType: matched.entry.errorType,
    summary: parsed.data.summary,
    causes: parsed.data.causes,
    firstChecks: parsed.data.firstChecks,
    uncertainty: parsed.data.uncertainty,
    evidence,
  };
}

export async function personaWithLLM(
  base: Creature,
  errorType: string,
): Promise<Creature | null> {
  if (!API_KEY) return null;

  const raw = await chatJSON(
    PERSONA_SYSTEM,
    JSON.stringify({
      family: base.family,
      errorType,
      hintName: base.name,
    }),
    0.8,
  );
  const parsed = personaSchema.safeParse(raw);
  if (!parsed.success) return null;

  return {
    ...base,
    name: parsed.data.name,
    species: parsed.data.species,
    traits: parsed.data.traits.slice(0, 3),
    quote: parsed.data.quote,
    epitaph: parsed.data.epitaph,
  };
}

export function familyFromEntry(entryId: string): Family | null {
  return KNOWLEDGE.find((entry) => entry.id === entryId)?.family ?? null;
}
