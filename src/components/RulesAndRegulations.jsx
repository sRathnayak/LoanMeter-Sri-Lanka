import React from "react";

const RULES_DATA = [
  {
    rule: "CBSL Financial Consumer Protection Regulations No. 01 of 2023",
    detail: "පාරිභෝගික ආරක්ෂාව — ණය ලබාගන්නා පාරිභෝගිකයාට සාධාරණ හා විනිවිදභාවයකින් යුතුව සේවාවන් සැපයීම අනිවාර්ය වේ.",
  },
  {
    rule: "Interest Rate Disclosure (Nominal vs. Effective Rate)",
    detail: "බැංකුව විසින් Nominal Interest Rate එක මෙන්ම Effective Interest Rate (EIR) එක සහ පොලිය ගණනය කරන ක්‍රමය (Reducing Balance / Flat Rate) පැහැදිලිව හෙළි කළ යුතුය.",
  },
  {
    rule: "Loan Agreement (ණය ගිවිසුම් කොන්දේසි)",
    detail: "ණය ගිවිසුම අත්සන් කිරීමට පෙර සියලු කොන්දේසි (Key Facts Document - KFD) පාරිභෝගිකයාට තේරුම් ගත හැකි භාෂාවකින් ලබා දිය යුතුය.",
  },
  {
    rule: "Repayment Schedule (ගෙවීම් කාලසටහන)",
    detail: "මාසික වාරිකයෙන් Principal සහ Interest වෙන් වෙන් වශයෙන් කැපෙන ආකාරය දැක්වෙන Amortization Schedule එකක් ලබා ගැනීමට පාරිභෝගිකයාට අයිතිය ඇත.",
  },
  {
    rule: "Early Settlement (කලින් ණය පියවීමේ කොන්දේසි)",
    detail: "නියමිත කාලයට පෙර ණය පියවීමේදී අය කරන Early Settlement Fee ප්‍රතිශතය සහ කොන්දේසි ගිවිසුමේ පැහැදිලිව සඳහන් විය යුතුය.",
  },
  {
    rule: "Late Payment Penalty (ප්‍රමාද ගෙවීම් පොලිය)",
    detail: "වාරික ගෙවීම ප්‍රමාද වුවහොත් අය කරන දඩ පොලී අනුපාතය සහ ගණනය කරන ආකාරය කලින් දැනුම් දී තිබිය යුතුය.",
  },
  {
    rule: "CRIB (Credit Information Bureau of Sri Lanka)",
    detail: "ණය අනුමත කිරීමේදී පාරිභෝගිකයාගේ ණය ඉතිහාසය සහ ආපසු ගෙවීමේ හැකියාව CRIB වාර්තාව මගින් ඇගයීමට ලක් කෙරේ.",
  },
  {
    rule: "Collateral & Additional Charges",
    detail: "ඇපකර (Collateral/Guarantors), Insurance, Valuation, Stamp Duty සහ Documentation Fees පිළිබඳ සම්පූර්ණ විස්තර කලින් හෙළි කළ යුතුය.",
  },
];

export default function RulesAndRegulations() {
  return (
    <div style={{ display: "grid", gap: "16px" }}>
      <div className="card">
        <h3 className="section-title">
          Sri Lanka Banking Rules & Regulations (CBSL & CRIB)
        </h3>
        <p style={{ fontSize: "13px", color: "var(--text-muted)", marginTop: 0 }}>
          ශ්‍රී ලංකා මහ බැංකුවේ (CBSL) <strong>Financial Consumer Protection Regulations No. 01 of 2023</strong> අනුව
          ණය ගිවිසුමක පොලී අනුපාත, ගාස්තු, දඩ, සහ කලින් පියවීමේ කොන්දේසි පැහැදිලිව හෙළි කළ යුතුය.
        </p>

        <div className="table-wrap" style={{ maxHeight: "none" }}>
          <table>
            <thead>
              <tr>
                <th style={{ textAlign: "left", width: "32%" }}>Rule / Regulation</th>
                <th style={{ textAlign: "left" }}>App එකේ පෙන්වන හා පාරිභෝගිකයා දැනගත යුතු කරුණු</th>
              </tr>
            </thead>
            <tbody>
              {RULES_DATA.map((item) => (
                <tr key={item.rule}>
                  <td style={{ textAlign: "left", fontWeight: 700 }}>{item.rule}</td>
                  <td style={{ textAlign: "left", lineHeight: 1.5 }}>{item.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <h4 style={{ marginTop: 0, marginBottom: "8px" }}>Official References (නිල මූලාශ්‍ර)</h4>
        <ul style={{ margin: 0, paddingLeft: "20px", fontSize: "13px", lineHeight: 1.8 }}>
          <li>
            <a href="https://www.cbsl.gov.lk" target="_blank" rel="noreferrer">
              Central Bank of Sri Lanka (CBSL) – Financial Consumer Protection & Lending Guidelines
            </a>
          </li>
          <li>
            <a href="https://www.crib.lk" target="_blank" rel="noreferrer">
              Credit Information Bureau of Sri Lanka (CRIB)
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}