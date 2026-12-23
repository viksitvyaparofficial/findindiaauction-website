"use client";

import React, { useState } from "react";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Phone, Mail, MapPin, ShieldCheck, CheckCircle2, Send, Clock, MessageSquare, ExternalLink } from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState("Buyer Inquiry");
  const [city, setCity] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "https://findindiaauction-backend.onrender.com";
    await fetch(`${backendUrl}/api/leads`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        email,
        mobile: phone,
        phone,
        propertyTitle: category,
        city,
        message,
        status: "NEW",
      }),
    }).catch(() => {});
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setName("");
      setEmail("");
      setPhone("");
      setCity("");
      setMessage("");
    }, 4000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-[#141b36] text-white py-16 px-4 sm:px-6 lg:px-8 border-b-4 border-[#e5252a]">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-xs font-black uppercase text-[#e5252a] tracking-wider bg-white/10 px-3 py-1 rounded-full">
              CONTACT &amp; SUPPORT
            </span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight uppercase mt-3">
              Get in Touch with Find India Auction
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Have questions about a property auction, EMD procedure, or subscription? 
              Reach out directly to our leadership and client support team.
            </p>
          </div>
        </section>

        {/* Contact Info Cards & Form Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 -mt-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Col: Contact Details Cards */}
            <div className="space-y-6">
              {/* Primary Leadership Card */}
              <div className="bg-white rounded-2xl border-2 border-[#e5252a] p-6 shadow-md">
                <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                  <div className="w-12 h-12 bg-white rounded-xl p-1 border border-slate-200 flex items-center justify-center">
                    <Image
                      src="/images/logo.png"
                      alt="FIA Logo"
                      width={44}
                      height={44}
                      className="object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-slate-900 uppercase">
                      Auction Support Team
                    </h3>
                    <p className="text-xs font-bold text-[#e5252a]">
                      Founder &amp; Managing Director
                    </p>
                  </div>
                </div>

                <div className="space-y-4 pt-4 text-xs sm:text-sm">

                  <div>
                    <span className="text-[11px] font-bold uppercase text-slate-400 block">CONTACT &amp; FEEDBACK</span>
                    <p className="text-slate-600 text-xs">Contact our support staff</p>
                    <a href="mailto:hello@findindiaauction.com" className="font-bold text-[#e5252a] hover:underline block">
                      hello@findindiaauction.com
                    </a>
                  </div>

                  <div>
                    <span className="text-[11px] font-bold uppercase text-slate-400 block">LIST PROPERTIES</span>
                    <p className="text-slate-600 text-xs">For bank &amp; financial services</p>
                    <a href="mailto:admin@findindiaauction.com" className="font-bold text-[#e5252a] hover:underline block">
                      admin@findindiaauction.com
                    </a>
                  </div>

                  <div>
                    <span className="text-[11px] font-bold uppercase text-slate-400 block">SALES</span>
                    <p className="text-slate-600 text-xs">For promotion and business</p>
                    <a href="mailto:sales@findindiaauction.com" className="font-bold text-[#e5252a] hover:underline block">
                      sales@findindiaauction.com
                    </a>
                  </div>

                  <div>
                    <span className="text-[11px] font-bold uppercase text-slate-400 block">SERVICE COVERAGE</span>
                    <p className="text-slate-700 font-medium">
                      Bank Auction Property All Category &amp; All State (Pan India)
                    </p>
                  </div>

                  <div>
                    <span className="text-[11px] font-bold uppercase text-slate-400 block">HOURS OF OPERATION</span>
                    <p className="text-slate-700 font-medium">
                      Monday to Saturday: 9:30 AM &ndash; 7:30 PM IST
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <a
                    href="https://wa.me/919540259535?text=Hello%20Find%20India%20Auction,%20I%20have%20an%20inquiry%20regarding%20bank%20auctions"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition flex items-center justify-center gap-2 shadow-sm"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Chat on WhatsApp</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* National Head Office Card */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
                <h4 className="text-xs font-black uppercase text-slate-900 tracking-wider flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#e5252a]" />
                  Corporate Address
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  <strong>FIND INDIA AUCTION</strong><br />
                  Corporate Hub: New Delhi / Mumbai, India<br />
                  Foreclosure Aggregation &amp; Bidding Operations across 110+ Districts
                </p>
              </div>
            </div>

            {/* Right 2 Cols: Interactive Contact Form */}
            <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
              <div className="border-b border-slate-100 pb-4 mb-6">
                <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">
                  Send Us an Inquiry
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Fill in your requirements and our team will get in touch with auction details within 24 hours.
                </p>
              </div>

              {submitted ? (
                <div className="py-12 text-center space-y-3">
                  <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto animate-bounce" />
                  <h3 className="text-xl font-bold text-slate-900">Message Delivered!</h3>
                  <p className="text-xs text-slate-600 max-w-md mx-auto">
                    Thank you, {name || "valued bidder"}. Your inquiry has been forwarded to our auction helpdesk at findindiaauction@gmail.com.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 text-xs sm:text-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-slate-700 uppercase text-[11px] mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Rajesh Kumar"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#e5252a] text-slate-900"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 uppercase text-[11px] mb-1.5">
                        Mobile Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. 9876543210"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#e5252a] text-slate-900"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-slate-700 uppercase text-[11px] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#e5252a] text-slate-900"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 uppercase text-[11px] mb-1.5">
                        City / Target Location
                      </label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="e.g. Mumbai, Surat, Delhi"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#e5252a] text-slate-900"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 uppercase text-[11px] mb-1.5">
                      Query Type
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#e5252a] text-slate-800"
                    >
                      <option value="Buyer Inquiry">Buyer Inquiry - Looking to purchase property/car</option>
                      <option value="EMD / Bidding Guidance">EMD / Bidding Guidance</option>
                      <option value="Subscription / Payment Support">Subscription / Payment Support</option>
                      <option value="Job / Career Application">Job / Career Application</option>
                      <option value="Bank / Authorised Officer Listing">Bank / Authorised Officer Listing</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 uppercase text-[11px] mb-1.5">
                      Your Message / Specific Requirements *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Please specify property type, preferred area, budget, or any specific auction ID you need assistance with..."
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#e5252a] text-slate-900"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-3 bg-[#e5252a] hover:bg-[#cc1f24] text-white text-xs sm:text-sm font-black uppercase tracking-wider rounded-xl shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Inquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
