"use client";

import React, { useEffect, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SearchHero from "@/components/SearchHero";
import BankTabsSection from "@/components/BankTabsSection";
import { fetchPublishedCmsSection, CmsSectionData } from "@/lib/cms";

export default function HomePage() {
  const [announcement, setAnnouncement] = useState<CmsSectionData | null>(null);

  useEffect(() => {
    fetchPublishedCmsSection("announcements").then(setAnnouncement);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      {announcement?.title && (
        <div className="bg-[#e5252a] text-white text-xs text-center py-2 px-4">
          <span className="font-semibold">{announcement.title}</span>
          {announcement.subtitle ? ` — ${announcement.subtitle}` : ""}
        </div>
      )}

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
