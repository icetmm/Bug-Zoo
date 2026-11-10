export type Family =
  | "env"
  | "null"
  | "syntax"
  | "async"
  | "network"
  | "memory";

export type Language = "python" | "javascript" | "node" | "env" | "unknown";

export type BugStatus = "escaped" | "retired";

export interface ParsedError {
  raw: string;
  cleaned: string;
  language: Language;
  errorType: string;
  frames: string[];
  evidence: { line: number; text: string }[];
}

export interface Cause {
  title: string;
  evidence: string;
  fix: string[];
  confidence: number;
}

export interface Diagnosis {
  entryId: string;
  family: Family;
  errorType: string;
  summary: string;
  causes: Cause[];
  firstChecks: string[];
  uncertainty: boolean;
  evidence?: string[];
}

export interface Creature {
  family: Family;
  name: string;
  species: string;
  traits: string[];
  quote: string;
  epitaph: string;
  seed: number;
}

export interface BugRecord {
  id: string;
  rawError: string;
  language: Language;
  diagnosis: Diagnosis;
  creature: Creature;
  status: BugStatus;
  createdAt: string;
  count?: number;
  lastSeenAt?: string;
  retiredAt?: string;
  keptAt?: string;
  lesson?: string;
}

export interface KBEntry {
  id: string;
  family: Family;
  errorType: string;
  title: string;
  languages: Language[];
  patterns: string[];
  keywords: string[];
  frames?: string[];
  summary: string;
  causes: {
    title: string;
    evidence: string;
    fix: string[];
    confidence?: number;
  }[];
  checks: string[];
}

export interface Retrieved {
  entry: KBEntry;
  score: number;
  hits: string[];
}
