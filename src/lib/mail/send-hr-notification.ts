import { Resend } from "resend";

const resendApiKey = process.env.RESEND_API_KEY || "";
const resend = resendApiKey ? new Resend(resendApiKey) : null;
const hrEmail = process.env.HR_NOTIFICATION_EMAIL || "tuyendung@hyunjin.vn";

export type HRNotificationPayload = {
  fullName: string;
  phone: string;
  email?: string;
  experience?: string;
  message?: string;
  cvSignedUrl: string;
};

export async function sendHrNotification(data: HRNotificationPayload) {
  if (!resend) {
    console.warn("⚠️  RESEND_API_KEY is missing. Skipping email notification.");
    throw new Error("RESEND_API_KEY is not configured.");
  }

  const html = `
    <h2>Hồ sơ ứng viên mới: ${data.fullName}</h2>
    <p><strong>Số điện thoại:</strong> ${data.phone}</p>
    ${data.email ? `<p><strong>Email:</strong> ${data.email}</p>` : ""}
    ${data.experience ? `<p><strong>Kinh nghiệm:</strong> <br/>${data.experience.replace(/\n/g, "<br/>")}</p>` : ""}
    ${data.message ? `<p><strong>Lời nhắn:</strong> <br/>${data.message.replace(/\n/g, "<br/>")}</p>` : ""}
    <br/>
    <p>
      <a href="${data.cvSignedUrl}" style="background-color: #000; color: #fff; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block; font-family: sans-serif;">
        Tải xuống CV
      </a>
    </p>
    <p style="color: #666; font-size: 12px; margin-top: 10px;">Lưu ý: Link tải CV sẽ hết hạn sau 7 ngày vì lý do bảo mật dữ liệu.</p>
  `;

  const { error } = await resend.emails.send({
    from: "HYUNJIN Tuyển Dụng <onboarding@resend.dev>", // Should be a verified domain in production
    to: hrEmail,
    subject: `[Tuyển dụng] Hồ sơ mới từ ${data.fullName}`,
    html,
  });

  if (error) {
    throw new Error(`Resend API failed: ${error.message}`);
  }
}
