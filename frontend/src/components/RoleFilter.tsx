"use client";

import React from "react";
import { RoleFilter } from "@/contracts/member";

interface RoleFilterProps {
  currentRole: RoleFilter;
  onSelectRole: (role: RoleFilter) => void;
  counts?: Record<RoleFilter, number>;
}

const roles: { id: RoleFilter; label: string; description: string }[] = [
  { id: "All", label: "Tất cả", description: "Toàn bộ thành viên" },
  { id: "PM", label: "PM", description: "Product & Project Manager" },
  { id: "BA", label: "BA", description: "Business Analyst" },
  { id: "FE", label: "FE", description: "Frontend Developer" },
  { id: "BE", label: "BE", description: "Backend Developer" },
];

export function RoleFilterBar({ currentRole, onSelectRole, counts }: RoleFilterProps) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 py-6">
      {roles.map((r) => {
        const isActive = currentRole === r.id;
        const count = counts ? counts[r.id] : undefined;

        return (
          <button
            key={r.id}
            onClick={() => onSelectRole(r.id)}
            className={`inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl font-medium text-sm transition-all duration-200 active:scale-95 ${
              isActive
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30 ring-2 ring-indigo-500/50"
                : "bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 hover:text-white border border-slate-700/60"
            }`}
          >
            <span>{r.label}</span>
            {count !== undefined && (
              <span
                className={`text-xs px-2 py-0.5 rounded-full ${
                  isActive
                    ? "bg-indigo-700 text-indigo-100"
                    : "bg-slate-700 text-slate-300"
                }`}
              >
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
