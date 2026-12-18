"use client";

import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SearchHero from "@/components/SearchHero";
import BankTabsSection from "@/components/BankTabsSection";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-1">
        {/* Exact Hero Section matching findauction.in */}
        <SearchHero />

        {/* Exact Tabs & City Listings Directory matching findauction.in */}
        <BankTabsSection />
      </main>

      <Footer />
    </div>
  );
}
