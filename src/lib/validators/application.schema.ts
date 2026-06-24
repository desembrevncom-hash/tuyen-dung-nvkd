import { z } from "zod";

export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
export const ACCEPTED_FILE_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

export const applicationSchema = z.object({
  fullName: z.string().min(2, "Vui lòng nhập họ và tên hợp lệ."),
  email: z.string().email("Vui lòng nhập email hợp lệ.").optional().or(z.literal("")),
  phone: z.string().min(9, "Vui lòng nhập số điện thoại hợp lệ."),
  region: z.string().optional(),
  experience: z.string().optional(),
  message: z.string().optional(),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Bạn phải đồng ý với điều khoản." }),
  }),
});

export const cvFileSchema = z
  .custom<File>((val) => val instanceof File, "Vui lòng tải lên file CV hợp lệ.")
  .refine((file) => file.size <= MAX_FILE_SIZE, "Kích thước file tối đa là 10MB.")
  .refine(
    (file) =>
      ACCEPTED_FILE_TYPES.includes(file.type) ||
      file.name.toLowerCase().endsWith(".pdf") ||
      file.name.toLowerCase().endsWith(".doc") ||
      file.name.toLowerCase().endsWith(".docx"),
    "Chỉ chấp nhận file định dạng .pdf, .doc, .docx.",
  );

export type ApplicationFormValues = z.infer<typeof applicationSchema> & {
  cv?: FileList | File | null;
};
