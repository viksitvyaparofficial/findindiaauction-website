export interface FaqItem {
  question: string;
  answer: string;
  category: "General" | "Bidding" | "Legal" | "Subscription";
}

export const FAQS_DATA: FaqItem[] = [
  {
    question: "What is a Bank Auction Property?",
    answer: "A bank auction property is a real estate asset or vehicle seized by banks or financial institutions when a borrower defaults on their secured loan. Under the SARFAESI Act, 2002 (Securitisation and Reconstruction of Financial Assets and Enforcement of Security Interest Act), banks are legally empowered to auction such mortgaged properties to recover outstanding dues.",
    category: "General"
  },
  {
    question: "Why are bank auction properties cheaper than market rates?",
    answer: "Banks price auction properties based on a distress valuation (Reserve Price) aiming primarily for quick recovery of their outstanding loan amount rather than making a commercial profit. Consequently, properties are often listed at 20% to 40% below prevalent market values, creating immense investment opportunities for buyers.",
    category: "General"
  },
  {
    question: "What is the difference between Physical Possession and Symbolic Possession?",
    answer: "Physical Possession means the bank has actual, physical control over the locked premises without any occupants or previous owners residing inside. You can immediately take possession upon clearing full payment. Symbolic Possession means the bank has issued legal notice and holds paper possession under Section 13(4), but physical eviction under Section 14 through District Magistrate (DM) order may still be under process. Find India Auction explicitly specifies the possession type for every listed property.",
    category: "Legal"
  },
  {
    question: "What is EMD (Earnest Money Deposit) and is it refundable?",
    answer: "EMD is typically 10% of the reserve price that prospective bidders must deposit via RTGS/NEFT or Demand Draft before participating in the auction. If you do not win the auction, the bank refunds your full EMD amount within 48 to 72 hours without any deduction. If you win, the EMD is adjusted against the final purchase price.",
    category: "Bidding"
  },
  {
    question: "Can I inspect the property before placing a bid?",
    answer: "Yes, every bank auction notice published on Find India Auction provides designated Inspection Dates and Authorised Officer contact details. You can visit the property, inspect its physical condition, check amenities, and verify neighborhood values before submitting your EMD.",
    category: "Bidding"
  },
  {
    question: "Can I get a home loan or commercial loan on a bank auction property?",
    answer: "Yes, most scheduled commercial banks and NBFCs provide home loans on bank auction properties once the sale is confirmed and the bank issues the Sale Certificate. Many buyers take bridge financing or arrange funds for the initial 25% payment, and finance the remainder through sanctioned loans.",
    category: "General"
  },
  {
    question: "How does Find India Auction help buyers?",
    answer: "Find India Auction aggregates daily auction notices published across all Indian newspapers, DRTs, e-Bikray, MSTC, and bank portals in one unified searchable dashboard. We provide verified auction notices, reserve prices, EMD details, borrower records, authorising officer contact numbers, and alerts across 110+ cities.",
    category: "Subscription"
  },
  {
    question: "How do I subscribe to Find India Auction premium alerts?",
    answer: "You can choose from our 3-Month (₹2,500), 6-Month (₹3,500), or 1-Year (₹5,000) plans. You will get instant access to download complete bank notices, past auction history, daily WhatsApp & email alerts tailored to your desired cities and property budget.",
    category: "Subscription"
  }
];
