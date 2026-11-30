# SRS / PRD: Website giới thiệu Team (PM, BA, FE, BE)

**Date:** 2026-11-30  
**Status:** draft  
**Owner:** Stakeholder / PM  
**Source:** [user-story-team-website.md](../../user-story-team-website.md)

---

## 1. Problem & Context

- **Vấn đề:** Hiện tại team gồm 4 thành viên (`PM`, `BA`, `FE`, `BE`) chưa có một kênh tập trung, chuyên nghiệp để đối tác, khách hàng tiềm năng hoặc nhà tuyển dụng xem nhanh năng lực tổng quan của nhóm, hồ sơ chi tiết từng thành viên và thông tin liên hệ hợp tác.
- **Hiện trạng & Chi phí:** Việc gửi CV/hồ sơ rời rạc từng cá nhân làm mất thời gian tổng hợp, thiếu tính đồng bộ thương hiệu nhóm và khó cập nhật khi thông tin dự án/kỹ năng thay đổi.
- **Mục tiêu sản phẩm:** Xây dựng website giới thiệu thông tin tổng quan của team và hồ sơ chi tiết từng thành viên với dữ liệu động từ Backend API, hiển thị tốt trên Desktop và Mobile.

---

## 2. Target User & Persona

| Vai trò | Nhu cầu chính (Job-to-be-Done) |
| :--- | :--- |
| **Khách truy cập** (Đối tác / Nhà tuyển dụng / Khách hàng tiềm năng) | Xem nhanh định hướng của team, lọc và xem hồ sơ chi tiết 4 thành viên (`PM`, `BA`, `FE`, `BE`) và liên hệ hợp tác khi cần. |

---

## 3. Success Metrics

| Metric | Baseline | Target |
| :--- | :--- | :--- |
| Tỷ lệ tải trang thành công & hiển thị đủ 4 hồ sơ từ API | N/A (sản phẩm mới) | 100% request hợp lệ trả về đủ 4 thành viên |
| Thời gian tải nội dung chính (LCP trên Desktop/Mobile) | N/A (sản phẩm mới) | < 2.5s trên kết nối tiêu chuẩn |
| Khả năng hoàn thành luồng xem chi tiết & tìm link liên hệ (E2E) | N/A | 100% happy-path pass qua `/qa-e2e-test` |

---

## 4. MVP Scope — Core User Journey & P0 Stories

**Core Journey:** Khách truy cập vào trang chủ -> đọc phần giới thiệu Team (Hero/About) -> nhấn CTA cuộn xuống danh sách thành viên -> lọc theo vai trò (`All`/`PM`/`BA`/`FE`/`BE`) -> nhấn **Xem chi tiết** một thành viên -> xem kinh nghiệm, dự án tiêu biểu và nhấn link liên hệ (Email/LinkedIn/GitHub).

### US-01 (P0): Backend API & Data Model cho hồ sơ thành viên
- **Type:** `feature-request` | **Size:** `size:M` | **Phase:** `phase-1-flow`
- **Story:** Là một hệ thống Frontend, tôi cần lấy danh sách và thông tin chi tiết của 4 thành viên (`PM`, `BA`, `FE`, `BE`) từ Backend API để không phải hardcode dữ liệu trên giao diện.
- **Acceptance Criteria:**
  - [ ] Có API `GET /api/members` trả về danh sách thành viên (hỗ trợ query `?role=PM|BA|FE|BE` hoặc trả về tất cả).
  - [ ] Có API `GET /api/members/:id` trả về hồ sơ chi tiết gồm: `id`, `name`, `role`, `avatarUrl`, `bio`, `skills[]`, `experience`, `featuredProjects[]`, `contactLinks { email, linkedin, github }`.
  - [ ] Có seed data chuẩn cho đủ 4 vai trò (`PM`, `BA`, `FE`, `BE`) để hệ thống chạy ngay khi khởi tạo.
  - [ ] Trả về mã lỗi chuẩn (404 khi không tìm thấy `id`, 400 khi `role` filter không hợp lệ).
- **Blocked by:** Contract schema (US-00 / Design)

### US-02 (P0): Hero / About Section & Điều hướng tổng quan Team
- **Type:** `feature-request` | **Size:** `size:S` | **Phase:** `phase-1-flow` | **Label:** `needs-verification`
- **Story:** Là một khách truy cập, tôi muốn xem tên team, slogan, mô tả ngắn và nút CTA ngay phần đầu trang để nắm nhanh định hướng của nhóm và đi tới danh sách thành viên.
- **Acceptance Criteria:**
  - [ ] Hiển thị tên team, slogan và mô tả ngắn gọn về định hướng làm việc của nhóm.
  - [ ] Có nút CTA dẫn xuống khu vực danh sách thành viên (hoặc khu vực liên hệ) mượt mà.
- **Verify on dev:** Mở trang chủ trên Desktop & Mobile -> thấy Hero section đầy đủ thông tin và nhấn CTA cuộn đúng tới khu vực Team Members.

### US-03 (P0): Danh sách 4 thành viên & Bộ lọc theo vai trò (Role Filter)
- **Type:** `feature-request` | **Size:** `size:M` | **Phase:** `phase-1-flow` | **Label:** `needs-verification`
- **Story:** Là một khách truy cập, tôi muốn xem thẻ thông tin của 4 thành viên và lọc theo vai trò (`All`, `PM`, `BA`, `FE`, `BE`) để tìm đúng người cần đánh giá.
- **Acceptance Criteria:**
  - [ ] Hiển thị đủ 4 thẻ thành viên (`PM`, `BA`, `FE`, `BE`) lấy từ Backend API.
  - [ ] Mỗi thẻ hiển thị tối thiểu: Ảnh đại diện, Họ tên, Vai trò (`Role`), Giới thiệu ngắn (`Bio`), Danh sách kỹ năng nổi bật (`Tags`).
  - [ ] Bộ lọc vai trò hoạt động với 5 lựa chọn: `All`, `PM`, `BA`, `FE`, `BE`; chọn vai trò nào chỉ hiển thị thành viên tương ứng.
- **Blocked by:** US-01

### US-04 (P0): Xem hồ sơ chi tiết thành viên & Thông tin liên hệ
- **Type:** `feature-request` | **Size:** `size:M` | **Phase:** `phase-1-flow` | **Label:** `needs-verification`
- **Story:** Là một khách truy cập, tôi muốn nhấn vào thành viên (hoặc nút **Xem chi tiết**) để xem đầy đủ kinh nghiệm, dự án tiêu biểu và link liên hệ hợp tác.
- **Acceptance Criteria:**
  - [ ] Nhấn vào thẻ thành viên hoặc nút **Xem chi tiết** mở modal hoặc trang chi tiết thành viên (gọi `GET /api/members/:id` hoặc dữ liệu chi tiết từ API).
  - [ ] Hiển thị đầy đủ: kinh nghiệm, dự án tiêu biểu, link liên hệ (`LinkedIn`, `GitHub`, `Email`).
  - [ ] Có nút đóng / quay lại danh sách rõ ràng.
- **Blocked by:** US-01, US-03

### US-05 (P0): Trạng thái Loading / Error & Giao diện Responsive
- **Type:** `feature-request` | **Size:** `size:S` | **Phase:** `phase-1-flow` | **Label:** `needs-verification`
- **Story:** Là một khách truy cập trên Desktop hoặc Mobile, tôi muốn giao diện không bị vỡ khi API đang tải/gặp lỗi và hiển thị gọn gàng trên mọi kích thước màn hình.
- **Acceptance Criteria:**
  - [ ] Khi API đang tải: hiển thị trạng thái loading (skeleton/spinner), không vỡ layout.
  - [ ] Khi API lỗi: hiển thị thông báo lỗi thân thiện và nút thử lại (Retry).
  - [ ] Responsive: Desktop hiển thị dạng lưới 2 hoặc 4 cột; Mobile hiển thị 1 cột, dễ cuộn và thao tác.
- **Blocked by:** US-03

---

## 5. Non-Functional Requirements (Yêu cầu phi chức năng)

- **Hiệu năng:** Tải nhanh trên Desktop và Mobile; tối ưu kích thước ảnh đại diện.
- **Tính sẵn sàng & Khả năng bảo trì:** Dữ liệu thành viên tách biệt ở Backend API, không hardcode trên Frontend; validation kiểu dữ liệu rõ ràng ở boundary (Zod / TypeScript strict hoặc Pydantic / Go struct).
- **Khả năng kiểm thử:** Có unit test cho API/filter logic, contract test cho API schema, và E2E happy-path test.

---

## 6. Later Phases (Phase 2 / P1-P2)

- **US-06 (P1):** Form gửi tin nhắn liên hệ trực tiếp trên website (gửi email/webhook cho team).
- **US-07 (P1):** Mục **Dự án tiêu biểu của Team** (Team Showcase / Portfolio).
- **US-08 (P2):** Trang quản trị (Admin CMS) cho phép cập nhật thông tin thành viên trực tiếp trên giao diện web.

---

## 7. Out of Scope (Ngoài phạm vi MVP)

- Hệ thống đăng nhập / phân quyền phức tạp cho khách truy cập.
- Đa ngôn ngữ (i18n) hoàn chỉnh — MVP tập trung tiếng Việt (hoặc theo nội dung seed data chuẩn).
- Tích hợp thanh toán hoặc đặt lịch tự động (Calendly/booking engine).

---

## 8. Open Questions & Assumptions (Câu hỏi mở & Giả định mặc định)

| ID | Câu hỏi mở | Default nếu chưa trả lời (MVP) | Người quyết định | Trạng thái |
| :--- | :--- | :--- | :--- | :--- |
| Q1 | Có cần form gửi tin nhắn liên hệ trực tiếp trên web hay chỉ hiển thị link Email/LinkedIn? | Chỉ hiển thị link Email/LinkedIn/GitHub ở MVP; form liên hệ chuyển sang Phase 2 (US-06). | Product / BA | ❓ open |
| Q2 | Có cần thêm mục **Dự án tiêu biểu của Team** ở phiên bản này không? | Đưa vào Phase 2 (US-07) để giữ MVP gọn nhẹ. | Product / PM | ❓ open |
| Q3 | Có cần trang quản trị (Admin) để sửa thông tin thành viên hay cập nhật qua database/seed data ở MVP? | Cập nhật qua database/seed data ở MVP; Admin UI chuyển sang Phase 2 (US-08). | Product / Architect | ❓ open |
| Q4 | Khi nhấn **Xem chi tiết** thành viên, ưu tiên mở Modal hay điều hướng sang trang riêng `/members/[id]`? | Mở Modal (hoặc Drawer) trên cùng trang để giữ ngữ cảnh bộ lọc, vẫn hỗ trợ fetch từ API chi tiết. | BA / FE | ❓ open |

---

## 9. Phân công vai trò (Team Alignment)

- **PM:** Chốt phạm vi MVP (US-01 -> US-05), quản lý tiến độ & đồng bộ GitHub Project.
- **BA:** Làm rõ Q1–Q4 với Stakeholder và chuẩn hóa AC chi tiết cho từng story.
- **FE:** Dựng giao diện Next.js/React/Tailwind responsive, Role Filter, Detail Modal, trạng thái Loading/Error.
- **BE:** Thiết kế data model, seed data 4 thành viên (`PM`, `BA`, `FE`, `BE`) và cung cấp REST API ổn định.
