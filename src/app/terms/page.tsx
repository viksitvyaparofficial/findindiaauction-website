"use client";

import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ShieldCheck, FileText } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-12 shadow-xs space-y-6 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <div className="border-b border-slate-100 pb-4">
            <span className="text-[11px] font-bold uppercase text-[#e5252a] tracking-wider">
              LEGAL TERMS &amp; CONDITIONS
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
              Terms &amp; Conditions of Find India Auction
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Effective Date: November 2026 &bull; Managed by Find India Auction
            </p>
          </div>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">1. Acceptance of Terms</h2>
            <p>
              By accessing, browsing, or subscribing to <strong>FIND INDIA AUCTION</strong> (&quot;the Platform&quot;, &quot;we&quot;, &quot;us&quot;),
              accessible via web and mobile interfaces, you agree to comply with and be bound by these Terms and Conditions.
              If you do not agree to these terms, please refrain from using our services.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">2. Nature of Information &amp; Aggregation</h2>
            <p>
              FIND INDIA AUCTION is an independent digital information aggregator. We aggregate publicly published bank auction notices,
              SARFAESI e-auction sale schedules, DRT notices, and related assets from various national and vernacular print newspapers,
              official e-auction portals (such as e-Bikray, MSTC, C1 India), and public tenders issued by scheduled banks and financial institutions.
            </p>
            <p>
              FIND INDIA AUCTION is not a real estate broker, auctioneer, or legal representative of any bank. We do not own any listed auction
              properties or conduct the final financial transactions.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">3. Independent Due Diligence by Bidders</h2>
            <p>
              While we exercise reasonable care to ensure accuracy in reserve prices, property descriptions, and Authorised Officer contact details,
              <strong> prospective bidders are strictly advised to:</strong>
            </p>
            <ul className="list-disc list-inside space-y-1 pl-2">
              <li>Physically inspect the property premises on the designated inspection date.</li>
              <li>Verify the title deeds, encumbrance certificates (EC for 30 years), and statutory dues (property tax, electricity, society arrears) directly with the lending bank&apos;s Authorised Officer.</li>
              <li>Carefully review the original bank sale notice published under the SARFAESI Act, 2002.</li>
              <li>Check whether possession is classified as Physical Possession or Symbolic Possession.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">4. Subscriptions, Payments &amp; 1st Week Refund Policy</h2>
            <p>
              Premium subscriptions (3-Month, 6-Month, 1-Year plans) provide access to downloadable auction notices, borrower details,
              past reserve price history, and automated mobile/email alerts.
            </p>
            <p>
              <strong>1st Week Refund Policy:</strong> If you are not satisfied with our subscription service, you are entitled to a 100% full refund
              upon submitting a cancellation request within the first 7 calendar days of purchase by emailing
              <strong>findindiaauction@gmail.com</strong> or contacting <strong>WhatsApp Support</strong>.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">5. Limitation of Liability</h2>
            <p>
              FIND INDIA AUCTION shall not be held liable for any direct, indirect, incidental, or consequential losses
              resulting from cancelled auctions, changes in reserve prices made by banks, outcome of bidding, or title disputes arising between
              the winning bidder and the borrower or third parties.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">6. Governing Law &amp; Jurisdiction</h2>
            <p>
              These terms are governed by the laws of India. Any disputes arising under these Terms shall be subject to the exclusive
              jurisdiction of the courts in Delhi / Mumbai, India.
            </p>
          </section>

          <div className="pt-6 border-t border-slate-100 text-xs text-slate-500">
            For any legal or compliance queries, please contact: <strong>findindiaauction@gmail.com</strong> | <strong>WhatsApp Support</strong>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
