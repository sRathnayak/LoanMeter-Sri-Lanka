import React from "react";
import { formatLKR } from "../utils/loanCalculator";

export default function AmortizationTable({ schedule }) {
  return (
    <div style={{ marginTop: "24px", overflowX: "auto" }}>
      <h3>Repayment Schedule (මාසික වාරික විස්තරය)</h3>
      <table
        border="1"
        cellPadding="8"
        cellSpacing="0"
        style={{ width: "100%", borderCollapse: "collapse", textAlign: "right" }}
      >
        <thead>
          <tr style={{ backgroundColor: "#f3f4f6" }}>
            <th style={{ textAlign: "center" }}>Month</th>
            <th>Monthly Total</th>
            <th>Principal</th>
            <th>Interest</th>
            <th>Extra Fee</th>
            <th>Remaining Balance</th>
          </tr>
        </thead>
        <tbody>
          {schedule.map((row) => (
            <tr key={row.month}>
              <td style={{ textAlign: "center" }}>{row.month}</td>
              <td>{formatLKR(row.installment)}</td>
              <td>{formatLKR(row.principal)}</td>
              <td>{formatLKR(row.interest)}</td>
              <td>{formatLKR(row.extraFee)}</td>
              <td>{formatLKR(row.remainingBalance)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}