"use client";

import React from "react";

interface ScoreDisplayProps {
  homeScore: number;
  awayScore: number;
  homeName: string;
  awayName: string;
}

export default function ScoreDisplay({
  homeScore,
  awayScore,
  homeName,
  awayName,
}: ScoreDisplayProps) {
  return (
    <div
      style={{
        backgroundColor: "var(--bg-card)",
        border: "1px solid var(--border-subtle)",
        borderRadius: "12px",
        padding: "24px 16px 16px",
        margin: "0 0 12px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "0",
      }}
    >
      {/* Home team */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "6px",
        }}
      >
        <span
          style={{
            fontSize: "56px",
            fontWeight: 900,
            color: "var(--accent-gold)",
            lineHeight: 1,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {homeScore}
        </span>
        <span
          style={{
            fontSize: "11px",
            letterSpacing: "0.12em",
            color: "var(--text-muted)",
            fontWeight: 600,
          }}
        >
          {homeName.toUpperCase()}
        </span>
      </div>

      {/* VS divider */}
      <div
        style={{
          padding: "0 16px",
          color: "var(--text-muted)",
          fontSize: "13px",
          fontWeight: 600,
          letterSpacing: "0.05em",
          marginBottom: "18px",
        }}
      >
        VS
      </div>

      {/* Away team */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "6px",
        }}
      >
        <span
          style={{
            fontSize: "56px",
            fontWeight: 900,
            color: "var(--text-score-dim)",
            lineHeight: 1,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {awayScore}
        </span>
        <span
          style={{
            fontSize: "11px",
            letterSpacing: "0.12em",
            color: "var(--text-muted)",
            fontWeight: 600,
          }}
        >
          {awayName.toUpperCase()}
        </span>
      </div>
    </div>
  );
}
