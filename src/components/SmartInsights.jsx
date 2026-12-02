import React from "react";
import { formatLKR } from "../utils/loanCalculator";

export default function SmartInsights({ result, method, extraPrincipalPayment }) {
  const {
    financedPrincipal,
    totalInterest,
    dbrPercent,
    eligibilityStatus,
    interestSaved,
    monthsSaved,
  } = result;

  const totalCost = financedPrincipal + totalInterest;
  const principalPct = totalCost > 0 ? Math.round((financedPrincipal / totalCost) * 100) : 100;
  const interestPct = 100 - principalPct;

  const statusConfig = {
    enter_income: {
      bg: "#f3f4f6",
      border: "#d1d5db",
      color: "#374151",
      title: "Bank Eligibility Check",
      msg: "ඔයාගේ Monthly Salary එක ඇතුළත් කළොත් බැංකුවකින් මේ loan එක approve වෙන්න තියෙන ඉඩකඩ බලාගන්න පුළුවන්.",
    },
    safe: {
      bg: "#ecfdf5",
      border: "#10b981",
      color: "#065f46",
      title: `High Approval Chance (DBR: ${dbrPercent.toFixed(1)}%)`,
      msg: "ඔයාගේ මාසික ආදායමෙන් 40% කට වඩා අඩු ප්‍රමාණයක් වාරිකයට යන්නේ. බැංකුවකින් අනුමත වීමේ ඉඩකඩ ඉතා ඉහළයි.",
    },
    moderate: {
      bg: "#fffbeb",
      border: "#f59e0b",
      color: "#92400e",
      title: `Moderate / Borderline (DBR: ${dbrPercent.toFixed(1)}%)`,
      msg: "වාරිකය ආදායමෙන් 40% - 55% අතර පවතිනවා. සමහර බැංකු Guarantor කෙනෙක් හෝ අඩු ණය මුදලක් ඉල්ලන්න පුළුවන්.",
    },
    high_risk: {
      bg: "#fef2f2",
      border: "#ef4444",
      color: "#991b1b",
      title: `High Risk / Over-limit (DBR: ${dbrPercent.toFixed(1)}%)`,
      msg: "මුළු මාසික ණය වාරික ආදායමෙන් 55% ඉක්මවා ඇත. Tenure (අවුරුදු ගණන) වැඩි කරන්න හෝ Down Payment එක වැඩි කරන්න.",
    },
  };

  const currentStatus = statusConfig[eligibilityStatus];

  return (
    <div style={{ marginTop: "16px", display: "grid", gap: "12px" }}>
      {/* 1. Affordability / DBR Card */}
      <div
        style={{
          padding: "14px",
          borderRadius: "12px",
          backgroundColor: currentStatus.bg,
          border: `1px solid ${currentStatus.border}`,
          color: currentStatus.color,
        }}
      >
        <strong style={{ display: "block", marginBottom: "4px" }}>{currentStatus.title}</strong>
        <span style={{ fontSize: "13px" }}>{currentStatus.msg}</span>
      </div>

      {/* 2. Smart Prepayment Savings Banner */}
      {method === "reducing" && extraPrincipalPayment > 0 && (
        <div
          style={{
            padding: "14px",
            borderRadius: "12px",
            backgroundColor: "#eff6ff",
            border: "1px solid #3b82f6",
            color: "#1e40af",
          }}
        >
          <strong>Smart Prepayment Impact: </strong>
          <span style={{ fontSize: "13px" }}>
            මාසිකව අමතර {formatLKR(extraPrincipalPayment)} ගෙවීමෙන් ඔයාට{" "}
            <strong>{formatLKR(interestSaved)}</strong> ක පොලියක් ඉතුරු කරගෙන,{" "}
            <strong>මාස {monthsSaved} කට කලින්</strong> ණය සම්පූර්ණයෙන් ගෙවා ඉවර කරන්න පුළුවන්!
          </span>
        </div>
      )}

      {/* 3. Visual Principal vs Interest Bar */}
      <div
        style={{
          padding: "14px",
          borderRadius: "12px",
          border: "1px solid var(--border-color)",
          backgroundColor: "var(--bg-subtle)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "13px",
            fontWeight: 600,
            marginBottom: "8px",
          }}
        >
          <span>Principal ({principalPct}%)</span>
          <span>Total Interest ({interestPct}%)</span>
        </div>
        <div
          style={{
            display: "flex",
            height: "12px",
            borderRadius: "999px",
            overflow: "hidden",
            backgroundColor: "#e2e8f0",
          }}
        >
          <div style={{ width: `${principalPct}%`, backgroundColor: "#2563eb" }} />
          <div style={{ width: `${interestPct}%`, backgroundColor: "#f97316" }} />
        </div>
      </div>
    </div>
  );
}