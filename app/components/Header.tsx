"use client";

import React from "react";

interface Field {
  id: number;
  score: string; // e.g. "5-5"
}

interface HeaderProps {
  fields: Field[];
  activeField: number;
  onFieldChange: (fieldId: number) => void;
}

export default function Header({
  fields,
  activeField,
  onFieldChange,
}: HeaderProps) {
  return (
    <header
      style={{
        backgroundColor: "var(--bg-card)",
        borderBottom: "1px solid var(--border-subtle)",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      {/* Branding row */}
      <div
        style={{
          padding: "12px 16px 8px",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
        }}
      >
        <div>
          <h1
            style={{
              color: "var(--accent-gold)",
              fontSize: "20px",
              fontWeight: 800,
              letterSpacing: "0.08em",
              lineHeight: 1,
              marginBottom: "6px",
            }}
          >
            GLRU
          </h1>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginBottom: "2px",
            }}
          >
            <span
              style={{
                backgroundColor: "var(--bg-section-header)",
                border: "1px solid var(--border-card)",
                color: "var(--text-primary)",
                fontSize: "10px",
                fontWeight: 700,
                letterSpacing: "0.12em",
                padding: "3px 10px",
                borderRadius: "4px",
                display: "inline-flex",
                alignItems: "center",
                gap: "5px",
              }}
            >
              {/* Small scoreboard icon */}
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <rect
                  x="0.5"
                  y="0.5"
                  width="9"
                  height="9"
                  rx="1.5"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <rect x="2" y="4" width="2" height="4" fill="currentColor" />
                <rect x="6" y="2" width="2" height="6" fill="currentColor" />
              </svg>
              SCOREBOARD
            </span>
          </div>
          <p
            style={{
              color: "var(--text-muted)",
              fontSize: "11px",
              letterSpacing: "0.04em",
            }}
          >
            Rugby Score Capture
          </p>
        </div>

        {/* Clock icon */}
        <button
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "var(--text-muted)",
            padding: "4px",
            marginTop: "2px",
          }}
          title="History"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
        </button>
      </div>

      {/* Field tabs */}
      <div
        style={{
          display: "flex",
          borderTop: "1px solid var(--border-subtle)",
        }}
      >
        {fields.map((field) => {
          const isActive = field.id === activeField;
          return (
            <button
              key={field.id}
              onClick={() => onFieldChange(field.id)}
              style={{
                flex: 1,
                background: "none",
                border: "none",
                borderBottom: isActive
                  ? "2px solid var(--accent-gold)"
                  : "2px solid transparent",
                cursor: "pointer",
                padding: "10px 16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                transition: "all 0.15s ease",
              }}
            >
              {/* Status dot */}
              <span
                style={{
                  width: "7px",
                  height: "7px",
                  borderRadius: "50%",
                  backgroundColor: isActive
                    ? "var(--accent-gold)"
                    : "var(--text-muted)",
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  color: isActive ? "var(--accent-gold)" : "var(--text-muted)",
                }}
              >
                FIELD {field.id}
              </span>
              {/* Score badge */}
              <span
                style={{
                  backgroundColor: isActive
                    ? "var(--bg-section-header)"
                    : "transparent",
                  border: isActive
                    ? "1px solid var(--border-card)"
                    : "1px solid transparent",
                  color: isActive ? "var(--accent-gold)" : "var(--text-muted)",
                  fontSize: "10px",
                  fontWeight: 700,
                  padding: "1px 6px",
                  borderRadius: "3px",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {field.score}
              </span>
            </button>
          );
        })}
      </div>
    </header>
  );
}
