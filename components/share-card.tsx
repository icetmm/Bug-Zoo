"use client";

import { forwardRef } from "react";
import type { BugRecord } from "@/lib/types";
import { FAMILY_META } from "@/lib/creatures";
import { plateForEntry } from "@/lib/catalog";
import { Creature } from "./creature";

export const ShareCard = forwardRef<HTMLDivElement, { record: BugRecord }>(
  function ShareCard({ record }, ref) {
    const meta = FAMILY_META[record.creature.family];
    const plate = plateForEntry(record.diagnosis.entryId);
    const createdAt = new Date(record.createdAt);

    return (
      <div
        ref={ref}
        style={{
          width: 900,
          height: 1200,
          backgroundColor: "#F4EFE5",
          color: "#0F1210",
          position: "relative",
          padding: 48,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          fontFamily:
            '"Songti SC", "Noto Serif SC", Georgia, "Times New Roman", serif',
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 22,
            border: "1px solid rgba(15,18,16,0.18)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontFamily:
              'ui-monospace, "SFMono-Regular", "Cascadia Code", Consolas, monospace',
            fontSize: 16,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "rgba(15,18,16,0.55)",
          }}
        >
          <span>Bug Zoo · Specimen</span>
          <span>{record.id}</span>
        </div>

        <div
          style={{
            marginTop: 14,
            height: 7,
            width: "100%",
            backgroundColor: meta.color,
          }}
        />

        <div
          style={{
            marginTop: 28,
            width: "100%",
            height: 470,
            overflow: "hidden",
            backgroundColor: "#F4EFE5",
          }}
        >
          {plate ? (
            <img
              src={plate}
              alt={record.creature.name}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                filter: record.status === "retired" ? "grayscale(1) opacity(0.6)" : undefined,
              }}
            />
          ) : (
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "100%",
              }}
            >
              <Creature
                creature={record.creature}
                size={380}
                muted={record.status === "retired"}
              />
            </div>
          )}
        </div>

        <div style={{ textAlign: "center", marginTop: 6, padding: "0 28px" }}>
          <div
            style={{
              fontSize: record.creature.name.length > 10 ? 48 : 58,
              lineHeight: 1.2,
              letterSpacing: "0.04em",
              wordBreak: "break-word",
            }}
          >
            {record.creature.name}
          </div>
          <div
            style={{
              marginTop: 8,
              fontFamily:
                'ui-monospace, "SFMono-Regular", "Cascadia Code", Consolas, monospace',
              fontSize: 16,
              letterSpacing: "0.16em",
              lineHeight: 1.5,
              wordBreak: "break-all",
              color: "rgba(15,18,16,0.55)",
            }}
          >
            {record.creature.species}
          </div>
          <div
            style={{
              marginTop: 10,
              fontFamily:
                'ui-monospace, "SFMono-Regular", "Cascadia Code", Consolas, monospace',
              fontSize: 15,
              letterSpacing: "0.12em",
              color: meta.color,
            }}
          >
            {meta.label} · {meta.latin}
          </div>
        </div>

        <div
          style={{
            marginTop: 22,
            display: "flex",
            justifyContent: "center",
            gap: 12,
            flexWrap: "wrap",
            padding: "0 20px",
          }}
        >
          {record.creature.traits.map((trait) => (
            <span
              key={trait}
              style={{
                display: "inline-block",
                flex: "0 0 auto",
                border: "1px solid rgba(15,18,16,0.2)",
                padding: "5px 12px",
                fontSize: 14,
                lineHeight: 1.5,
                whiteSpace: "nowrap",
                fontFamily:
                  '"PingFang SC", "Segoe UI", system-ui, sans-serif',
                color: "rgba(15,18,16,0.7)",
              }}
            >
              {trait}
            </span>
          ))}
        </div>

        <div
          style={{
            marginTop: 24,
            padding: "0 32px",
            textAlign: "center",
            fontSize: 26,
            lineHeight: 1.5,
            fontStyle: "italic",
            wordBreak: "break-word",
          }}
        >
          「{record.creature.quote}」
        </div>
        <div
          style={{
            marginTop: 10,
            padding: "0 36px",
            textAlign: "center",
            fontSize: 18,
            lineHeight: 1.6,
            wordBreak: "break-word",
            color: "rgba(15,18,16,0.55)",
            fontFamily: '"PingFang SC", "Segoe UI", system-ui, sans-serif',
          }}
        >
          {record.status === "retired" ? record.lesson ?? record.creature.epitaph : record.creature.epitaph}
        </div>

        <div
          style={{
            marginTop: "auto",
            borderTop: "1px solid rgba(15,18,16,0.15)",
            paddingTop: 18,
          }}
        >
          <div
            style={{
              fontFamily:
                'ui-monospace, "SFMono-Regular", "Cascadia Code", Consolas, monospace',
              fontSize: 13,
              lineHeight: 1.6,
              color: "rgba(15,18,16,0.45)",
              maxHeight: 72,
              overflow: "hidden",
              whiteSpace: "pre-wrap",
              wordBreak: "break-all",
            }}
          >
            {record.rawError.split("\n").slice(-3).join("\n")}
          </div>
          <div
            style={{
              marginTop: 12,
              display: "flex",
              justifyContent: "space-between",
              fontFamily:
                'ui-monospace, "SFMono-Regular", "Cascadia Code", Consolas, monospace',
              fontSize: 13,
              letterSpacing: "0.14em",
              color: "rgba(15,18,16,0.4)",
            }}
          >
            <span>{createdAt.toLocaleDateString("zh-CN")}</span>
            <span>诊断仅供验证，不自动改代码</span>
          </div>
        </div>
      </div>
    );
  },
);
