# Tuyển Dụng HYUNJIN C&T (Landing Page MVP)

Trang web ứng tuyển việc làm cho công ty HYUNJIN C&T, xây dựng trên React, Vite, Tailwind CSS, và TanStack Start.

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

_Lưu ý: Trong quá trình build, có thể xuất hiện warning `does not export a Route` đối với file `api/applications.ts`. Đây là một warning cấu hình mặc định của `@lovable.dev/vite-tanstack-config` và hoàn toàn vô hại đối với hoạt động của API._

## Cấu hình Môi Trường (.env)

Vui lòng tạo file `.env` dựa trên file `.env.example`. Không bao giờ commit file `.env` chứa secret thật lên git.

## Cách Test Form Ứng Tuyển

1. Chạy `npm run dev` và mở trang trên trình duyệt.
2. Thử nhấn "Gửi" mà không điền thông tin để xem Zod validation báo lỗi tiếng Việt.
3. Điền đủ các thông tin bắt buộc, tải lên 1 file có đuôi khác (VD: `.jpg`) hoặc file quá 10MB để thử nghiệm việc bị từ chối file.
4. Tải lên 1 file hợp lệ (PDF/DOC) và nhấn gửi. Nút bấm sẽ đổi thành trạng thái "Loading" và sau đó hiện thông báo thành công.
5. Kiểm tra log ở server terminal, bạn sẽ thấy ứng dụng in ra siêu dữ liệu của CV thay vì file buffer thực sự.

## TODOs for Production (Việc cần làm tiếp theo)

- **Database Connection**: Gắn logic DB thật vào `src/routes/api/applications.ts` thay cho console.log.
- **Cloud Storage**: Implement file lưu trữ (S3/Supabase Storage) vào `src/lib/storage/cv-storage.ts`. **Tuyệt đối không lưu CV vào thư mục `public` của dự án để đảm bảo quyền riêng tư của ứng viên.**
- **Email/SMS Service**: Tích hợp gửi email thông báo tự động (thông qua Resend/Sendgrid) khi có người vừa nộp form thành công.
