"use client";

const STEPS = ["解析", "检索", "分科", "建档"];

export function ScanOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-paper/25" />

      <div className="scan-band absolute inset-x-0 top-0">
        <div className="h-28 bg-gradient-to-b from-amber/0 via-amber/20 to-amber/0" />
        <div className="h-px w-full bg-amber/70 shadow-[0_0_14px_2px_rgba(217,154,69,0.35)]" />
      </div>

      <span className="absolute left-2 top-2 h-4 w-4 border-l border-t border-amber/60" />
      <span className="absolute right-2 top-2 h-4 w-4 border-r border-t border-amber/60" />
      <span className="absolute bottom-2 left-2 h-4 w-4 border-b border-l border-amber/60" />
      <span className="absolute bottom-2 right-2 h-4 w-4 border-b border-r border-amber/60" />

      <span className="absolute bottom-3 left-4 flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-amber">
        <span className="scan-dot h-1.5 w-1.5 rounded-full bg-amber" />
        SCANNING
      </span>
    </div>
  );
}

export function ScanStatus() {
  return (
    <span className="flex items-center gap-2 font-mono text-[11px] text-amber">
      <span className="scan-dot h-1.5 w-1.5 rounded-full bg-amber" />
      辨认科属中…
    </span>
  );
}

export function ScanSteps() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {STEPS.map((step, index) => (
        <span
          key={step}
          className="flex items-center gap-2 font-mono text-[11px] text-ink/55"
        >
          <span
            className="scan-dot inline-block h-1.5 w-1.5 rounded-full bg-amber"
            style={{ animationDelay: `${index * 180}ms` }}
          />
          {step}
        </span>
      ))}
      <span className="ml-auto font-serif text-[11px] text-ink/40">
        不会自动修改你的代码
      </span>
    </div>
  );
}
