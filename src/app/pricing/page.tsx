"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AuthModal from "@/components/AuthModal";
import { PRICING_PLANS, PricingPlan } from "@/data/pricing";
import { Check, ShieldCheck, Phone, Mail, HelpCircle, Sparkles, QrCode } from "lucide-react";

export default function PricingPage() {
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [checkoutModal, setCheckoutModal] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const handleSubscribeClick = (plan: PricingPlan) => {
    setSelectedPlan(plan);
    setCheckoutModal(true);
  };

  const handleConfirmPayment = () => {
    setPaymentSuccess(true);
    setTimeout(() => {
      setPaymentSuccess(false);
      setCheckoutModal(false);
    }, 2500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header Section matching reference screenshot 4 */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-100 text-[#e5252a] rounded-full text-xs font-bold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>FESTIVE SAVINGS ACTIVE</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Diwali offer till 15th Nov
          </h1>

          <p className="mt-3 text-xs sm:text-sm text-slate-500">
            For any query or issue related payment please{" "}
            <Link href="/contact" className="text-[#e5252a] font-semibold underline">
              contact support
            </Link>{" "}
            or email{" "}
            <a href="mailto:findindiaauction@gmail.com" className="text-[#e5252a] font-semibold underline">
              findindiaauction@gmail.com
            </a>{" "}
            / Call: <strong>WhatsApp Support</strong>
          </p>
        </div>

        {/* 3 Pricing Cards matching reference screenshot 4 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`relative bg-white rounded-2xl border transition-all duration-200 p-8 flex flex-col justify-between text-center ${
                plan.popular
                  ? "border-2 border-[#141b36] shadow-xl md:-translate-y-2"
                  : "border-slate-200 shadow-sm hover:shadow-md"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#141b36] text-white text-[11px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
                  MOST POPULAR
                </div>
              )}

              <div>
                {/* Duration Title */}
                <h3 className="text-xl font-bold text-slate-900 mb-4">
                  {plan.duration}
                </h3>

                {/* Price Display */}
                <div className="mb-4">
                  <div className="text-4xl sm:text-5xl font-black text-[#0284c7] tracking-tight">
                    <span className="text-2xl mr-1 font-bold">â‚¹</span>
                    {plan.price}
                  </div>

                  {plan.originalPrice && (
                    <div className="text-lg text-slate-400 line-through font-medium mt-1">
                      {plan.originalPrice}
                    </div>
                  )}

                  {plan.discountBadge && (
                    <div className="text-xs font-bold text-slate-700 mt-1 uppercase tracking-wide">
                      {plan.discountBadge}
                    </div>
                  )}
                </div>

                {/* Feature List matching screenshot */}
                <div className="border-t border-slate-100 pt-6 space-y-3 text-xs sm:text-sm text-slate-600">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="leading-snug py-1">
                      {feature}
                    </div>
                  ))}
                </div>
              </div>

              {/* Login to Subscribe CTA button */}
              <div className="mt-8 pt-6 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => handleSubscribeClick(plan)}
                  className="w-full py-3 px-4 bg-[#141b36] hover:bg-[#e5252a] text-white text-xs sm:text-sm font-black tracking-wider uppercase rounded-xl shadow-md transition-colors cursor-pointer"
                >
                  LOGIN TO SUBSCRIBE
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Google Play & App Banner */}
        <div className="mt-16 text-center max-w-md mx-auto">
          <div className="inline-block bg-black text-white px-5 py-2.5 rounded-xl border border-slate-800 shadow-md hover:scale-105 transition cursor-pointer">
            <div className="flex items-center gap-3 text-left">
              <div className="w-6 h-6 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current text-emerald-400">
                  <path d="M3.609 1.814L13.793 12 3.61 22.186a2.03 2.03 0 0 1-.225-.97V2.784c0-.36.08-.693.224-.97zm11.236 11.237l2.25 2.25-11.83 6.83 9.58-9.08zm2.956-1.706l2.87 1.657a1.01 1.01 0 0 1 0 1.75l-2.87 1.658-2.39-2.39 2.39-2.675zm-2.956-1.706l-9.58-9.08 11.83 6.83-2.25 2.25z" />
                </svg>
              </div>
              <div>
                <span className="text-[9px] uppercase tracking-wider block text-slate-400">GET IT ON</span>
                <span className="text-sm font-bold tracking-wide">Google Play</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 mt-6 text-slate-500 text-xs">
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 font-medium">Twitter</a>
            <span>â€¢</span>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 font-medium">Facebook</a>
            <span>â€¢</span>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 font-medium">LinkedIn</a>
          </div>
        </div>

        {/* Membership Guarantee Section */}
        <div className="mt-16 bg-slate-50 rounded-2xl p-8 border border-slate-200 max-w-4xl mx-auto">
          <div className="flex items-start gap-4">
            <ShieldCheck className="w-8 h-8 text-emerald-600 shrink-0 mt-1" />
            <div>
              <h4 className="text-base font-bold text-slate-900">
                1st Week 100% Refund Guarantee
              </h4>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                We are committed to delivering the most reliable and exhaustive bank auction property notices in India. 
                If you are unsatisfied for any reason within the first 7 days of subscribing, simply email findindiaauction@gmail.com 
                or call our support team at WhatsApp Support for an immediate full refund.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Checkout Modal */}
      {checkoutModal && selectedPlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">
                Subscribe to {selectedPlan.name}
              </h3>
              <button
                onClick={() => setCheckoutModal(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                âœ•
              </button>
            </div>

            {paymentSuccess ? (
              <div className="text-center py-8 space-y-3">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-2xl font-bold">
                  âœ“
                </div>
                <h4 className="text-lg font-bold text-slate-900">Subscription Confirmed!</h4>
                <p className="text-xs text-slate-600">
                  Welcome to Find India Auction Premium. Your account has been activated.
                </p>
              </div>
            ) : (
              <div className="space-y-4 pt-4">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-semibold text-slate-500 block">Plan:</span>
                    <strong className="text-slate-900">{selectedPlan.duration} Premium</strong>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-semibold text-slate-500 block">Total Amount:</span>
                    <strong className="text-lg font-extrabold text-[#0284c7]">â‚¹ {selectedPlan.price}</strong>
                    <span className="text-[10px] text-slate-400 block">(GST Included)</span>
                  </div>
                </div>

                <div className="text-center p-4 bg-slate-50 rounded-xl border border-dashed border-slate-300">
                  <div className="w-32 h-32 bg-white p-2 mx-auto rounded-lg border border-slate-200 flex flex-col items-center justify-center">
                    <QrCode className="w-24 h-24 text-slate-800" />
                    <span className="text-[9px] text-slate-500 mt-1">Scan via UPI</span>
                  </div>
                  <p className="text-xs font-bold text-slate-800 mt-2">
                    UPI ID: <span className="text-[#e5252a]">findindiaauction@upi</span>
                  </p>
                  <p className="text-[11px] text-slate-500">GPay â€¢ PhonePe â€¢ Paytm â€¢ BHIM â€¢ Net Banking</p>
                </div>

                <div className="text-xs text-slate-500 bg-amber-50 p-3 rounded-lg border border-amber-200">
                  For immediate activation assistance, contact our support team at <strong>WhatsApp Support</strong>.
                </div>

                <button
                  onClick={handleConfirmPayment}
                  className="w-full py-3 bg-[#e5252a] hover:bg-[#cc1f24] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition"
                >
                  Confirm &amp; Activate Plan (Demo)
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Global Auth Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        defaultMode="login"
      />

      <Footer />
    </div>
  );
}
