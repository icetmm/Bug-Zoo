import type { Language, ParsedError } from "./types";

const MAX_LENGTH = 8000;

const ANSI = /\u001b\[[0-9;]*m|\u001b\][^\u0007]*\u0007/g;

const ERROR_TYPE_PATTERNS = [
  /\b([A-Za-z_][A-Za-z0-9_.]*Error)\b/,
  /\b([A-Za-z_][A-Za-z0-9_.]*Exception)\b/,
  /\b(ERR_[A-Z0-9_]+)\b/,
  /\b(E[A-Z]{3,})\b/,
];

export function stripAnsi(text: string): string {
  return text.replace(ANSI, "");
}

export function redact(text: string): string {
  return text
    .replace(/(sk|pk|api|token|ghp|glpat)[-_]?[A-Za-z0-9]{8,}/gi, "[redacted]")
    .replace(/Bearer\s+[A-Za-z0-9._\-]{8,}/gi, "Bearer [redacted]")
    .replace(/([\w.+-]+)@([\w-]+\.[\w.-]+)/g, "[email]")
    .replace(/(?:\/Users\/|C:\\Users\\)[^\s\\/]+/g, "<user>")
    .replace(/(?:\/home\/)[^\s\\/]+/g, "<user>");
}

export function detectLanguage(text: string): Language {
  if (
    /Traceback \(most recent call last\)/.test(text) ||
    /\bFile "\S+", line \d+/.test(text) ||
    /\bPython\b/.test(text)
  ) {
    return "python";
  }
  if (
    /node:internal|node_modules|^\s*at\s+\S+/m.test(text) ||
    /\bEADDRINUSE\b|\bERR_MODULE_NOT_FOUND\b/.test(text)
  ) {
    return "node";
  }
  if (
    /command not found|不是内部或外部命令|permission denied|EACCES|EPERM|ENOENT/.test(
      text,
    )
  ) {
    return "env";
  }
  if (
    /TypeError|ReferenceError|SyntaxError|Cannot read propert|is not a function|Unexpected token/.test(
      text,
    )
  ) {
    return "javascript";
  }
  return "unknown";
}

export function extractErrorType(text: string): string {
  const lines = text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .slice(-12)
    .reverse();

  for (const line of lines) {
    for (const pattern of ERROR_TYPE_PATTERNS) {
      const match = line.match(pattern);
      if (match) {
        const value = match[1].replace(/^\./, "");
        if (value.length <= 40) return value;
      }
    }
  }
  return "UnknownError";
}

export function extractFrames(text: string): string[] {
  const frames = new Set<string>();
  const nodeModules = text.matchAll(/node_modules\/(@?[A-Za-z0-9._-]+)/g);
  for (const match of nodeModules) {
    frames.add(match[1]);
    if (frames.size >= 3) break;
  }
  if (/site-packages/.test(text)) frames.add("site-packages");
  if (/\.venv|venv|virtualenv/.test(text)) frames.add("venv");
  return Array.from(frames);
}

export function collectEvidence(
  text: string,
  errorType: string,
): { line: number; text: string }[] {
  const lines = text.split("\n");
  const picks: { line: number; text: string }[] = [];
  const signal =
    /line \d+|File "|at |^E[0-9A-Z]{3,}|Cannot read|is not defined|not found|undefined|null/i;

  for (let i = lines.length - 1; i >= 0 && picks.length < 4; i -= 1) {
    const raw = lines[i].trim();
    if (!raw || raw.length > 220) continue;
    if (raw.includes(errorType) || signal.test(raw)) {
      picks.push({ line: i + 1, text: raw });
    }
  }

  if (picks.length === 0) {
    const last = lines.filter((line) => line.trim()).slice(-1)[0];
    if (last) picks.push({ line: lines.length, text: last.trim().slice(0, 220) });
  }
  return picks.reverse();
}

export function parseError(raw: string): ParsedError {
  const cleanedRaw = redact(stripAnsi(raw)).slice(0, MAX_LENGTH).trim();
  const language = detectLanguage(cleanedRaw);
  const errorType = extractErrorType(cleanedRaw);
  const frames = extractFrames(cleanedRaw);
  const evidence = collectEvidence(cleanedRaw, errorType);

  return {
    raw: raw.slice(0, MAX_LENGTH),
    cleaned: cleanedRaw,
    language,
    errorType,
    frames,
    evidence,
  };
}
