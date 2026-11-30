"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Hero } from "@/components/Hero";
import { RoleFilterBar } from "@/components/RoleFilter";
import { MemberCard } from "@/components/MemberCard";
import { MemberDetailModal } from "@/components/MemberDetailModal";
import { SkeletonGrid } from "@/components/SkeletonGrid";
import { MemberDetail, MemberSummary, RoleFilter } from "@/contracts/member";
import { AlertCircle, RefreshCw, Mail, Users } from "lucide-react";

function GithubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function HomePage() {
  const [selectedRole, setSelectedRole] = useState<RoleFilter>("All");
  const [members, setMembers] = useState<MemberSummary[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Detail Modal state
  const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null);
  const [detailMember, setDetailMember] = useState<MemberDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState<boolean>(false);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  // Fetch members list from Backend API
  const fetchMembers = useCallback(async (role: RoleFilter) => {
    setLoading(true);
    setError(null);
    try {
      const url = role === "All" ? `${API_BASE}/api/members` : `${API_BASE}/api/members?role=${role}`;
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`API trả về mã lỗi: ${res.status}`);
      }
      const data = await res.json();
      setMembers(data.members || []);
    } catch (err: any) {
      setError(err?.message || "Không thể tải dữ liệu thành viên từ Backend API.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMembers(selectedRole);
  }, [selectedRole, fetchMembers]);

  // Fetch single member detail when card is clicked
  const handleViewDetail = async (id: string) => {
    setSelectedMemberId(id);
    setIsModalOpen(true);
    setDetailLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/members/${id}`);
      if (!res.ok) {
        throw new Error("Không thể tải chi tiết thành viên.");
      }
      const data = await res.json();
      setDetailMember(data.member);
    } catch (err) {
      console.error(err);
    } finally {
      setDetailLoading(false);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedMemberId(null);
    setDetailMember(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between selection:bg-indigo-500 selection:text-white">
      <div>
        {/* Navigation Bar */}
        <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-indigo-400 flex items-center justify-center font-bold text-white shadow-md shadow-indigo-500/20">
                <Users className="w-5 h-5" />
              </div>
              <span className="font-bold text-lg text-white tracking-tight">
                AI_THUC_CHIEN <span className="text-indigo-400">Team</span>
              </span>
            </div>

            <nav className="flex items-center gap-3">
              <a
                href="mailto:nguyenngocanh066206@gmail.com"
                className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-indigo-400" />
                <span>nguyenngocanh066206@gmail.com</span>
              </a>
              <a
                href="https://github.com/nqcanh/AI_thuc_chien"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors"
                aria-label="GitHub Repository"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
            </nav>
          </div>
        </header>

        {/* Hero Section */}
        <Hero />

        {/* Team Members Section */}
        <main id="team-members" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
          <div className="text-center space-y-3">
            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              Đội Ngũ Nòng Cốt
            </h2>
            <p className="max-w-xl mx-auto text-slate-400 text-sm sm:text-base">
              Khám phá năng lực, vai trò và hồ sơ chi tiết của từng thành viên trong team.
            </p>
          </div>

          {/* Role Filter Tabs */}
          <RoleFilterBar
            currentRole={selectedRole}
            onSelectRole={setSelectedRole}
          />

          {/* Content States */}
          {loading ? (
            <SkeletonGrid />
          ) : error ? (
            <div className="max-w-md mx-auto text-center p-8 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-200 space-y-4">
              <AlertCircle className="w-10 h-10 text-rose-400 mx-auto" />
              <div className="space-y-1">
                <h3 className="font-semibold text-lg text-white">Đã có lỗi xảy ra</h3>
                <p className="text-sm text-rose-300">{error}</p>
              </div>
              <button
                onClick={() => fetchMembers(selectedRole)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-sm font-semibold transition-colors shadow-lg shadow-rose-600/30 active:scale-95"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Thử lại</span>
              </button>
            </div>
          ) : members.length === 0 ? (
            <div className="text-center py-16 space-y-2 text-slate-400">
              <p className="text-base font-medium">Không tìm thấy thành viên phù hợp với vai trò này.</p>
              <button
                onClick={() => setSelectedRole("All")}
                className="text-sm text-indigo-400 hover:underline font-semibold"
              >
                Xem tất cả thành viên
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {members.map((member) => (
                <MemberCard
                  key={member.id}
                  member={member}
                  onViewDetail={handleViewDetail}
                />
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Detail Modal */}
      <MemberDetailModal
        member={detailMember}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        isLoading={detailLoading}
      />

      {/* Footer */}
      <footer className="mt-20 border-t border-slate-800 bg-slate-900/60 py-10 px-4 sm:px-6 lg:px-8 text-center text-sm text-slate-400">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
            <span>© 2026 AI_THUC_CHIEN Team. All rights reserved.</span>
            <a
              href="mailto:nguyenngocanh066206@gmail.com"
              className="text-indigo-400 hover:underline font-medium inline-flex items-center gap-1.5"
            >
              <Mail className="w-4 h-4" />
              <span>nguyenngocanh066206@gmail.com</span>
            </a>
          </div>
          <p className="text-xs text-slate-400">
            Dữ liệu động cung cấp qua Next.js Backend REST API theo chuẩn Open-SDLC.
          </p>
        </div>
      </footer>
    </div>
  );
}
