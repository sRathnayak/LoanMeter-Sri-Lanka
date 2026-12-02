import React, { useMemo, useState } from "react";
import { calculateSriLankanBankLoan, formatLKR } from "../utils/loanCalculator";

export default function LoanComparison({ currentLoan, currentResult }) {
  const [altRate, setAltRate] = useState(11.5);
  const [altYears, setAltYears] = useState(currentLoan.years);
  const [altMethod, setAltMethod] = useState(currentLoan.method);

  const altResult = useMemo(
    () =>
      calculateSriLankanBankLoan({
        amount: currentLoan.amount,
        downPayment: currentLoan.downPayment,
        annualRate: altRate,
        years: altYears,
        method: altMethod,
        processingFeePercent: currentLoan.processingFeePercent,
        extraMonthlyFee: currentLoan.extraMonthlyFee,
      }),
    [currentLoan, altRate, altYears, altMethod]
  );

  const interestDiff = currentResult.totalInterest - altResult.totalInterest;

  return (
    <div className="card">
      <h3 className="section-title" style={{ marginBottom: "6px" }}>
        Plan Comparison (Current vs. Alternative)
      </h3>
      <p style={{ margin: "0 0 12px", fontSize: "13px", color: "var(--text-muted)" }}>
        වෙනත් පොලී අනුපාතයක් හෝ කාලසීමාවක් සමඟ දැනට තියෙන සැලැස්ම සසඳා බලන්න.
      </p>

      <div className="input-row">
        <div className="field">
          <label>Alternative Rate (%)</label>
          <input
            type="number"
            step="0.25"
            min="0"
            max="50"
            value={altRate}
            onChange={(e) => setAltRate(Number(e.target.value))}
          />
        </div>
        <div className="field">
          <label>Alternative Tenure (Years)</label>
          <input
            type="number"
            min="1"
            max="30"
            value={altYears}
            onChange={(e) => setAltYears(Number(e.target.value))}
          />
        </div>
        <div className="field">
          <label>Method</label>
          <select value={altMethod} onChange={(e) => setAltMethod(e.target.value)}>
            <option value="reducing">Reducing Balance</option>
            <option value="flat">Flat Rate</option>
          </select>
        </div>
      </div>

      <div className="summary-grid">
        <div className="stat-box">
          <div className="stat-label">Current Monthly</div>
          <div className="stat-value">{formatLKR(currentResult.monthlyInstallment)}</div>
        </div>
        <div className="stat-box">
          <div className="stat-label">Alternative Monthly</div>
          <div className="stat-value">{formatLKR(altResult.monthlyInstallment)}</div>
        </div>
        <div className="stat-box">
          <div className="stat-label">Current Total Interest</div>
          <div className="stat-value">{formatLKR(currentResult.totalInterest)}</div>
        </div>
        <div className="stat-box">
          <div className="stat-label">Alternative Total Interest</div>
          <div className="stat-value">{formatLKR(altResult.totalInterest)}</div>
        </div>
      </div>

      <p style={{ marginTop: "12px", marginBottom: 0, fontSize: "13px", fontWeight: 600 }}>
        {interestDiff > 0
          ? `Alternative plan එකෙන් මුළු පොලියෙන් ${formatLKR(interestDiff)} ක් ඉතුරු වෙනවා.`
          : interestDiff < 0
          ? `Current plan එකේ මුළු පොලිය ${formatLKR(Math.abs(interestDiff))} කින් අඩුයි.`
          : "දෙකේම මුළු පොලිය සමානයි."}
      </p>
    </div>
  );
}