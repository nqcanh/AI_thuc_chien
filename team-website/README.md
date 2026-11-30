# Team Website Application (MVP)

Ứng dụng website giới thiệu Team công nghệ (PM, BA, FE, BE) xây dựng theo quy trình **Open-SDLC**.

## Công nghệ sử dụng (Tech Stack)
- **Framework:** Next.js 16 (App Router)
- **UI Library:** React 19, Lucide React Icons
- **Styling:** Tailwind CSS v4
- **Contracts / Validation:** Zod
- **Testing:** TypeScript Verification Script (`src/test-verify.ts`)

## Khởi chạy
```bash
# 1. Cài đặt dependencies
npm install

# 2. Chạy verification tests
npx tsx src/test-verify.ts

# 3. Chạy môi trường phát triển
npm run dev

# 4. Build đóng gói
npm run build
npm run start
```

## API Endpoints
- `GET /api/members`: Lấy danh sách thành viên (Hỗ trợ query parameter `?role=PM|BA|FE|BE`)
- `GET /api/members/:id`: Lấy hồ sơ chi tiết của thành viên theo id
