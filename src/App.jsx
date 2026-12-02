import React, { useEffect, useMemo, useState } from "react";
import {
  calculateSriLankanBankLoan,
  exportScheduleToCSV,
  formatLKR,
} from "./utils/loanCalculator";
import { LOAN_TYPES, VERIFIED_BANK_RATES } from "./data/bankRates";
import { TRANSLATIONS } from "./data/translations";

export default function App() {
  const [dark, setDark] = useState(false);
  const [lang, setLang] = useState("en"); // "en" | "si"

  const [amount, setAmount] = useState(1000000);
  const [downPayment, setDownPayment] = useState(0);
  const [annualRate, setAnnualRate] = useState(11.5);
  const [years, setYears] = useState(5);
  const [method, setMethod] = useState("reducing");
  const [monthlyIncome, setMonthlyIncome] = useState(150000);

  const [selectedId, setSelectedId] = useState(null);
  const [category, setCategory] = useState("All");

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.body.classList.toggle("dark", dark);
  }, [dark]);

  const filteredRates = useMemo(() => {
    if (category === "All") return VERIFIED_BANK_RATES;
    return VERIFIED_BANK_RATES.filter((item) => item.category === category);
  }, [category]);

  const result = useMemo(
    () =>
      calculateSriLankanBankLoan({
        amount,
        downPayment,
        annualRate,
        years,
        method,
        monthlyIncome,
      }),
    [amount, downPayment, annualRate, years, method, monthlyIncome]
  );

  const handlePickRate = (item) => {
    setSelectedId(item.id);
    setAnnualRate(item.defaultRate);
  };

  return (
    <div className="wrap">
      <div className="header">
        <h1>{t.title}</h1>
        <div className="actions">
          {/* Language Toggle Button */}
          <button
            type="button"
            className="btn"
            onClick={() => setLang((l) => (l === "en" ? "si" : "en"))}
          >
            {lang === "en" ? "සිංහල" : "English"}
          </button>

          <button type="button" className="btn" onClick={() => setDark((d) => !d)}>
            {dark ? t.lightMode : t.darkMode}
          </button>

          <button
            type="button"
            className="btn btn-primary"
            onClick={() => exportScheduleToCSV(result.schedule)}
          >
            {t.downloadCsv}
          </button>
        </div>
      </div>

      <div className="layout">
        {/* Main Calculator */}
        <div>
          <div className="card">
            <h2>{t.loanDetails}</h2>

            <div className="grid-2">
              <div className="field">
                <label>{t.loanAmount}</label>
                <input
                  type="number"
                  min={0}
                  step={50000}
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                />
                <input
                  type="range"
                  min={100000}
                  max={20000000}
                  step={100000}
                  value={Math.min(20000000, Math.max(100000, amount))}
                  onChange={(e) => setAmount(Number(e.target.value))}
                />
              </div>

              <div className="field">
                <label>{t.interestRate}</label>
                <input
                  type="number"
                  min={0}
                  max={50}
                  step={0.25}
                  value={annualRate}
                  onChange={(e) => {
                    setSelectedId(null);
                    setAnnualRate(Number(e.target.value));
                  }}
                />
                <input
                  type="range"
                  min={5}
                  max={30}
                  step={0.25}
                  value={Math.min(30, Math.max(5, annualRate))}
                  onChange={(e) => {
                    setSelectedId(null);
                    setAnnualRate(Number(e.target.value));
                  }}
                />
              </div>

              <div className="field">
                <label>{t.loanPeriod}</label>
                <input
                  type="number"
                  min={1}
                  max={30}
                  value={years}
                  onChange={(e) => setYears(Number(e.target.value))}
                />
                <input
                  type="range"
                  min={1}
                  max={25}
                  value={Math.min(25, Math.max(1, years))}
                  onChange={(e) => setYears(Number(e.target.value))}
                />
              </div>

              <div className="field">
                <label>{t.calcMethod}</label>
                <select value={method} onChange={(e) => setMethod(e.target.value)}>
                  <option value="reducing">{t.reducing}</option>
                  <option value="flat">{t.flat}</option>
                </select>
              </div>

              <div className="field">
                <label>{t.downPayment}</label>
                <input
                  type="number"
                  min={0}
                  max={amount}
                  step={50000}
                  value={downPayment}
                  onChange={(e) => setDownPayment(Number(e.target.value))}
                />
              </div>

              <div className="field">
                <label>{t.monthlySalary}</label>
                <input
                  type="number"
                  min={0}
                  step={10000}
                  value={monthlyIncome}
                  onChange={(e) => setMonthlyIncome(Number(e.target.value))}
                />
              </div>
            </div>

            <div className="results">
              <div className="stat main">
                <div className="stat-title">{t.monthlyInstallment}</div>
                <div className="stat-num">{formatLKR(result.monthlyInstallment)}</div>
              </div>
              <div className="stat">
                <div className="stat-title">{t.totalInterest}</div>
                <div className="stat-num">{formatLKR(result.totalInterest)}</div>
              </div>
              <div className="stat">
                <div className="stat-title">{t.totalRepayment}</div>
                <div className="stat-num">{formatLKR(result.totalLoanRepayment)}</div>
              </div>
              <div className="stat">
                <div className="stat-title">{t.salaryBurden}</div>
                <div className="stat-num">
                  {monthlyIncome > 0 ? `${result.dbrPercent.toFixed(1)}%` : "—"}
                </div>
              </div>
            </div>

            {monthlyIncome > 0 && (
              <div className="note">
                {result.eligibilityStatus === "safe" && t.affSafe}
                {result.eligibilityStatus === "moderate" && t.affModerate}
                {result.eligibilityStatus === "high_risk" && t.affHighRisk}
              </div>
            )}
          </div>

          <div className="card">
            <h3>{t.repaymentSchedule}</h3>
            <div className="table-box">
              <table>
                <thead>
                  <tr>
                    <th>{t.month}</th>
                    <th>{t.installment}</th>
                    <th>{t.principal}</th>
                    <th>{t.interest}</th>
                    <th>{t.balance}</th>
                  </tr>
                </thead>
                <tbody>
                  {result.schedule.map((row) => (
                    <tr key={row.month}>
                      <td>{row.month}</td>
                      <td>{formatLKR(row.installment)}</td>
                      <td>{formatLKR(row.principal)}</td>
                      <td>{formatLKR(row.interest)}</td>
                      <td>{formatLKR(row.remainingBalance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Side Bank Rates */}
        <div className="card">
          <h3>{t.bankRates}</h3>
          <div className="field">
            <label>{t.loanType}</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              {LOAN_TYPES.map((lt) => (
                <option key={lt.id} value={lt.id}>
                  {lt.id === "All" && lang === "si" ? t.allLoanTypes : lt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="rate-list">
            {filteredRates.map((item) => {
              const rateText =
                item.minRate === item.maxRate
                  ? `${item.minRate.toFixed(2)}%`
                  : `${item.minRate.toFixed(2)}%–${item.maxRate.toFixed(2)}%`;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handlePickRate(item)}
                  className={`rate-btn ${selectedId === item.id ? "active" : ""}`}
                >
                  <div className="rate-top">
                    <span>{item.bank}</span>
                    <span className="rate-val">{rateText}</span>
                  </div>
                  <div className="rate-sub">{item.product}</div>
                </button>
              );
            })}
          </div>
          <footer className="card" style={{ marginTop: "16px", fontSize: "15.5px", color: "var(--muted)" }}>
  {t.rateDisclaimer}
</footer>
        </div>
        
      </div>
      
    </div>
  );
}