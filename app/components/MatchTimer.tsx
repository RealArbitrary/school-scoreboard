"use client";

import React, { useState, useEffect, useRef } from "react";

interface MatchTimerProps {
  fieldNumber: number;
}

export default function MatchTimer({ fieldNumber }: MatchTimerProps) {
  const [totalSeconds, setTotalSeconds] = useState(40 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [setMinutes, setSetMinutes] = useState("40");
  const [setSeconds, setSetSeconds] = useState("00");
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTotalSeconds((prev) => {
          if (prev <= 0) {
            setIsRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning]);

  const displayMinutes = Math.floor(totalSeconds / 60)
    .toString()
    .padStart(2, "0");
  const displaySeconds = (totalSeconds % 60).toString().padStart(2, "0");

  const handleApply = () => {
    const mins = parseInt(setMinutes) || 0;
    const secs = parseInt(setSeconds) || 0;
    setTotalSeconds(mins * 60 + secs);
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    const mins = parseInt(setMinutes) || 40;
    setTotalSeconds(mins * 60);
  };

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
          <polyline points="12 6 12 12 16 14" />
        </svg>
        <span
          style={{
            color: "var(--accent-gold)",
            fontSize: "11px",
            fontWeight: 700,
            letterSpacing: "0.1em",
          }}
        >
          MATCH TIMER – FIELD {fieldNumber}
        </span>
      </div>

      {/* Timer display */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "20px",
        }}
      >
        <span
          style={{
            fontSize: "52px",
            fontWeight: 800,
            color: "var(--text-primary)",
            letterSpacing: "0.05em",
            fontVariantNumeric: "tabular-nums",
            fontFamily: "'Courier New', monospace",
          }}
        >
          {displayMinutes}:{displaySeconds}
        </span>
      </div>

      {/* Set time row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          marginBottom: "12px",
        }}
      >
        <span
          style={{
            color: "var(--text-muted)",
            fontSize: "11px",
            fontWeight: 600,
            letterSpacing: "0.08em",
            whiteSpace: "nowrap",
          }}
        >
          SET TIME:
        </span>
        <input
          type="text"
          value={setMinutes}
          onChange={(e) => setSetMinutes(e.target.value)}
          maxLength={2}
          style={{
            width: "48px",
            backgroundColor: "var(--bg-input)",
            border: "1px solid var(--border-card)",
            borderRadius: "6px",
            color: "var(--text-primary)",
            fontSize: "14px",
            fontWeight: 600,
            padding: "8px",
            textAlign: "center",
            outline: "none",
          }}
        />
        <span style={{ color: "var(--text-muted)", fontWeight: 600 }}>:</span>
        <input
          type="text"
          value={setSeconds}
          onChange={(e) => setSetSeconds(e.target.value)}
          maxLength={2}
          style={{
            width: "48px",
            backgroundColor: "var(--bg-input)",
            border: "1px solid var(--border-card)",
            borderRadius: "6px",
            color: "var(--text-primary)",
            fontSize: "14px",
            fontWeight: 600,
            padding: "8px",
            textAlign: "center",
            outline: "none",
          }}
        />
        <button
          onClick={handleApply}
          style={{
            flex: 1,
            backgroundColor: "var(--bg-input)",
            border: "1px solid var(--border-card)",
            borderRadius: "6px",
            color: "var(--text-primary)",
            fontSize: "13px",
            fontWeight: 600,
            padding: "8px 12px",
            cursor: "pointer",
          }}
        >
          Apply
        </button>
      </div>

      {/* Control buttons */}
      <div style={{ display: "flex", gap: "8px" }}>
        <button
          onClick={() => setIsRunning(true)}
          disabled={isRunning}
          style={{
            flex: 1,
            backgroundColor: "var(--accent-green)",
            border: "none",
            borderRadius: "8px",
            color: "#fff",
            fontSize: "13px",
            fontWeight: 700,
            padding: "12px",
            cursor: isRunning ? "not-allowed" : "pointer",
            opacity: isRunning ? 0.6 : 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "6px",
            letterSpacing: "0.04em",
          }}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
            <polygon points="2,1 11,6 2,11" />
          </svg>
          Start
        </button>
        <button
          onClick={() => setIsRunning(false)}
          disabled={!isRunning}
          style={{
            flex: 1,
            backgroundColor: "#7a1c2a",
            border: "none",
            borderRadius: "8px",
            color: "#d06070",
            fontSize: "13px",
            fontWeight: 700,
            padding: "12px",
            cursor: !isRunning ? "not-allowed" : "pointer",
            opacity: !isRunning ? 0.6 : 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "6px",
            letterSpacing: "0.04em",
          }}
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
            <rect x="1" y="1" width="3" height="8" />
            <rect x="6" y="1" width="3" height="8" />
          </svg>
          Stop
        </button>
        <button
          onClick={handleReset}
          style={{
            flex: 1,
            backgroundColor: "var(--bg-input)",
            border: "1px solid var(--border-card)",
            borderRadius: "8px",
            color: "var(--text-muted)",
            fontSize: "13px",
            fontWeight: 700,
            padding: "12px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "6px",
            letterSpacing: "0.04em",
          }}
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
          </svg>
          Reset
        </button>
      </div>
    </div>
  );
}
