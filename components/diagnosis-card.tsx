import type { BugRecord } from "@/lib/types";
import { FAMILY_META } from "@/lib/creatures";

interface DiagnosisCardProps {
  record: BugRecord;
  bare?: boolean;
}

export function DiagnosisCard({ record, bare = false }: DiagnosisCardProps) {
  const meta = FAMILY_META[record.diagnosis.family];
  const createdAt = new Date(record.createdAt);

  return (
    <section className={bare ? "relative" : "paper-card"}>
      {!bare && (
        <div
          className="h-1.5 w-full"
          style={{ backgroundColor: meta.color }}
        />
      )}

      {!bare && (
        <header className="hairline flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3 sm:px-6">
          <span className="label">Case file</span>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-ink/50">
            <span>{record.id}</span>
            <span>
              {createdAt.toLocaleString("zh-CN", { hour12: false })}
            </span>
            <span className="rounded-sm border border-ink/15 px-1.5 py-0.5">
              {record.language}
            </span>
          </div>
        </header>
      )}

      <div className={bare ? "" : "px-4 py-5 sm:px-6 sm:py-6"}>
        {!bare && (
          <div className="flex items-center gap-2">
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ backgroundColor: meta.color }}
            />
            <span className="label" style={{ color: meta.color }}>
              {meta.label} · {meta.latin}
            </span>
          </div>
        )}

        <h1
          className={`font-serif text-[21px] leading-[1.45] text-ink sm:text-[26px] sm:leading-[1.4] ${
            bare ? "" : "mt-3"
          }`}
        >
          {record.diagnosis.summary}
        </h1>

        {record.diagnosis.uncertainty && (
          <div className="mt-4 border-l-2 border-amber bg-amber/10 px-3 py-2">
            <p className="font-mono text-[11px] leading-5 text-ink/70">
              证据不足：先按下面的验证步骤确认，不要直接改代码。
            </p>
          </div>
        )}

        {record.diagnosis.evidence && record.diagnosis.evidence.length > 0 && (
          <div className="mt-6">
            <h2 className="label">Evidence · 证据行</h2>
            <div className="mt-2 border border-ink/10 bg-paper-2/40">
              {record.diagnosis.evidence.map((line, index) => (
                <div
                  key={`${line}-${index}`}
                  className="flex gap-3 border-b border-ink/8 px-3 py-2 font-mono text-[11px] leading-5 last:border-b-0"
                >
                  <span className="shrink-0 text-amber">
                    {line.split(" · ")[0]}
                  </span>
                  <span className="break-all text-ink/65">
                    {line.split(" · ").slice(1).join(" · ")}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-7">
          <div className="flex items-baseline justify-between">
            <h2 className="label">Causes · 病因排序</h2>
            <span className="font-mono text-[11px] text-ink/40">
              {record.diagnosis.causes.length} candidates
            </span>
          </div>

          <ul className="mt-3 space-y-5">
            {record.diagnosis.causes.map((cause, index) => (
              <li key={`${cause.title}-${index}`}>
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 font-mono text-[11px] text-ink/35">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-[15px] font-medium text-ink">
                        {cause.title}
                      </h3>
                      <span className="font-mono text-[10px] text-ink/40">
                        {Math.round(cause.confidence * 100)}%
                      </span>
                    </div>
                    <div className="mt-2 h-0.5 w-full bg-ink/10">
                      <div
                        className="h-0.5 bg-amber"
                        style={{ width: `${Math.round(cause.confidence * 100)}%` }}
                      />
                    </div>
                    <p className="mt-3 break-all border-l border-ink/15 pl-3 font-mono text-[11px] leading-5 text-ink/55">
                      {cause.evidence}
                    </p>
                    <ol className="mt-3 space-y-1.5">
                      {cause.fix.map((step, stepIndex) => (
                        <li
                          key={`${step}-${stepIndex}`}
                          className="flex gap-2 text-[13px] leading-6 text-ink/75"
                        >
                          <span className="font-mono text-[11px] text-ink/35">
                            {stepIndex + 1}.
                          </span>
                          <span className="break-words">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-7 border border-dashed border-ink/20 px-4 py-3">
          <h2 className="label">First checks · 先跑这三条</h2>
          <ol className="mt-2 space-y-1.5">
            {record.diagnosis.firstChecks.map((check, index) => (
              <li
                key={`${check}-${index}`}
                className="flex gap-2 font-mono text-[11px] leading-5 text-ink/70"
              >
                <span className="text-amber">{`>`}</span>
                <span className="break-all">{check}</span>
              </li>
            ))}
          </ol>
        </div>

        <details className="group mt-6">
          <summary className="label cursor-pointer list-none">
            Raw error · 原始报错 +
          </summary>
          <pre className="mt-2 max-h-56 overflow-auto border border-ink/10 bg-paper-2/30 p-3 font-mono text-[11px] leading-5 text-ink/55">
            {record.rawError}
          </pre>
        </details>
      </div>
    </section>
  );
}
