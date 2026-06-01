"use client";

import React, { useState } from "react";

const AGE_GROUPS = ["U/12 A", "U/12 B", "U/12 C", "U/13 A", "U/13 B", "U/13 C"];

interface MatchInformationProps {
  fieldNumber: number;
  opponentName: string;
  ageGroup: string;
  onOpponentChange: (name: string) => void;
  onAgeGroupChange: (group: string) => void;
}

export default function MatchInformation({
  fieldNumber,
  opponentName,
  ageGroup,
  onOpponentChange,
  onAgeGroupChange,
}: MatchInformationProps) {
  return (
    <div
      style={{
        backgroundColor: "var(--bg-card)",
        border: "1px solid var(--border-subtle)",
        borderRadius: "12px",
        padding: "16px",
        marginBottom: "12px",
      }}
    >
      {/* Section header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          marginBottom: "16px",
        }}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--accent-gold)"
          strokeWidth="2"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
        <span
          style={{
            color: "var(--accent-gold)",
            fontSize: "11px",
            fontWeight: 700,
            letterSpacing: "0.1em",
          }}
        >
          MATCH INFORMATION – FIELD {fieldNumber}
        </span>
      </div>

      {/* Opponent name */}
      <label
        style={{
          display: "block",
          color: "var(--text-muted)",
          fontSize: "11px",
          fontWeight: 600,
          letterSpacing: "0.08em",
          marginBottom: "8px",
        }}
      >
        OPPOSING TEAM NAME *
      </label>
      <input
        type="text"
        placeholder="e.g. Parktown Boys"
        value={opponentName}
        onChange={(e) => onOpponentChange(e.target.value)}
        style={{
          width: "100%",
          backgroundColor: "var(--bg-input)",
          border: "1px solid var(--border-card)",
          borderRadius: "8px",
          color: "var(--text-primary)",
          fontSize: "14px",
          padding: "12px 14px",
          outline: "none",
          marginBottom: "20px",
          caretColor: "var(--accent-gold)",
        }}
      />

      {/* Age group */}
      <label
        style={{
          display: "block",
          color: "var(--text-muted)",
          fontSize: "11px",
          fontWeight: 600,
          letterSpacing: "0.08em",
          marginBottom: "10px",
        }}
      >
        AGE GROUP
      </label>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "8px",
        }}
      >
        {AGE_GROUPS.map((group) => {
          const isActive = group === ageGroup;
          return (
            <button
              key={group}
              onClick={() => onAgeGroupChange(group)}
              style={{
                backgroundColor: isActive ? "transparent" : "transparent",
                border: isActive
                  ? "1px solid var(--accent-gold)"
                  : "1px solid var(--border-card)",
                borderRadius: "6px",
                color: isActive ? "var(--accent-gold)" : "var(--text-muted)",
                fontSize: "12px",
                fontWeight: 600,
                padding: "7px 14px",
                cursor: "pointer",
                transition: "all 0.15s ease",
                letterSpacing: "0.04em",
              }}
            >
              {group}
            </button>
          );
        })}
      </div>
    </div>
  );
}
