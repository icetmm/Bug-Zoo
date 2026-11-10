import Link from "next/link";
import { CATALOG } from "@/lib/catalog";
import { FAMILY_META, FAMILY_ORDER } from "@/lib/creatures";

export default function PlatesPage() {
  return (
    <div className="pt-8 sm:pt-10">
      <div className="hairline flex flex-wrap items-end justify-between gap-4 border-b pb-4">
        <div>
          <span className="label">Plate archive · 标本图版</span>
          <h1 className="mt-3 font-serif text-[26px] leading-tight text-ink sm:text-[32px]">
            三十张标本插画
          </h1>
          <p className="mt-2 text-[13px] text-ink/50">
            6 科 · 30 位 · 统一纸底与绘本风格
          </p>
        </div>
        <div className="flex items-center gap-4 font-mono text-[11px] text-ink/45">
          <Link href="/zoo" className="text-ink/70 hover:text-ink">
            图鉴 →
          </Link>
          <Link href="/" className="text-ink/70 hover:text-ink">
            收容所 →
          </Link>
        </div>
      </div>

      <div className="mt-10 space-y-12">
        {FAMILY_ORDER.map((family) => {
          const meta = FAMILY_META[family];
          const entries = CATALOG.filter((entry) => entry.family === family);

          return (
            <section key={family}>
              <div className="hairline flex items-baseline justify-between border-b pb-3">
                <div className="flex items-center gap-3">
                  <span
                    className="inline-block h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: meta.color }}
                  />
                  <h2 className="font-serif text-xl text-ink">{meta.label}</h2>
                  <span className="hidden font-mono text-[10px] tracking-[0.2em] text-ink/40 sm:inline">
                    {meta.latin}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-ink/40">
                  {entries.length} 位
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
                {entries.map((entry) => (
                  <div
                    key={entry.entryId}
                    className="paper-card overflow-hidden pb-3"
                  >
                    <div className="relative aspect-square w-full overflow-hidden">
                      <img
                        src={`/plates/thumbs/${entry.code.toLowerCase()}.jpg`}
                        alt={entry.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="px-2 pt-2">
                      <span className="font-mono text-[9px] text-ink/35">
                        {entry.code}
                      </span>
                      <p className="mt-0.5 truncate font-serif text-[13px] text-ink">
                        {entry.title}
                      </p>
                      <p className="mt-0.5 truncate font-mono text-[9px] text-ink/40">
                        {entry.errorType}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
