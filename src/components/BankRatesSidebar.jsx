import React, { useState } from "react";
import { LOAN_TYPES, VERIFIED_BANK_RATES } from "../data/bankRates";

export default function BankRatesSidebar({ selectedProductId, onSelectProduct }) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredRates =
    selectedCategory === "All"
      ? VERIFIED_BANK_RATES
      : VERIFIED_BANK_RATES.filter((r) => r.category === selectedCategory);

  return (
    <aside className="card sidebar-card">
      <h3 className="section-title" style={{ marginBottom: "6px" }}>
        SL Bank Lending Rates
      </h3>
      <p className="bank-item-sub" style={{ marginTop: 0 }}>
        බැංකුවක් සහ ණය වර්ගයක් click කරලා calculator එකට apply කරන්න.
      </p>

      <div className="field" style={{ marginTop: "10px" }}>
        <label>Filter by Loan Type</label>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {LOAN_TYPES.map((lt) => (
            <option key={lt.id} value={lt.id}>
              {lt.label}
            </option>
          ))}
        </select>
      </div>

      <div className="bank-rate-list" style={{ maxHeight: "540px", overflowY: "auto", paddingRight: "4px" }}>
        {filteredRates.map((item) => {
          const isSelected = selectedProductId === item.id;
          const rateLabel =
            item.minRate === item.maxRate
              ? `${item.minRate.toFixed(2)}%`
              : `${item.minRate.toFixed(2)}% – ${item.maxRate.toFixed(2)}%`;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectProduct(item)}
              className={`bank-item ${isSelected ? "active" : ""}`}
            >
              <div className="bank-item-top">
                <strong style={{ fontSize: "13px" }}>{item.bank}</strong>
                <span className="bank-rate-pill">{rateLabel}</span>
              </div>
              <div className="bank-item-sub" style={{ fontWeight: 600, color: "var(--text-main)" }}>
                {item.product}
              </div>
              <div className="bank-item-sub">{item.category}</div>
            </button>
          );
        })}
      </div>

      <p className="bank-item-sub" style={{ marginTop: "12px", marginBottom: 0 }}>
        * වගුවේ අගයන් ප්‍රකාශිත අනුපාත වන අතර අවසාන offer එක CRIB, වැටුප, සහ ඇපකර මත තීරණය වේ.
      </p>
    </aside>
  );
}