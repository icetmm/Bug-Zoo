import { z } from "zod";

export const familySchema = z.enum([
  "env",
  "null",
  "syntax",
  "async",
  "network",
  "memory",
]);

export const diagnosisSchema = z.object({
  entryId: z.string().min(1),
  summary: z.string().min(1).max(180),
  causes: z
    .array(
      z.object({
        title: z.string().min(1).max(60),
        evidence: z.string().min(1).max(240),
        fix: z.array(z.string().min(1).max(180)).min(1).max(3),
        confidence: z.number().min(0).max(1),
      }),
    )
    .min(1)
    .max(3),
  firstChecks: z.array(z.string().min(1).max(180)).min(1).max(3),
  uncertainty: z.boolean(),
});

export const personaSchema = z.object({
  name: z.string().min(2).max(10),
  species: z.string().min(2).max(32),
  traits: z.array(z.string().min(1).max(18)).min(2).max(4),
  quote: z.string().min(4).max(40),
  epitaph: z.string().min(4).max(32),
});

export type LlmDiagnosis = z.infer<typeof diagnosisSchema>;
export type LlmPersona = z.infer<typeof personaSchema>;
