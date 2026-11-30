import React from "react";

export function SkeletonGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-pulse">
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="bg-slate-800/40 border border-slate-700/40 rounded-2xl p-6 space-y-4"
        >
          <div className="flex justify-between items-start">
            <div className="w-16 h-16 rounded-2xl bg-slate-700/60" />
            <div className="w-12 h-6 rounded-full bg-slate-700/50" />
          </div>
          <div className="space-y-2">
            <div className="w-3/4 h-5 rounded bg-slate-700/60" />
            <div className="w-1/2 h-4 rounded bg-slate-700/40" />
          </div>
          <div className="space-y-1.5 pt-2">
            <div className="w-full h-3 rounded bg-slate-700/40" />
            <div className="w-5/6 h-3 rounded bg-slate-700/40" />
          </div>
          <div className="flex gap-2 pt-2">
            <div className="w-14 h-6 rounded-lg bg-slate-700/40" />
            <div className="w-16 h-6 rounded-lg bg-slate-700/40" />
          </div>
          <div className="pt-4 border-t border-slate-700/30">
            <div className="w-1/3 h-4 rounded bg-slate-700/40" />
          </div>
        </div>
      ))}
    </div>
  );
}
