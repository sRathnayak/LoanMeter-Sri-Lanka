export function calculateSriLankanBankLoan({
  amount,
  downPayment = 0,
  annualRate,
  years,
  method = "reducing", // "reducing" | "flat"
  processingFeePercent = 0.5,
  extraMonthlyFee = 0,
  monthlyIncome = 0,
  existingEmis = 0,
  extraPrincipalPayment = 0,
  // Additional SL Bank Calculations
  settlementMonth = 12,
  earlySettlementFeePercent = 2.0,
  lateDays = 0,
  latePenaltyAnnualPercent = 2.0,
}) {
  const grossAmount = Math.max(0, Number(amount) || 0);
  const safeDownPayment = Math.min(grossAmount, Math.max(0, Number(downPayment) || 0));
  const financedPrincipal = Math.max(0, grossAmount - safeDownPayment);

  const safeRate = Math.max(0, Number(annualRate) || 0);
  const safeYears = Math.max(1, Number(years) || 1);
  const safeFeePercent = Math.max(0, Number(processingFeePercent) || 0);
  const safeExtraMonthly = Math.max(0, Number(extraMonthlyFee) || 0);
  const safePrepayment = Math.max(0, Number(extraPrincipalPayment) || 0);

  const totalMonths = safeYears * 12;
  const monthlyRate = safeRate / 12 / 100;
  const upfrontProcessingFee = (financedPrincipal * safeFeePercent) / 100;

  let baseInstallment = 0;
  let standardTotalInterest = 0;

  if (financedPrincipal > 0) {
    if (method === "flat") {
      standardTotalInterest = financedPrincipal * (safeRate / 100) * safeYears;
      baseInstallment = (financedPrincipal + standardTotalInterest) / totalMonths;
    } else {
      if (monthlyRate === 0) {
        baseInstallment = financedPrincipal / totalMonths;
      } else {
        const factor = Math.pow(1 + monthlyRate, totalMonths);
        baseInstallment = (financedPrincipal * monthlyRate * factor) / (factor - 1);
      }
      standardTotalInterest = Math.max(0, baseInstallment * totalMonths - financedPrincipal);
    }
  }

  // Generate Schedule
  const schedule = [];
  let balance = financedPrincipal;
  let actualTotalInterest = 0;

  if (financedPrincipal > 0) {
    if (method === "flat") {
      const principalPerMonth = financedPrincipal / totalMonths;
      const interestPerMonth = standardTotalInterest / totalMonths;

      for (let month = 1; month <= totalMonths; month++) {
        const actualPrincipal = Math.min(balance, principalPerMonth);
        balance = Math.max(0, balance - actualPrincipal);
        actualTotalInterest += interestPerMonth;

        schedule.push({
          month,
          installment: baseInstallment + safeExtraMonthly,
          principal: actualPrincipal,
          interest: interestPerMonth,
          extraFee: safeExtraMonthly,
          remainingBalance: balance,
        });
      }
    } else {
      for (let month = 1; month <= totalMonths && balance > 0.01; month++) {
        const interestForMonth = balance * monthlyRate;
        const plannedPrincipal = baseInstallment - interestForMonth + safePrepayment;
        const actualPrincipal = Math.min(balance, Math.max(0, plannedPrincipal));
        const actualInstallment = actualPrincipal + interestForMonth;

        balance = Math.max(0, balance - actualPrincipal);
        actualTotalInterest += interestForMonth;

        schedule.push({
          month,
          installment: actualInstallment + safeExtraMonthly,
          principal: actualPrincipal,
          interest: interestForMonth,
          extraFee: safeExtraMonthly,
          remainingBalance: balance,
        });
      }
    }
  }

  const actualMonths = schedule.length;
  const monthsSaved = Math.max(0, totalMonths - actualMonths);
  const interestSaved =
    method === "reducing" ? Math.max(0, standardTotalInterest - actualTotalInterest) : 0;

  const monthlyInstallment =
    financedPrincipal > 0
      ? baseInstallment + safeExtraMonthly + (method === "reducing" ? safePrepayment : 0)
      : 0;

  const totalLoanRepayment = financedPrincipal + actualTotalInterest + safeExtraMonthly * actualMonths;
  const totalOutOfPocket = safeDownPayment + upfrontProcessingFee + totalLoanRepayment;

  // Approximate Effective Annual Rate (EIR) for transparency (CBSL disclosure)
  const effectiveAnnualRate =
    method === "flat" && financedPrincipal > 0
      ? safeRate * ((2 * totalMonths) / (totalMonths + 1))
      : (Math.pow(1 + monthlyRate, 12) - 1) * 100;

  // Early Settlement Calculation at selected month
  const safeSettleMonth = Math.min(Math.max(1, Number(settlementMonth) || 1), Math.max(1, actualMonths));
  const settleRow = schedule[safeSettleMonth - 1];
  const outstandingAtSettlement = settleRow ? settleRow.remainingBalance : 0;
  const earlySettlementFee =
    (outstandingAtSettlement * Math.max(0, Number(earlySettlementFeePercent) || 0)) / 100;
  const totalEarlySettlementPayoff = outstandingAtSettlement + earlySettlementFee;

  // Late Payment Penalty Calculation
  const safeLateDays = Math.max(0, Number(lateDays) || 0);
  const safeLateRate = Math.max(0, Number(latePenaltyAnnualPercent) || 0);
  const latePaymentFee =
    monthlyInstallment * (safeLateRate / 100) * (safeLateDays / 365);

  // DBR / Affordability
  const safeIncome = Math.max(0, Number(monthlyIncome) || 0);
  const safeExisting = Math.max(0, Number(existingEmis) || 0);
  const totalMonthlyDebt = safeExisting + monthlyInstallment;
  const dbrPercent = safeIncome > 0 ? (totalMonthlyDebt / safeIncome) * 100 : 0;

  let eligibilityStatus = "enter_income";
  if (safeIncome > 0) {
    if (dbrPercent <= 40) eligibilityStatus = "safe";
    else if (dbrPercent <= 55) eligibilityStatus = "moderate";
    else eligibilityStatus = "high_risk";
  }

  return {
    financedPrincipal,
    upfrontProcessingFee,
    monthlyInstallment,
    totalInterest: actualTotalInterest,
    totalLoanRepayment,
    totalOutOfPocket,
    effectiveAnnualRate,
    schedule,
    monthsSaved,
    interestSaved,
    dbrPercent,
    eligibilityStatus,
    safeSettleMonth,
    outstandingAtSettlement,
    earlySettlementFee,
    totalEarlySettlementPayoff,
    latePaymentFee,
  };
}

export function formatLKR(amount) {
  return new Intl.NumberFormat("en-LK", {
    style: "currency",
    currency: "LKR",
    maximumFractionDigits: 2,
  }).format(Number(amount) || 0);
}

export function exportScheduleToCSV(schedule) {
  const headers = [
    "Month",
    "Total Installment (LKR)",
    "Principal (LKR)",
    "Interest (LKR)",
    "Extra Fee (LKR)",
    "Remaining Balance (LKR)",
  ];
  const rows = schedule.map((r) => [
    r.month,
    r.installment.toFixed(2),
    r.principal.toFixed(2),
    r.interest.toFixed(2),
    r.extraFee.toFixed(2),
    r.remainingBalance.toFixed(2),
  ]);

  const csvContent = [headers, ...rows].map((e) => e.join(",")).join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", "SL_Bank_Loan_Schedule.csv");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}