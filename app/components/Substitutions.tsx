"use client";

import React, { useState } from "react";

interface SubstitutionsPanelProps {
  teamName: string;
  maxSubs?: number;
}

function SubstitutionsPanel({
  teamName,
  maxSubs = 20,
}: SubstitutionsPanelProps) {
  const [isOpen, setIsOpen] = useState(true);
  const [subs, setSubs] = useState<string[]>([]);

  const handleAddSub = () => {
    if (subs.length < maxSubs) {
      const playerName = `Player ${subs.length + 1}`; // placeholder — real impl would open a modal
      setSubs([...subs, playerName]);
    }
  };

  return (
    <div
      style={{
        backgroundColor: "var(--bg-card)",
        border: "1px solid var(--border-subtle)",
        borderRadius: "12px",
        marginBottom: "12px",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: "100%",
          background: "none",
          border: "none",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "14px 16px",
          borderBottom: isOpen ? "1px solid var(--border-subtle)" : "none",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          {/* Substitution arrows icon */}
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--accent-gold)"
            strokeWidth="2"
          >
            <polyline points="17 1 21 5 17 9" />
            <path d="M3 11V9a4 4 0 0 1 4-4h14" />
            <polyline points="7 23 3 19 7 15" />
            <path d="M21 13v2a4 4 0 0 1-4 4H3" />
          </svg>
          <span
            style={{
              color: "var(--accent-gold)",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.06em",
            }}
          >
            Substitutions – {teamName}
          </span>
        </div>
        {/* Chevron */}
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--text-muted)"
          strokeWidth="2"
          style={{
            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.2s ease",
          }}
        >
          <polyline points="18 15 12 9 6 15" />
        </svg>
      </button>

      {/* Body */}
      {isOpen && (
        <div style={{ padding: "14px 16px" }}>
          {subs.length === 0 ? (
            <p
              style={{
                color: "var(--text-muted)",
                fontSize: "13px",
                marginBottom: "14px",
              }}
            >
              No substitutions recorded yet.
            </p>
          ) : (
            <div style={{ marginBottom: "12px" }}>
              {subs.map((sub, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "8px 0",
                    borderBottom: "1px solid var(--border-subtle)",
                    color: "var(--text-primary)",
                    fontSize: "13px",
                  }}
                >
                  <span>{sub}</span>
                  <button
                    onClick={() => setSubs(subs.filter((_, idx) => idx !== i))}
                    style={{
                      background: "none",
                      border: "none",
                      color: "var(--text-muted)",
                      cursor: "pointer",
                      fontSize: "16px",
                    }}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Add substitution button */}
          <button
            onClick={handleAddSub}
            disabled={subs.length >= maxSubs}
            style={{
              width: "100%",
              backgroundColor: "transparent",
              border: "1px dashed var(--border-card)",
              borderRadius: "8px",
              color: "var(--text-muted)",
              fontSize: "13px",
              padding: "12px",
              cursor: subs.length >= maxSubs ? "not-allowed" : "pointer",
              opacity: subs.length >= maxSubs ? 0.5 : 1,
            }}
          >
            + Add Substitution ({subs.length}/{maxSubs})
          </button>
        </div>
      )}
    </div>
  );
}

interface SubstitutionsProps {
  homeName: string;
  awayName: string;
}

export default function Substitutions({
  homeName,
  awayName,
}: SubstitutionsProps) {
  return (
    <>
      <SubstitutionsPanel teamName={homeName} />
      <SubstitutionsPanel teamName={awayName} />
    </>
  );
}
