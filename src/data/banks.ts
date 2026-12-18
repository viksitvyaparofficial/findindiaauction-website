export interface BankItem {
  id: string;
  name: string;
  shortName: string;
  count: number;
  type: "Public" | "Private" | "HFC / NBFC";
  tagColor: string;
}

export const BANKS_DATA: BankItem[] = [
  { id: "sbi", name: "State Bank of India", shortName: "SBI", count: 18450, type: "Public", tagColor: "#1e3a8a" },
  { id: "hdfc", name: "HDFC Bank Ltd", shortName: "HDFC", count: 12420, type: "Private", tagColor: "#1e40af" },
  { id: "icici", name: "ICICI Bank Ltd", shortName: "ICICI", count: 9840, type: "Private", tagColor: "#b91c1c" },
  { id: "pnb", name: "Punjab National Bank", shortName: "PNB", count: 8710, type: "Public", tagColor: "#a21caf" },
  { id: "bob", name: "Bank of Baroda", shortName: "BOB", count: 8120, type: "Public", tagColor: "#c2410c" },
  { id: "canara", name: "Canara Bank", shortName: "CANARA", count: 6540, type: "Public", tagColor: "#0284c7" },
  { id: "union", name: "Union Bank of India", shortName: "UNION", count: 5890, type: "Public", tagColor: "#be123c" },
  { id: "axis", name: "Axis Bank Ltd", shortName: "AXIS", count: 5410, type: "Private", tagColor: "#991b1b" },
  { id: "indian-bank", name: "Indian Bank", shortName: "INDIAN", count: 4320, type: "Public", tagColor: "#0f766e" },
  { id: "kotak", name: "Kotak Mahindra Bank", shortName: "KOTAK", count: 3950, type: "Private", tagColor: "#dc2626" },
  { id: "sammaan", name: "Sammaan Capital Ltd", shortName: "SAMMAAN", count: 3820, type: "HFC / NBFC", tagColor: "#4338ca" },
  { id: "boi", name: "Bank of India", shortName: "BOI", count: 3410, type: "Public", tagColor: "#b45309" },
  { id: "idbi", name: "IDBI Bank Ltd", shortName: "IDBI", count: 2980, type: "Private", tagColor: "#047857" },
  { id: "central-bank", name: "Central Bank of India", shortName: "CENTRAL", count: 2650, type: "Public", tagColor: "#1e3a8a" },
  { id: "tata-capital", name: "Tata Capital Housing Finance", shortName: "TATA", count: 2430, type: "HFC / NBFC", tagColor: "#0369a1" },
  { id: "lic-hfl", name: "LIC Housing Finance Ltd", shortName: "LIC HFL", count: 2180, type: "HFC / NBFC", tagColor: "#0891b2" },
  { id: "bajaj-hfl", name: "Bajaj Housing Finance Ltd", shortName: "BAJAJ", count: 1840, type: "HFC / NBFC", tagColor: "#1d4ed8" },
  { id: "indusind", name: "IndusInd Bank", shortName: "INDUSIND", count: 1690, type: "Private", tagColor: "#7f1d1d" },
  { id: "pnb-housing", name: "PNB Housing Finance", shortName: "PNB HFL", count: 1540, type: "HFC / NBFC", tagColor: "#831843" },
  { id: "yes-bank", name: "Yes Bank Ltd", shortName: "YES", count: 1320, type: "Private", tagColor: "#1d4ed8" },
  { id: "federal-bank", name: "Federal Bank", shortName: "FEDERAL", count: 1190, type: "Private", tagColor: "#15803d" },
  { id: "au-small", name: "AU Small Finance Bank", shortName: "AU BANK", count: 980, type: "Private", tagColor: "#ea580c" },
];
