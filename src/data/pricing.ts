export interface PricingPlan {
  id: string;
  name: string;
  duration: string;
  price: number;
  originalPrice?: number;
  discountBadge?: string;
  popular?: boolean;
  features: string[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "plan-3-month",
    name: "3 Month Plan",
    duration: "3 Month",
    price: 2500,
    features: [
      "Refund on 1st week Cancellation",
      "GST included",
      "3 Month premium access",
      "Auction Document / Notice Download",
      "Auction History & Past Reserve Rates",
      "Daily mobile notification (WhatsApp & SMS)",
      "Daily email alert",
      "Multiple city email alert",
      "Email support (findindiaauction@gmail.com)"
    ]
  },
  {
    id: "plan-6-month",
    name: "6 Month Plan",
    duration: "6 Month",
    price: 3500,
    originalPrice: 5000,
    discountBadge: "Save 30%",
    features: [
      "Save 30% Festive Discount",
      "GST included",
      "6 Month premium access",
      "Auction Document / Notice Download",
      "Auction History & Past Reserve Rates",
      "Daily mobile notification (WhatsApp & SMS)",
      "Daily email alert",
      "Multiple city email alert",
      "Priority Email & Telephonic support",
      "Relationship Manager assistance"
    ]
  },
  {
    id: "plan-1-year",
    name: "1 Year Plan",
    duration: "1 Year",
    price: 5000,
    originalPrice: 10000,
    discountBadge: "Save 50%",
    popular: true,
    features: [
      "Save 50% Best Value Offer",
      "GST included",
      "1 Year premium access",
      "Auction Document / Notice Download",
      "Auction History & Past Reserve Rates",
      "Daily mobile notification (WhatsApp & SMS)",
      "Daily email alert",
      "Multiple city email alert",
      "Dedicated Auction Advisor direct line",
      "Priority Legal Title Guidance & CERSAI check assistance"
    ]
  }
];
