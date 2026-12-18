"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { User, Mail, Phone, MapPin, Calendar } from "lucide-react";

interface UserProfile {
  name: string;
  email: string;
  phone: string;
  city?: string;
  createdAt?: string;
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    const match = document.cookie
      .split("; ")
      .find((row) => row.startsWith("fia_user_profile="));
    if (match) {
      try {
        setProfile(JSON.parse(decodeURIComponent(match.split("=")[1])));
      } catch {
        setProfile(null);
      }
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-10">
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 sm:p-8">
          <h1 className="text-2xl font-bold text-[#141b36] mb-1">My Profile</h1>
          <p className="text-sm text-slate-500 mb-6">
            Your registered Find India Auction account details
          </p>

          {!profile ? (
            <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-3">
              <p className="text-sm text-slate-600">
                You are not signed in or no profile was found.
              </p>
              <Link
                href="/register"
                className="inline-block px-5 py-2.5 rounded-lg bg-[#e5252a] text-white text-sm font-semibold"
              >
                Create Account
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                <User className="w-5 h-5 text-[#e5252a]" />
                <div>
                  <div className="text-xs text-slate-500">Full Name</div>
                  <div className="text-sm font-semibold text-slate-900">{profile.name}</div>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#e5252a]" />
                <div>
                  <div className="text-xs text-slate-500">Email Address</div>
                  <div className="text-sm font-semibold text-slate-900">{profile.email}</div>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#e5252a]" />
                <div>
                  <div className="text-xs text-slate-500">Mobile Number</div>
                  <div className="text-sm font-semibold text-slate-900">+91 {profile.phone}</div>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                <MapPin className="w-5 h-5 text-[#e5252a]" />
                <div>
                  <div className="text-xs text-slate-500">City</div>
                  <div className="text-sm font-semibold text-slate-900">
                    {profile.city || "India"}
                  </div>
                </div>
              </div>
              {profile.createdAt && (
                <div className="sm:col-span-2 p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-[#e5252a]" />
                  <div>
                    <div className="text-xs text-slate-500">Member Since</div>
                    <div className="text-sm font-semibold text-slate-900">
                      {new Date(profile.createdAt).toLocaleDateString("en-IN")}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
