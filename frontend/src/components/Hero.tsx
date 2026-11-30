"use client";

import React from "react";
import { ArrowDown, Mail, Sparkles, Users } from "lucide-react";

export function Hero() {
  const scrollToMembers = () => {
    const el = document.getElementById("team-members");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-900 text-white py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -top-10 right-10 w-72 h-72 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />

      <div className="relative max-w-5xl mx-auto text-center space-y-8">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-400/30 text-indigo-300 text-sm font-medium backdrop-blur-sm">
          <Sparkles className="w-4 h-4 text-indigo-400" />
          <span>Đội ngũ Công nghệ & AI Thực chiến 2026</span>
        </div>

        {/* Title & Slogan */}
        <div className="space-y-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-indigo-100 to-indigo-300">
            Kiến tạo Giải pháp Số Chuẩn Mực
          </h1>
          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-slate-300 font-normal leading-relaxed">
            Hợp lực từ 4 mảnh ghép cốt lõi: <strong>Product Manager (PM)</strong>, <strong>Business Analyst (BA)</strong>, <strong>Frontend (FE)</strong> và <strong>Backend (BE)</strong> — đồng hành biến ý tưởng thành sản phẩm thực tế, chất lượng cao.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={scrollToMembers}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-all shadow-lg shadow-indigo-500/25 active:scale-95"
          >
            <Users className="w-5 h-5" />
            <span>Khám phá Đội ngũ</span>
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </button>

          <a
            href="mailto:nguyenngocanh066206@gmail.com"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-semibold transition-all hover:border-slate-600 active:scale-95"
          >
            <Mail className="w-5 h-5 text-indigo-400" />
            <span>Liên hệ hợp tác</span>
          </a>
        </div>
      </div>
    </section>
  );
}
