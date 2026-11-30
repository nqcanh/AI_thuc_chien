# Frontend Application (Team Website)

Giao diện website giới thiệu đội ngũ nòng cốt (PM, BA, FE, BE) xây dựng bằng **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4** và **Lucide Icons**.

## Tính Năng Chính
- **Hero & About:** Banner giới thiệu với CTA smooth scrolling xuống danh sách thành viên.
- **Role Filter:** Thanh lọc theo vai trò 5 trạng thái: `All`, `PM`, `BA`, `FE`, `BE`.
- **Member Cards:** Thẻ hiển thị avatar, họ tên, vai trò, bio ngắn và danh sách kỹ năng nổi bật.
- **Member Detail Modal:** Modal hiển thị chuyên sâu kinh nghiệm làm việc, dự án tiêu biểu và link liên hệ (Email, LinkedIn, GitHub).
- **Responsive & Loading:** Giao diện tối ưu đa thiết bị (Desktop 4 cột, Tablet 2 cột, Mobile 1 cột) cùng hiệu ứng Skeleton loading và banner xử lý lỗi kết nối.

## Cấu Hình Môi Trường
Tạo file `.env.local` nếu muốn kết nối tới backend port khác:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

## Khởi Chạy
```bash
# 1. Cài đặt dependencies
npm install

# 2. Khởi chạy development server
npm run dev
# Truy cập giao diện tại: http://localhost:3000

# 3. Đóng gói production
npm run build
npm run start
```
