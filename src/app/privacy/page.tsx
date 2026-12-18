"use client";

import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ShieldCheck, Lock } from "lucide-react";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-12 shadow-xs space-y-6 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <div className="border-b border-slate-100 pb-4">
            <span className="text-[11px] font-bold uppercase text-[#e5252a] tracking-wider">
              PRIVACY POLICY
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
              Privacy Policy of Find India Auction
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Last Updated: November 2026 &bull; Data Protection &amp; Confidentiality
            </p>
          </div>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">1. Introduction</h2>
            <p>
              FIND INDIA AUCTION (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;) operates the website and related mobile services. 
              We are dedicated to safeguarding the privacy and personal information of our users, bidders, and subscribers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">2. Information We Collect</h2>
            <p>When you register, submit an inquiry, or subscribe to premium alerts, we may collect:</p>
            <ul className="list-disc list-inside space-y-1 pl-2">
              <li>Contact details: Full Name, Email Address, Mobile Phone Number, City.</li>
              <li>Preferences: Preferred auction categories, budget brackets, and target geographic cities/districts.</li>
              <li>Technical details: IP address, browser type, and operating system for security and anti-fraud monitoring.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">3. How We Use Your Information</h2>
            <p>Your information is used strictly to:</p>
            <ul className="list-disc list-inside space-y-1 pl-2">
              <li>Deliver daily auction alerts and notifications via SMS, WhatsApp, and email based on your subscribed city preferences.</li>
              <li>Provide customer support and respond to property inquiries submitted to our team.</li>
              <li>Process premium subscription payments and issue GST invoices.</li>
              <li>Prevent unauthorized scraping, misuse, or fraudulent abuse of the platform.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">4. Data Security &amp; Sharing</h2>
            <p>
              We implement industry-standard encryption and security protocols to safeguard your personal data. 
              <strong> We do NOT sell, rent, or trade your personal contact details to third-party telemarketers or external advertisers.</strong>
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">5. Cookies &amp; Tracking</h2>
            <p>
              We use functional cookies to remember your login session, save your shortlisted bank auctions, and improve your browsing experience. 
              You may modify your browser settings to decline cookies at any time.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">6. Contact Our Grievance Officer</h2>
            <p>
              For questions regarding this privacy policy or to request deletion of your account and data, please contact:
            </p>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs">
              <strong>Find India Auction / Privacy Officer</strong><br />
              FIND INDIA AUCTION<br />
              Email: <strong>findindiaauction@gmail.com</strong><br />
              Phone: <strong>+91-9540259535 / +91-9718929595</strong>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
