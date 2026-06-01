"use client";

import React, { useState } from "react";
import Header from "./components/Header";
import ScoreDisplay from "./components/ScoreDisplay";
import MatchTimer from "./components/MatchTimer";
import MatchInformation from "./components/Matchinformation";
import ScoreEntry from "./components/ScoreEntry";
import Substitutions from "./components/Substitutions";
import SubmitButton from "./components/SubmitButton";

// ─── Types ─────────────────────────────────────────────────────────────────
interface FieldState {
  opponentName: string;
  ageGroup: string;
  // counts: [tries, conversions, penalties, dropKicks]
  homeCounts: number[];
  awayCounts: number[];
}

const SCORE_MULTIPLIERS = [5, 2, 3, 3];

function calcTotal(counts: number[]) {
  return counts.reduce((sum, c, i) => sum + c * SCORE_MULTIPLIERS[i], 0);
}

function scoreString(homeCounts: number[], awayCounts: number[]) {
  return `${calcTotal(homeCounts)}-${calcTotal(awayCounts)}`;
}

const defaultFieldState = (): FieldState => ({
  opponentName: "",
  ageGroup: "U/12 A",
  homeCounts: [0, 0, 0, 0],
  awayCounts: [0, 0, 0, 0],
});

// ─── Page ──────────────────────────────────────────────────────────────────
export default function Page() {
  const [activeField, setActiveField] = useState(1);
  const [fields, setFields] = useState<FieldState[]>([
    defaultFieldState(),
    defaultFieldState(),
  ]);

  const current = fields[activeField - 1];

  function updateField(patch: Partial<FieldState>) {
    setFields((prev) => {
      const next = [...prev];
      next[activeField - 1] = { ...next[activeField - 1], ...patch };
      return next;
    });
  }

  function handleHomeIncrement(index: number) {
    const next = [...current.homeCounts];
    next[index]++;
    updateField({ homeCounts: next });
  }

  function handleHomeDecrement(index: number) {
    if (current.homeCounts[index] <= 0) return;
    const next = [...current.homeCounts];
    next[index]--;
    updateField({ homeCounts: next });
  }

  function handleAwayIncrement(index: number) {
    const next = [...current.awayCounts];
    next[index]++;
    updateField({ awayCounts: next });
  }

  function handleAwayDecrement(index: number) {
    if (current.awayCounts[index] <= 0) return;
    const next = [...current.awayCounts];
    next[index]--;
    updateField({ awayCounts: next });
  }

  function handleSubmit() {
    alert(
      `Field ${activeField} results submitted!\n` +
        `GLRU ${calcTotal(current.homeCounts)} – ${calcTotal(current.awayCounts)} ${current.opponentName || "Opponent"}`,
    );
  }

  const fieldTabData = fields.map((f, i) => ({
    id: i + 1,
    score: scoreString(f.homeCounts, f.awayCounts),
  }));

  const awayDisplayName = current.opponentName || "Opponent";

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "var(--bg-base)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Constrain to mobile-ish width, centred on desktop */}
      <div
        style={{
          width: "100%",
          maxWidth: "480px",
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
        }}
      >
        <Header
          fields={fieldTabData}
          activeField={activeField}
          onFieldChange={setActiveField}
        />

        {/* Scrollable body */}
        <main style={{ flex: 1, padding: "12px 12px 0" }}>
          <ScoreDisplay
            homeScore={calcTotal(current.homeCounts)}
            awayScore={calcTotal(current.awayCounts)}
            homeName="GLRU"
            awayName={awayDisplayName}
          />

          <MatchTimer fieldNumber={activeField} />

          <MatchInformation
            fieldNumber={activeField}
            opponentName={current.opponentName}
            ageGroup={current.ageGroup}
            onOpponentChange={(name) => updateField({ opponentName: name })}
            onAgeGroupChange={(group) => updateField({ ageGroup: group })}
          />

          {/* <ScoreEntry
            homeName="GLRU"
            awayName={awayDisplayName}
            homeCounts={current.homeCounts}
            awayCounts={current.awayCounts}
            onHomeIncrement={handleHomeIncrement}
            onHomeDecrement={handleHomeDecrement}
            onAwayIncrement={handleAwayIncrement}
            onAwayDecrement={handleAwayDecrement}
          /> */}

          <Substitutions homeName="GLRU" awayName={awayDisplayName} />
        </main>

        <SubmitButton fieldNumber={activeField} onSubmit={handleSubmit} />
      </div>
    </div>
  );
}
