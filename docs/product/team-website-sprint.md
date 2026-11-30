# Sprint Plan: Website giới thiệu Team (MVP)

**Date:** 2026-11-30  
**Source SRS:** [team-website-srs.md](./team-website-srs.md)  
**Architecture:** [team-website.md](../architecture/team-website.md)  
**Target GitHub Project:** https://github.com/users/nqcanh/projects/3/views/1

---

## Goal
Hoàn thành luồng end-to-end website giới thiệu Team (`PM`, `BA`, `FE`, `BE`) với dữ liệu động từ Backend API, bộ lọc theo vai trò, xem chi tiết hồ sơ và giao diện responsive trên Desktop/Mobile.

---

## Timetable (Uncalibrated — Sprint đầu tiên)

- **Sprint start:** 2026-11-30
- **Target ship:** 2026-12-07 (P50: 2026-12-05 / P80: 2026-12-07)
- **Buffer:** 1 ngày cho batched deploy + QA verification

| ID | Feature / Issue Title | Type | Size | Phase | Blocked by | Verification | GitHub Issue |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| US-00 | Define Member Zod contracts & seed data (4 roles) | `chore` | `size:S` | `phase-1-flow` | none | CI is enough | [#1](https://github.com/nqcanh/AI/issues/1) |
| US-01 | Implement Backend API (`GET /api/members`, `/api/members/:id`) | `feature-request` | `size:M` | `phase-1-flow` | #1 | CI is enough | [#2](https://github.com/nqcanh/AI/issues/2) |
| US-02 | Build Hero / About section with CTA navigation | `feature-request` | `size:S` | `phase-1-flow` | none | `needs-verification` | [#3](https://github.com/nqcanh/AI/issues/3) |
| US-03 | Build Team Members grid & Role Filter (`All/PM/BA/FE/BE`) | `feature-request` | `size:M` | `phase-1-flow` | #1, #2 | `needs-verification` | [#4](https://github.com/nqcanh/AI/issues/4) |
| US-04 | Build Member Detail view/modal with contact links | `feature-request` | `size:M` | `phase-1-flow` | #2, #4 | `needs-verification` | [#5](https://github.com/nqcanh/AI/issues/5) |
| US-05 | Implement Loading/Error states & Responsive layout | `feature-request` | `size:S` | `phase-1-flow` | #4 | `needs-verification` | [#6](https://github.com/nqcanh/AI/issues/6) |

**Critical path:** `#1 (US-00) → #2 (US-01) → #4 (US-03) → #5 (US-04) → deploy + verify`

**Sprint Umbrella Issue:** [#7](https://github.com/nqcanh/AI/issues/7)

---

## Phase 2 — Optimize (Backlog / Sprint sau)

- **US-06:** Contact Form gửi tin nhắn trực tiếp (`feature-request`, `size:M`) — [#9](https://github.com/nqcanh/AI/issues/9)
- **US-07:** Mục Dự án tiêu biểu của Team (`feature-request`, `size:M`) — [#10](https://github.com/nqcanh/AI/issues/10)
- **US-08:** Admin CMS quản lý thông tin thành viên (`feature-request`, `size:L`) — [#11](https://github.com/nqcanh/AI/issues/11)

---

## GitHub Project Sync Checklist

Khi đồng bộ lên GitHub Project (`https://github.com/users/nqcanh/projects/3/views/1`):
1. Tạo Umbrella Issue: `Sprint 2026-W49: Team Intro Website MVP` (labels: `epic`, `sprint`).
2. Tạo 6 Child Issues (`US-00` .. `US-05`) với đầy đủ Acceptance Criteria, `**Blocked by:**`, `**Estimate:**`, `**Sprint:**`, và labels (`feature-request`/`chore`, `phase-1-flow`, `size:*`, `needs-verification`).
3. Thêm toàn bộ issues (hoặc draft items) vào GitHub Project #3 (`nqcanh/projects/3`).
