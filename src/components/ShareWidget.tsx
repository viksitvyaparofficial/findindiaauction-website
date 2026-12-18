"use client";

import React, { useState } from "react";
import { MessageSquare, Share2, Mail, Check, Copy } from "lucide-react";

export default function ShareWidget() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const shareText = encodeURIComponent(
    "Check out verified bank auction properties on FIND INDIA AUCTION - 20% to 40% below market value!"
  );

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
      <div className="bg-[#141b36] text-white px-4 py-2 font-bold text-xs uppercase tracking-wider flex items-center justify-between">
        <span className="flex items-center gap-1.5">
          <Share2 className="w-3.5 h-3.5 text-[#e5252a]" />
          Share Auctions
        </span>
        <button
          onClick={handleCopy}
          className="text-[10px] text-slate-300 hover:text-white flex items-center gap-1 cursor-pointer"
        >
          {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
          {copied ? "Copied!" : "Copy Link"}
        </button>
      </div>

      <div className="p-4">
        <div className="grid grid-cols-4 gap-2 text-center">
          {/* WhatsApp */}
          <a
            href={`https://api.whatsapp.com/send?text=${shareText}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on WhatsApp"
            className="flex items-center justify-center p-2.5 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white transition border border-emerald-100"
          >
            <MessageSquare className="w-4 h-4" />
          </a>

          {/* Facebook */}
          <a
            href="https://www.facebook.com/sharer/sharer.php"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on Facebook"
            className="flex items-center justify-center p-2.5 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition border border-blue-100 font-bold text-sm"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </a>

          {/* Twitter / X */}
          <a
            href={`https://twitter.com/intent/tweet?text=${shareText}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on Twitter"
            className="flex items-center justify-center p-2.5 rounded-lg bg-slate-50 text-slate-800 hover:bg-slate-900 hover:text-white transition border border-slate-200 font-bold"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>

          {/* Email */}
          <a
            href={`mailto:?subject=Bank Auction Properties on Find India Auction&body=${shareText}`}
            aria-label="Share by Email"
            className="flex items-center justify-center p-2.5 rounded-lg bg-rose-50 text-rose-600 hover:bg-[#e5252a] hover:text-white transition border border-rose-100"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
