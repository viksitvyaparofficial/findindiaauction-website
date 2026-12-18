export interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  type: "Full Time" | "Part Time" | "Remote" | "Hybrid";
  experience: string;
  requirements: string[];
  responsibilities: string[];
  featured?: boolean;
}

export const CAREERS_DATA: JobOpening[] = [
  {
    id: "job-sales-support-mgr",
    title: "Sales Support Executive / Manager",
    department: "Auction Property Sales",
    location: "Mumbai (Office)",
    type: "Full Time",
    experience: "Min. 1 Year",
    requirements: [
      "Good Communication Skills (English & Hindi, Marathi is an advantage)",
      "Prior experience in real estate sales, banking, loan recovery, or auction advisory",
      "Proficiency with CRM software and MS Excel",
      "Client management and negotiation expertise"
    ],
    responsibilities: [
      "Manage incoming investor inquiries for bank auction properties across India",
      "Coordinate with prospective bidders on EMD submission and auction procedure",
      "Liaise with bank authorised officers and property inspection teams",
      "Facilitate end-to-end deal closures and subscription upgrades"
    ],
    featured: true
  },
  {
    id: "job-field-exec",
    title: "Auction Property Field Verification Executive",
    department: "Field Operations & Due Diligence",
    location: "Delhi NCR / Mumbai / Bangalore",
    type: "Full Time",
    experience: "1 - 3 Years",
    requirements: [
      "Two-wheeler mandatory with valid driving licence",
      "Knowledge of local land records, municipal boundaries, and physical verification",
      "Ability to take clear photos/videos of auction properties and gather neighborhood feedback"
    ],
    responsibilities: [
      "Physically inspect auctioned properties before public auction date",
      "Verify possession status (Physical vs Symbolic) and occupancy check",
      "Upload ground intelligence reports onto the Find India Auction platform"
    ]
  },
  {
    id: "job-legal-advisor",
    title: "SARFAESI Legal Associate / Title Search Expert",
    department: "Legal & Compliance",
    location: "New Delhi / Remote",
    type: "Full Time",
    experience: "2 - 5 Years",
    requirements: [
      "Degree in Law (LL.B / LL.M)",
      "Strong understanding of SARFAESI Act 2002, DRT processes, CERSAI, and property encumbrance checks",
      "Experience vetting bank auction sale notices and title deeds"
    ],
    responsibilities: [
      "Analyze auction notices published under Section 13(2) & 13(4) of SARFAESI Act",
      "Provide title clearance summaries and risk assessment for premium subscribers",
      "Assist winning bidders with Sale Certificate issuance and sub-registrar registration"
    ]
  },
  {
    id: "job-customer-success",
    title: "Customer Success & Subscription Advisor",
    department: "Client Services",
    location: "Remote / Hybrid",
    type: "Full Time",
    experience: "Freshers to 2 Years",
    requirements: [
      "Warm telephone manners and persuasive communication",
      "Quick learner regarding property auction portals and digital subscriptions",
      "Comfortable handling calls and WhatsApp queries"
    ],
    responsibilities: [
      "Onboard new subscribers to the 3-Month, 6-Month, and 1-Year premium plans",
      "Configure automated daily email and WhatsApp alerts for client's preferred cities",
      "Resolve customer support tickets via findindiaauction@gmail.com and phone"
    ]
  }
];
