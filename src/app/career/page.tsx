"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CAREERS_DATA, JobOpening } from "@/data/careers";
import { 
  Briefcase, 
  MapPin, 
  Clock, 
  Award, 
  CheckCircle2, 
  Send, 
  Upload, 
  Phone, 
  Mail,
  ChevronRight,
  Sparkles
} from "lucide-react";

export default function CareerPage() {
  const [selectedJob, setSelectedJob] = useState<JobOpening | null>(null);
  const [applicationModal, setApplicationModal] = useState(false);
  const [applicantName, setApplicantName] = useState("");
  const [applicantEmail, setApplicantEmail] = useState("");
  const [applicantPhone, setApplicantPhone] = useState("");
  const [experience, setExperience] = useState("");
  const [coverNote, setCoverNote] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleApply = (job: JobOpening) => {
    setSelectedJob(job);
    setApplicationModal(true);
    setSubmitted(false);
  };

  const handleSubmitApplication = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setApplicationModal(false);
    }, 2500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />

      <main className="flex-1">
        {/* Hero Banner */}
        <section className="bg-[#141b36] text-white py-16 px-4 sm:px-6 lg:px-8 border-b-4 border-[#e5252a]">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#e5252a] text-white rounded-full text-xs font-black tracking-wider uppercase mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              CAREERS AT FIND INDIA AUCTION
            </span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight uppercase">
              Join India&apos;s Leading Bank Foreclosure Platform
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Build your career in India&apos;s fastest growing distressed real estate and bank asset auction technology company. 
              Work with top banking institutions and high net-worth property investors across the nation.
            </p>
          </div>
        </section>

        {/* Featured Opening Banner matching Reference Screenshot 2 */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
          <div className="bg-white rounded-2xl border-2 border-[#e5252a] p-6 sm:p-8 shadow-xl">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <div className="inline-block bg-[#141b36] text-white text-[11px] font-black uppercase px-3 py-1 rounded-md mb-2">
                  HOT OPENING &mdash; URGENT REQUIREMENT
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight uppercase">
                  SALES SUPPORT EXECUTIVE / MANAGER
                </h2>
                <p className="text-sm font-bold text-[#e5252a] mt-0.5">
                  AUCTION PROPERTY SALES &bull; MUMBAI (OFFICE)
                </p>
                <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-slate-600">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4 text-slate-400" /> Mumbai (Headquarters)
                  </span>
                  <span>&bull;</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4 text-slate-400" /> Full Time
                  </span>
                  <span>&bull;</span>
                  <span className="flex items-center gap-1">
                    <Award className="w-4 h-4 text-slate-400" /> Min. 1 Year Experience
                  </span>
                  <span>&bull;</span>
                  <span className="font-semibold text-slate-800">
                    Good Communication Preferred
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleApply(CAREERS_DATA[0])}
                className="px-8 py-3.5 bg-[#e5252a] hover:bg-[#cc1f24] text-white text-sm font-black uppercase tracking-wider rounded-xl shadow-lg transition duration-150 cursor-pointer shrink-0"
              >
                APPLY FOR THIS ROLE &rarr;
              </button>
            </div>
          </div>
        </section>

        {/* All Job Openings */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="mb-8 pb-3 border-b border-slate-200">
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 uppercase tracking-tight">
              All Current Openings ({CAREERS_DATA.length})
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Explore open positions across sales, legal compliance, field operations, and customer support
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CAREERS_DATA.map((job) => (
              <div
                key={job.id}
                className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs hover:border-[#141b36] hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded">
                      {job.department}
                    </span>
                    <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100">
                      {job.type}
                    </span>
                  </div>

                  <h4 className="text-lg font-black text-slate-900 tracking-tight">
                    {job.title}
                  </h4>

                  <div className="flex items-center gap-3 text-xs text-slate-500 mt-2">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" /> {job.location}
                    </span>
                    <span>&bull;</span>
                    <span className="flex items-center gap-1">
                      <Briefcase className="w-3.5 h-3.5 text-slate-400" /> {job.experience}
                    </span>
                  </div>

                  {/* Requirements bullet points */}
                  <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                    <span className="font-bold text-slate-800 block text-[11px] uppercase">Requirements:</span>
                    {job.requirements.map((req, idx) => (
                      <div key={idx} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{req}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500">Immediate Joining Available</span>
                  <button
                    type="button"
                    onClick={() => handleApply(job)}
                    className="px-4 py-2 bg-[#141b36] hover:bg-[#e5252a] text-white text-xs font-bold uppercase rounded-lg transition"
                  >
                    Apply Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Work Culture & Benefits */}
        <section className="bg-white py-16 border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-2">
              Why Build Your Career at Find India Auction?
            </h3>
            <p className="text-sm text-slate-600 max-w-xl mx-auto mb-10">
              We reward dedication, hunger for deal closures, and entrepreneurial ownership.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div className="p-6 rounded-xl bg-slate-50 border border-slate-200">
                <h4 className="text-base font-bold text-slate-900 mb-1">
                  Lucrative Incentives &amp; Bonus
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Attractive uncapped performance commissions on high-value auction closures and enterprise subscriptions.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-slate-50 border border-slate-200">
                <h4 className="text-base font-bold text-slate-900 mb-1">
                  Banking &amp; Institutional Network
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Direct engagement with Chief Managers and Recovery Officers of leading Indian public and private banks.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-slate-50 border border-slate-200">
                <h4 className="text-base font-bold text-slate-900 mb-1">
                  Mentorship from Experienced Auction Professionals
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Work directly alongside seasoned real estate leaders with decades of SARFAESI bidding and property acquisition expertise.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Interactive Job Application Modal */}
      {applicationModal && selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-base font-black text-slate-900 uppercase tracking-tight">
                  Apply for: {selectedJob.title}
                </h3>
                <p className="text-xs text-[#e5252a] font-semibold">{selectedJob.location}</p>
              </div>
              <button
                onClick={() => setApplicationModal(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                âœ•
              </button>
            </div>

            {submitted ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto animate-bounce" />
                <h4 className="text-lg font-bold text-slate-900">Application Submitted!</h4>
                <p className="text-xs text-slate-600">
                  Thank you for applying. Our HR and management team will review your profile and reach out within 48 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmitApplication} className="space-y-4 pt-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#e5252a]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={applicantEmail}
                      onChange={(e) => setApplicantEmail(e.target.value)}
                      placeholder="rahul@example.com"
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#e5252a]"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={applicantPhone}
                      onChange={(e) => setApplicantPhone(e.target.value)}
                      placeholder="9540259535"
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#e5252a]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Total Experience *</label>
                  <input
                    type="text"
                    required
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    placeholder="e.g. 2 Years in Real Estate Sales"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#e5252a]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Attach Resume / CV *</label>
                  <div className="border-2 border-dashed border-slate-300 rounded-lg p-4 text-center hover:bg-slate-50 cursor-pointer">
                    <Upload className="w-6 h-6 text-slate-400 mx-auto mb-1" />
                    <span className="text-slate-600 block">Click to upload PDF or DOC (Max 5MB)</span>
                    <span className="text-[10px] text-slate-400">or send to findindiaauction@gmail.com</span>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Brief Note / Why are you a good fit?</label>
                  <textarea
                    rows={3}
                    value={coverNote}
                    onChange={(e) => setCoverNote(e.target.value)}
                    placeholder="Tell us about your background in bank properties, sales, or communication..."
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#e5252a]"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 bg-[#e5252a] hover:bg-[#cc1f24] text-white font-black uppercase tracking-wider rounded-xl shadow-md transition"
                  >
                    Submit Application
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
