# Tuyển Dụng HYUNJIN C&T (Landing Page MVP - Phase 2)

Trang web ứng tuyển việc làm cho công ty HYUNJIN C&T, xây dựng trên React, Vite, Tailwind CSS, và TanStack Start.
Đã tích hợp Backend Production sử dụng Supabase (PostgreSQL + Storage) và Resend (Email).

## Chạy ứng dụng (Development)

Sử dụng `npm` để cài đặt và chạy ứng dụng:

```bash
# 1. Cài đặt các thư viện cần thiết
npm install

# 2. Chạy server ở chế độ development
npm run dev
```

Trang web sẽ khả dụng tại `http://localhost:5173`.

## Build (Production)

Để build ứng dụng cho production và kiểm tra lỗi:

```bash
npm run build
npm run start
```

## Cấu hình Môi Trường (.env)

Vui lòng tạo file `.env` dựa trên file `.env.example`. Không bao giờ commit file `.env` chứa secret thật lên git. Đặc biệt `SUPABASE_SERVICE_ROLE_KEY` chỉ được dùng ở môi trường server-side, không bao giờ prefix bằng `VITE_`.

## Database Schema (Supabase PostgreSQL)

Vui lòng chạy mã SQL sau trong SQL Editor của Supabase để tạo bảng ứng viên:

```sql
create table public.applications (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  email text null,
  experience text null,
  message text null,
  consent boolean not null default false,
  cv_file_name text not null,
  cv_file_type text not null,
  cv_file_size integer not null,
  cv_storage_path text not null,
  status text not null default 'new',
  source text default 'landing_page',
  email_status text not null default 'pending',
  email_error text null,
  emailed_at timestamptz null,
  created_at timestamptz default now()
);

-- Bảo mật: Bật Row Level Security (RLS) và không cấp quyền anon.
-- API Backend sử dụng Service Role Key nên vẫn insert bình thường mà không cần public data.
alter table public.applications enable row level security;
```

## Storage Setup (Supabase Storage)

1. Tạo một bucket tên là `candidate-cvs`.
2. Đảm bảo bucket này được đặt ở chế độ **Private** (không check ô "Public bucket").
3. Không cần thêm Storage Policies cho anon/authenticated vì API Backend dùng Service Role Key để upload và sinh Signed URL.

## Flow Hoạt Động (Production)

1. Ứng viên nộp form.
2. Zod Server-side bắt lỗi (nếu có).
3. Hệ thống Upload CV vào bucket `candidate-cvs` (Private) và tạo một _Signed URL_ hết hạn sau 7 ngày.
4. Hệ thống insert dữ liệu ứng viên vào bảng `applications` (lưu kèm storage path của CV).
5. Hệ thống gọi Resend gửi email cho HR kèm Signed URL để tải CV.
6. Nếu có lỗi mạng không gửi được email, trạng thái `email_status` trong DB sẽ chuyển sang `failed`, nhưng ứng viên vẫn nhận được thông báo nộp hồ sơ thành công (vì hồ sơ đã lưu an toàn ở bước 4). Nếu trong quá trình chèn Database (bước 4) xảy ra lỗi, hệ thống sẽ tự động xóa file CV đã lưu tạm ở bước 3 để dọn dẹp.
