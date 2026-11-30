"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { MemberDetail, Role } from "@/contracts/member";
import { Briefcase, ExternalLink, Mail, X } from "lucide-react";

function GithubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedinIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  );
}

interface MemberDetailModalProps {
  member: MemberDetail | null;
  isOpen: boolean;
  onClose: () => void;
  isLoading?: boolean;
}

const roleBadgeColors: Record<Role, { bg: string; text: string; border: string }> = {
  PM: { bg: "bg-purple-500/10", text: "text-purple-300", border: "border-purple-500/30" },
  BA: { bg: "bg-emerald-500/10", text: "text-emerald-300", border: "border-emerald-500/30" },
  FE: { bg: "bg-sky-500/10", text: "text-sky-300", border: "border-sky-500/30" },
  BE: { bg: "bg-amber-500/10", text: "text-amber-300", border: "border-amber-500/30" },
};

export function MemberDetailModal({ member, isOpen, onClose, isLoading }: MemberDetailModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-slate-900 border border-slate-700/80 rounded-3xl p-6 sm:p-8 shadow-2xl text-slate-100 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          aria-label="Đóng"
        >
          <X className="w-5 h-5" />
        </button>

        {isLoading || !member ? (
          <div className="py-20 flex flex-col items-center justify-center space-y-3">
            <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-sm text-slate-400">Đang tải hồ sơ chi tiết...</p>
          </div>
        ) : (
          <>
            {/* Header: Avatar, Name, Role */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 pt-2">
              <div className="relative w-24 h-24 rounded-2xl overflow-hidden border-2 border-indigo-500/40 shrink-0">
                <Image
                  src={member.avatarUrl}
                  alt={member.name}
                  fill
                  className="object-cover"
                  sizes="96px"
                  unoptimized
                />
              </div>

              <div className="space-y-1.5 text-center sm:text-left flex-1">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <h2 className="text-2xl font-bold text-white">{member.name}</h2>
                  <span
                    className={`px-3 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider border ${
                      roleBadgeColors[member.role].bg
                    } ${roleBadgeColors[member.role].text} ${roleBadgeColors[member.role].border}`}
                  >
                    {member.role}
                  </span>
                </div>
                <p className="text-indigo-300 font-medium text-sm">{member.roleTitle}</p>
                <p className="text-slate-300 text-sm leading-relaxed pt-1">{member.bio}</p>
              </div>
            </div>

            {/* Experience Section */}
            <div className="space-y-2 pt-2 border-t border-slate-800">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Kinh nghiệm & Chuyên môn
              </h3>
              <p className="text-sm text-slate-200 leading-relaxed bg-slate-800/40 p-4 rounded-xl border border-slate-800">
                {member.experience}
              </p>
            </div>

            {/* Featured Projects */}
            {member.featuredProjects && member.featuredProjects.length > 0 && (
              <div className="space-y-3 pt-2 border-t border-slate-800">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Briefcase className="w-4 h-4 text-indigo-400" />
                  <span>Dự án tiêu biểu</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {member.featuredProjects.map((p) => (
                    <div
                      key={p.name}
                      className="p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/60 space-y-1"
                    >
                      <h4 className="font-semibold text-white text-sm">{p.name}</h4>
                      <p className="text-xs text-indigo-400 font-medium">{p.role}</p>
                      <p className="text-xs text-slate-300 line-clamp-2">{p.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Skills Tags */}
            <div className="space-y-2 pt-2 border-t border-slate-800">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Kỹ năng chuyên môn
              </h3>
              <div className="flex flex-wrap gap-2">
                {member.skills.map((s) => (
                  <span
                    key={s}
                    className="px-3 py-1 text-xs rounded-lg bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 font-medium"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Contact Links */}
            <div className="space-y-2 pt-2 border-t border-slate-800">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Liên hệ hợp tác
              </h3>
              <div className="flex flex-wrap gap-3 pt-1">
                {member.contactLinks.email && (
                  <a
                    href={`mailto:${member.contactLinks.email}`}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>{member.contactLinks.email}</span>
                  </a>
                )}
                {member.contactLinks.linkedin && (
                  <a
                    href={member.contactLinks.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-colors"
                  >
                    <LinkedinIcon className="w-4 h-4 text-sky-400" />
                    <span>LinkedIn</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                {member.contactLinks.github && (
                  <a
                    href={member.contactLinks.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-colors"
                  >
                    <GithubIcon className="w-4 h-4 text-slate-300" />
                    <span>GitHub</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
