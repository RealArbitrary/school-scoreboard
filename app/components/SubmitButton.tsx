"use client";

import React from "react";

interface SubmitButtonProps {
  fieldNumber: number;
  onSubmit: () => void;
}

export default function SubmitButton({
  fieldNumber,
  onSubmit,
}: SubmitButtonProps) {
  return (
    <div
      style={{
        padding: "16px",
        paddingBottom: "calc(16px + env(safe-area-inset-bottom, 0px))",
      }}
    >
      <button
        onClick={onSubmit}
        style={{
          width: "100%",
          backgroundColor: "var(--accent-red)",
          border: "none",
          borderRadius: "10px",
          color: "#fff",
          fontSize: "15px",
          fontWeight: 700,
          padding: "16px",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "10px",
          letterSpacing: "0.04em",
          transition: "background-color 0.15s ease",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLButtonElement).style.backgroundColor =
            "var(--accent-red-bright)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLButtonElement).style.backgroundColor =
            "var(--accent-red)";
        }}
      >
        {/* Send/submit icon */}
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <line x1="22" y1="2" x2="11" y2="13" />
          <polygon points="22 2 15 22 11 13 2 9 22 2" />
        </svg>
        Submit Field {fieldNumber} Results
      </button>
    </div>
  );
}
