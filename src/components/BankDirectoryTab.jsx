import React, { useState } from "react";
import { LOAN_TYPES, OTHER_MAJOR_BANKS, VERIFIED_BANK_RATES } from "../data/bankRates";

export default function BankDirectoryTab({ onApplyBankRate }) {
  const [bankFilter, setBankFilter] = useState("All");

  const banksList = ["All", ...new Set(VERIFIED_BANK_RATES.map((b) => b.bank))];
  const visibleRates =
    bankFilter === "All"
      ? VERIFIED_BANK_RATES
      : VERIFIED_BANK_RATES.filter((b) => b.bank === bankFilter);

  return (
    <div style={{ display: "grid", gap: "18px" }}>
      {/* Published Bank Rates Table */}
      <div className="card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
          <div>
            <h3 className="section-title" style={{ marginBottom: "4px" }}>
              Published Bank Loan Interest Rates (Sri Lanka)
            </h3>
            <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>
              NSB, People's Bank, DFCC, Seylan, සහ NDB නිල වෙබ් අඩවිවල ප්‍රකාශිත අනුපාත
            </span>
          </div>

          <div className="field" style={{ minWidth: "220px" }}>
            <select value={bankFilter} onChange={(e) => setBankFilter(e.target.value)}>
              {banksList.map((b) => (
                <option key={b} value={b}>
                  {b === "All" ? "All Banks (සියලුම බැංකු)" : b}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="table-wrap" style={{ maxHeight: "480px" }}>
          <table>
            <thead>
              <tr>
                <th style={{ textAlign: "left" }}>Bank</th>
                <th style={{ textAlign: "left" }}>Loan Type</th>
                <th style={{ textAlign: "left" }}>Facility / Scheme</th>
                <th>Interest Rate</th>
                <th style={{ textAlign: "center" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {visibleRates.map((item) => (
                <tr key={item.id}>
                  <td style={{ textAlign: "left", fontWeight: 700 }}>{item.bank}</td>
                  <td style={{ textAlign: "left" }}>{item.category}</td>
                  <td style={{ textAlign: "left" }}>{item.product}</td>
                  <td style={{ fontWeight: 700 }}>
                    {item.minRate === item.maxRate
                      ? `${item.minRate.toFixed(2)}%`
                      : `${item.minRate.toFixed(2)}% – ${item.maxRate.toFixed(2)}%`}
                  </td>
                  <td style={{ textAlign: "center" }}>
                    <button
                      type="button"
                      className="btn btn-primary"
                      style={{ padding: "5px 10px", fontSize: "12px" }}
                      onClick={() => onApplyBankRate(item)}
                    >
                      Calculate
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Loan Types & Other Major Banks */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "18px" }}>
        <div className="card">
          <h3 className="section-title">ප්‍රධාන Loan Types සහ භාවිතය</h3>
          <div className="table-wrap" style={{ maxHeight: "none" }}>
            <table>
              <thead>
                <tr>
                  <th style={{ textAlign: "left" }}>Loan Type</th>
                  <th style={{ textAlign: "left" }}>භාවිතය</th>
                </tr>
              </thead>
              <tbody>
                {LOAN_TYPES.filter((l) => l.id !== "All").map((lt) => (
                  <tr key={lt.id}>
                    <td style={{ textAlign: "left", fontWeight: 700 }}>{lt.label}</td>
                    <td style={{ textAlign: "left" }}>{lt.usage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <h3 className="section-title">තවත් ප්‍රධාන බැංකු (Other Major Banks)</h3>
          <p style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: 0 }}>
            පහත බැංකුත් Loan Facilities ලබාදෙන අතර නිශ්චිත අනුපාත ශාඛාව හෝ නිල වෙබ් අඩවිය මගින් තහවුරු කරගත හැක.
          </p>
          <div className="table-wrap" style={{ maxHeight: "none" }}>
            <table>
              <thead>
                <tr>
                  <th style={{ textAlign: "left" }}>Bank</th>
                  <th style={{ textAlign: "left" }}>Loan Facilities</th>
                </tr>
              </thead>
              <tbody>
                {OTHER_MAJOR_BANKS.map((ob) => (
                  <tr key={ob.bank}>
                    <td style={{ textAlign: "left", fontWeight: 700 }}>{ob.bank}</td>
                    <td style={{ textAlign: "left" }}>{ob.facilities}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}