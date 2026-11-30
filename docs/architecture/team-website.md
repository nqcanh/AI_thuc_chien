# Design: Website giới thiệu Team (PM, BA, FE, BE)

**Date:** 2026-11-30  
**Status:** proposed  
**Stack:** TypeScript + Next.js (App Router) + Tailwind CSS; Docker Compose; Zod schema contracts

---

## 1. Problem

Team gồm 4 thành viên (`PM`, `BA`, `FE`, `BE`) cần một website giới thiệu chuyên nghiệp, responsive, lấy dữ liệu hồ sơ thành viên động từ Backend API thay vì hardcode trên giao diện. Hệ thống cần đơn giản để triển khai nhanh trong MVP nhưng tách biệt rõ ràng ranh giới Frontend – Backend và có typed contract kiểm tra được trong CI.

---

## 2. Design

```mermaid
flowchart LR
    Visitor["Khách truy cập (Desktop/Mobile)"] --> Web["Next.js Frontend (React + Tailwind)"]
    Web -->|"GET /api/members?role=..."| API["Backend API (TypeScript / Node LTS)"]
    Web -->|"GET /api/members/:id"| API
    API --> Store["Seeded JSON / SQLite Store (4 Members: PM, BA, FE, BE)"]
```

- **Frontend (`web`):** Next.js + React + TypeScript (`strict: true`) + Tailwind CSS. Hiển thị Hero/About, Role Filter (`All`, `PM`, `BA`, `FE`, `BE`), Member Cards, Member Detail Modal, và trạng thái Loading/Error.
- **Backend (`api`):** Node.js LTS + TypeScript REST API (hoặc Next.js Route Handlers tách module `src/server/` cho MVP) phục vụ `/api/members` và `/api/members/:id`, validate input/output bằng `zod`.

---

## 3. Language Choices

| Component | Language | Why this one | Type gate in CI |
| :--- | :--- | :--- | :--- |
| `web` (Frontend) | TypeScript | Bắt buộc cho trình duyệt; chia sẻ schema Zod trực tiếp với API | `tsc --noEmit` |
| `api` (Backend) | TypeScript | IO-bound API đơn giản, chia sẻ contract types với Frontend | `tsc --noEmit` |

---

## 4. Contracts

Nguồn chân lý (Single Source of Truth) đặt tại `packages/contracts/member.ts` (Zod schemas):
- `RoleSchema`: `z.enum(["PM", "BA", "FE", "BE"])`
- `MemberSummarySchema`: `id`, `name`, `role`, `avatarUrl`, `bio`, `skills`
- `MemberDetailSchema`: mở rộng `MemberSummarySchema` với `experience`, `featuredProjects`, `contactLinks` (`email`, `linkedin`, `github`)
- Endpoints:
  - `GET /api/members?role=PM|BA|FE|BE` -> `{ members: MemberSummary[] }`
  - `GET /api/members/:id` -> `{ member: MemberDetail }` (404 nếu không tồn tại)

---

## 5. Test Strategy

- **Unit tests (Vitest):**
  - Backend: kiểm thử filter theo `role`, xử lý `id` không tồn tại (404), validate seed data đủ 4 vai trò.
  - Frontend: kiểm thử Role Filter component, hiển thị 4 thẻ, trạng thái Loading & Error + Retry.
- **Contract tests:** Parse response thực tế từ `/api/members` và `/api/members/:id` qua `MemberSummarySchema` / `MemberDetailSchema`.
- **E2E happy-path:** Mở trang chủ -> nhấn CTA -> lọc từng role (`PM`, `BA`, `FE`, `BE`, `All`) -> mở chi tiết 1 thành viên -> xác nhận link liên hệ hiển thị.

---

## 6. Delivery Slices

1. **Slice 0 (Contract-first):** Định nghĩa Zod schemas + seed data 4 thành viên (`PM`, `BA`, `FE`, `BE`).
2. **Slice 1 (Backend API):** Implement `GET /api/members` và `GET /api/members/:id` + unit/contract tests.
3. **Slice 2 (Hero + Team Grid + Filter):** Implement Hero section, Member Cards, Role Filter (`All/PM/BA/FE/BE`).
4. **Slice 3 (Detail Modal + Loading/Error + Responsive):** Implement Member Detail Modal, skeleton loading, error/retry state, responsive 4-col/2-col/1-col.

Critical path: `Slice 0 -> Slice 1 -> Slice 2 -> Slice 3` (Slice 2 có thể phát triển song song với Slice 1 nhờ Slice 0 contract + mock data).

---

## 7. Deviations from Default Stack

- Sử dụng Zod + TypeScript REST API thay cho gRPC/protobuf + Go vì MVP là website giới thiệu nhỏ, IO-bound, chỉ có 2 endpoints đọc dữ liệu và cần tốc độ phát triển nhanh với một ngôn ngữ duy nhất (`TypeScript`).

---

## 8. Rejected Alternatives

- **Hardcode JSON trực tiếp trong React component:** Bị loại vì vi phạm yêu cầu nghiệp vụ AC4 (dữ liệu phải quản lý qua Backend API).
- **Microservices Go + gRPC + PostgreSQL:** Bị loại vì quá phức tạp (over-engineering) cho phạm vi MVP 4 thành viên.
