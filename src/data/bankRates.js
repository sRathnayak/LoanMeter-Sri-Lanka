export const LOAN_TYPES = [
  { id: "All", label: "All Loan Types", usage: "සියලුම ණය වර්ග" },
  { id: "Personal Loan", label: "Personal Loan", usage: "පුද්ගලික අවශ්‍යතා සඳහා" },
  { id: "Housing Loan", label: "Housing Loan", usage: "නිවසක් මිලදී ගැනීමට / සෑදීමට" },
  { id: "Vehicle Loan", label: "Vehicle Loan", usage: "වාහනයක් මිලදී ගැනීමට" },
  { id: "Education Loan", label: "Education Loan", usage: "අධ්‍යාපන කටයුතු සඳහා" },
  { id: "Business / SME Loan", label: "Business / SME Loan", usage: "ව්‍යාපාර ආරම්භ / දියුණු කිරීමට" },
  { id: "Gold / Pawning", label: "Gold Loan / Pawning", usage: "රන් භාණ්ඩ ඇපයට තබා මුදල් ලබාගැනීම" },
  { id: "Salary / Pension Loan", label: "Salary / Pension Loan", usage: "වැටුප / විශ්‍රාම වැටුප පදනම් කරගත් ණය" },
];

export const VERIFIED_BANK_RATES = [
  // Bank of Ceylon (BOC) — Indicative / Reference SL Bank Rates
  { id: "boc-personal", bank: "Bank of Ceylon (BOC)", category: "Personal Loan", product: "Personal Loan (Indicative)", minRate: 12.0, maxRate: 15.0, defaultRate: 13.5, note: "Indicative" },
  { id: "boc-housing", bank: "Bank of Ceylon (BOC)", category: "Housing Loan", product: "Home / Housing Loan (Indicative)", minRate: 11.0, maxRate: 14.5, defaultRate: 12.5, note: "Indicative" },
  { id: "boc-vehicle", bank: "Bank of Ceylon (BOC)", category: "Vehicle Loan", product: "Vehicle / Auto Loan (Indicative)", minRate: 12.5, maxRate: 15.5, defaultRate: 14.0, note: "Indicative" },
  { id: "boc-pension", bank: "Bank of Ceylon (BOC)", category: "Salary / Pension Loan", product: "Pensioner / Salary Loan (Indicative)", minRate: 11.5, maxRate: 14.0, defaultRate: 12.5, note: "Indicative" },
  { id: "boc-gold", bank: "Bank of Ceylon (BOC)", category: "Gold / Pawning", product: "Ran Sahana / Pawning (Indicative)", minRate: 12.0, maxRate: 15.0, defaultRate: 13.5, note: "Indicative" },

  // Commercial Bank of Ceylon — Indicative / Reference SL Bank Rates
  { id: "combank-personal", bank: "Commercial Bank", category: "Personal Loan", product: "Personal Loan (Indicative)", minRate: 12.5, maxRate: 15.5, defaultRate: 13.75, note: "Indicative" },
  { id: "combank-housing", bank: "Commercial Bank", category: "Housing Loan", product: "Home Loan (Indicative)", minRate: 11.5, maxRate: 15.0, defaultRate: 13.0, note: "Indicative" },
  { id: "combank-vehicle", bank: "Commercial Bank", category: "Vehicle Loan", product: "Auto / Vehicle Loan (Indicative)", minRate: 13.0, maxRate: 16.0, defaultRate: 14.25, note: "Indicative" },
  { id: "combank-edu", bank: "Commercial Bank", category: "Education Loan", product: "Education Loan (Indicative)", minRate: 12.0, maxRate: 14.5, defaultRate: 13.0, note: "Indicative" },

  // Regional Development Bank (RDB) — Indicative / Reference SL Bank Rates
  { id: "rdb-personal", bank: "RDB Bank", category: "Personal Loan", product: "Personal Loan (Indicative)", minRate: 12.0, maxRate: 15.0, defaultRate: 13.25, note: "Indicative" },
  { id: "rdb-housing", bank: "RDB Bank", category: "Housing Loan", product: "Housing Loan (Indicative)", minRate: 11.0, maxRate: 14.0, defaultRate: 12.25, note: "Indicative" },
  { id: "rdb-sme", bank: "RDB Bank", category: "Business / SME Loan", product: "SME / Enterprise Loan (Indicative)", minRate: 11.5, maxRate: 15.0, defaultRate: 13.0, note: "Indicative" },
  { id: "rdb-agri-salary", bank: "RDB Bank", category: "Salary / Pension Loan", product: "Salary / Rural Income Loan (Indicative)", minRate: 11.5, maxRate: 14.0, defaultRate: 12.5, note: "Indicative" },

  // National Savings Bank (NSB)
  { id: "nsb-first-home", bank: "National Savings Bank (NSB)", category: "Housing Loan", product: "First Home Owner Loan", minRate: 9.5, maxRate: 11.5, defaultRate: 10.5 },
  { id: "nsb-housing", bank: "National Savings Bank (NSB)", category: "Housing Loan", product: "General Housing Loan", minRate: 11.0, maxRate: 11.5, defaultRate: 11.25 },
  { id: "nsb-personal", bank: "National Savings Bank (NSB)", category: "Personal Loan", product: "Personal Loan", minRate: 11.5, maxRate: 11.5, defaultRate: 11.5 },
  { id: "nsb-edu", bank: "National Savings Bank (NSB)", category: "Education Loan", product: "Education (Buddhi) Loan", minRate: 11.5, maxRate: 11.5, defaultRate: 11.5 },
  { id: "nsb-veh-new", bank: "National Savings Bank (NSB)", category: "Vehicle Loan", product: "Vehicle Loan – New", minRate: 13.0, maxRate: 13.0, defaultRate: 13.0 },
  { id: "nsb-veh-reg", bank: "National Savings Bank (NSB)", category: "Vehicle Loan", product: "Vehicle Loan – Registered", minRate: 13.5, maxRate: 13.5, defaultRate: 13.5 },
  { id: "nsb-biz", bank: "National Savings Bank (NSB)", category: "Business / SME Loan", product: "Business / Diriya Loan", minRate: 12.0, maxRate: 12.0, defaultRate: 12.0 },

  // People's Bank
  { id: "pb-biz", bank: "People's Bank", category: "Business / SME Loan", product: "Business Loan", minRate: 14.0, maxRate: 17.0, defaultRate: 15.5 },
  { id: "pb-housing", bank: "People's Bank", category: "Housing Loan", product: "Housing Loan", minRate: 12.5, maxRate: 15.5, defaultRate: 14.0 },
  { id: "pb-personal", bank: "People's Bank", category: "Personal Loan", product: "Personal Loan", minRate: 13.0, maxRate: 15.0, defaultRate: 14.0 },
  { id: "pb-veh", bank: "People's Bank", category: "Vehicle Loan", product: "Vehicle Loan", minRate: 12.5, maxRate: 14.0, defaultRate: 13.25 },
  { id: "pb-edu", bank: "People's Bank", category: "Education Loan", product: "Education Loan", minRate: 12.0, maxRate: 13.5, defaultRate: 12.75 },
  { id: "pb-guru", bank: "People's Bank", category: "Salary / Pension Loan", product: "Gurusetha Loan", minRate: 11.5, maxRate: 13.0, defaultRate: 12.25 },
  { id: "pb-pawn", bank: "People's Bank", category: "Gold / Pawning", product: "Pawning", minRate: 14.0, maxRate: 14.0, defaultRate: 14.0 },

  // DFCC Bank
  { id: "dfcc-housing", bank: "DFCC Bank", category: "Housing Loan", product: "Housing Loan", minRate: 12.75, maxRate: 16.0, defaultRate: 14.25 },
  { id: "dfcc-pers-3", bank: "DFCC Bank", category: "Personal Loan", product: "Personal Loan – Pinnacle (3Y Fixed)", minRate: 14.0, maxRate: 14.0, defaultRate: 14.0 },
  { id: "dfcc-pers-5", bank: "DFCC Bank", category: "Personal Loan", product: "Personal Loan – Pinnacle (5Y Fixed)", minRate: 15.0, maxRate: 15.0, defaultRate: 15.0 },
  { id: "dfcc-auto-3", bank: "DFCC Bank", category: "Vehicle Loan", product: "Auto Loan (3Y Fixed)", minRate: 13.75, maxRate: 13.75, defaultRate: 13.75 },
  { id: "dfcc-auto-5", bank: "DFCC Bank", category: "Vehicle Loan", product: "Auto Loan (5Y Fixed)", minRate: 14.75, maxRate: 14.75, defaultRate: 14.75 },
  { id: "dfcc-sal", bank: "DFCC Bank", category: "Salary / Pension Loan", product: "Salary Partner Personal Loan (3Y)", minRate: 15.5, maxRate: 15.5, defaultRate: 15.5 },
  { id: "dfcc-lease", bank: "DFCC Bank", category: "Vehicle Loan", product: "Leasing", minRate: 13.25, maxRate: 15.5, defaultRate: 14.5 },
  { id: "dfcc-pawn", bank: "DFCC Bank", category: "Gold / Pawning", product: "Pawning", minRate: 13.95, maxRate: 13.95, defaultRate: 13.95 },

  // Seylan Bank
  { id: "seylan-housing", bank: "Seylan Bank", category: "Housing Loan", product: "Housing Loan", minRate: 11.95, maxRate: 16.75, defaultRate: 14.0 },
  { id: "seylan-veh-1", bank: "Seylan Bank", category: "Vehicle Loan", product: "Vehicle Loan (1 Year)", minRate: 12.25, maxRate: 13.75, defaultRate: 13.0 },
  { id: "seylan-veh-5", bank: "Seylan Bank", category: "Vehicle Loan", product: "Vehicle Loan (5 Years)", minRate: 14.5, maxRate: 16.0, defaultRate: 15.25 },
  { id: "seylan-pen-1", bank: "Seylan Bank", category: "Salary / Pension Loan", product: "Pension Loan (1 Year)", minRate: 12.0, maxRate: 12.0, defaultRate: 12.0 },
  { id: "seylan-pen-5", bank: "Seylan Bank", category: "Salary / Pension Loan", product: "Pension Loan (5 Years)", minRate: 14.25, maxRate: 14.25, defaultRate: 14.25 },
  { id: "seylan-pen-10", bank: "Seylan Bank", category: "Salary / Pension Loan", product: "Pension Loan (10 Years)", minRate: 15.5, maxRate: 15.5, defaultRate: 15.5 },

  // NDB Bank
  { id: "ndb-home", bank: "NDB Bank", category: "Housing Loan", product: "Home Loan", minRate: 13.5, maxRate: 14.5, defaultRate: 14.0 },
  { id: "ndb-pers", bank: "NDB Bank", category: "Personal Loan", product: "Personal Loan", minRate: 14.5, maxRate: 15.0, defaultRate: 14.75 },
  { id: "ndb-edu", bank: "NDB Bank", category: "Education Loan", product: "Education Loan", minRate: 14.75, maxRate: 14.75, defaultRate: 14.75 },
  { id: "ndb-gold", bank: "NDB Bank", category: "Gold / Pawning", product: "Gold Loan", minRate: 11.5, maxRate: 12.0, defaultRate: 11.75 },
  { id: "ndb-sal", bank: "NDB Bank", category: "Salary / Pension Loan", product: "Salary Max Loan", minRate: 13.75, maxRate: 13.75, defaultRate: 13.75 },
  { id: "ndb-aachara", bank: "NDB Bank", category: "Salary / Pension Loan", product: "Aachara Loan", minRate: 13.95, maxRate: 13.95, defaultRate: 13.95 },
];

export const OTHER_MAJOR_BANKS = [
  { bank: "Hatton National Bank (HNB)", facilities: "Housing, Personal, Vehicle, Business, Solar" },
  { bank: "Sampath Bank", facilities: "Housing, Personal, Education, Gold, Leasing" },
  { bank: "Union Bank of Colombo", facilities: "Housing, Personal, Vehicle, Business" },
];