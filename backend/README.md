# Backend REST API Service

Dịch vụ Backend REST API độc lập viết bằng **Node.js LTS**, **Express**, **TypeScript** và **Zod Validation** phục vụ dữ liệu hồ sơ đội ngũ nòng cốt theo chuẩn **Open-SDLC**.

## Tính Năng & Kiến Trúc
- **Layered Architecture:** Tách biệt rõ ràng các tầng Routes, Controllers, Services và Contracts.
- **Contract-first:** Sử dụng Zod Schemas (`RoleFilterSchema`, `MemberSummarySchema`, `MemberDetailSchema`) để xác thực request query/params và định hình response.
- **CORS Enabled:** Hỗ trợ gọi trực tiếp từ Frontend Client hoặc Next.js proxy.
- **Automated Verification:** Bộ kiểm thử `tsx src/tests/test-backend.ts` kiểm định tính toàn vẹn của dữ liệu và logic lọc.

## Danh Sách Endpoints
| Phương thức | Đường dẫn | Mô tả |
| :--- | :--- | :--- |
| `GET` | `/health` | Kiểm tra trạng thái hoạt động của server |
| `GET` | `/api/members` | Lấy danh sách thành viên (Query: `?role=All\|PM\|BA\|FE\|BE`) |
| `GET` | `/api/members/:id` | Lấy hồ sơ chi tiết theo ID (Trả về 404 nếu không tìm thấy) |

## Khởi Chạy
```bash
# 1. Cài đặt dependencies
npm install

# 2. Chạy kiểm thử tự động
npm test

# 3. Khởi chạy development server với hot reload
npm run dev
# Server lắng nghe tại: http://localhost:5000

# 4. Biên dịch và khởi chạy production
npm run build
npm start
```
