"use client";

import React from "react";
import Image from "next/image";
import { MemberSummary, Role } from "@/contracts/member";
import { ArrowUpRight } from "lucide-react";

interface MemberCardProps {
  member: MemberSummary;
  onViewDetail: (id: string) => void;
}

const roleBadgeColors: Record<Role, { bg: string; text: string; border: string }> = {
  PM: { bg: "bg-purple-500/10", text: "text-purple-300", border: "border-purple-500/30" },
  BA: { bg: "bg-emerald-500/10", text: "text-emerald-300", border: "border-emerald-500/30" },
  FE: { bg: "bg-sky-500/10", text: "text-sky-300", border: "border-sky-500/30" },
  BE: { bg: "bg-amber-500/10", text: "text-amber-300", border: "border-amber-500/30" },
};

export function MemberCard({ member, onViewDetail }: MemberCardProps) {
  const badge = roleBadgeColors[member.role];

  return (
    <div
      onClick={() => onViewDetail(member.id)}
      className="group relative flex flex-col justify-between bg-slate-800/60 hover:bg-slate-800/90 border border-slate-700/60 hover:border-indigo-500/40 rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10 hover:-translate-y-1 cursor-pointer"
    >
      <div className="space-y-5">
        {/* Header: Avatar + Role Badge */}
        <div className="flex items-start justify-between gap-4">
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-slate-700 group-hover:border-indigo-400 transition-colors">
            <Image
              src={member.avatarUrl}
              alt={member.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 640px) 64px, 80px"
              unoptimized
            />
          </div>
          <span
            className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${badge.bg} ${badge.text} ${badge.border}`}
          >
            {member.role}
          </span>
        </div>

        {/* Member Name & Role Title */}
        <div className="space-y-1">
          <h3 className="text-xl font-bold text-white group-hover:text-indigo-300 transition-colors">
            {member.name}
          </h3>
          <p className="text-sm font-medium text-slate-400">{member.roleTitle}</p>
        </div>

        {/* Bio */}
        <p className="text-sm text-slate-300 leading-relaxed line-clamp-3">
          {member.bio}
        </p>

        {/* Skill Tags */}
        <div className="flex flex-wrap gap-1.5 pt-2">
          {member.skills.map((skill) => (
            <span
              key={skill}
              className="px-2.5 py-1 text-xs rounded-lg bg-slate-700/60 text-slate-300 font-medium"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Footer Action */}
      <div className="pt-6 mt-6 border-t border-slate-700/50 flex items-center justify-between text-sm text-indigo-400 font-semibold group-hover:text-indigo-300">
        <span>Xem hồ sơ chi tiết</span>
        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
      </div>
    </div>
  );
}
