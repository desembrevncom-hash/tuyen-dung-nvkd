import { createFileRoute } from "@tanstack/react-router";
import { applicationSchema, cvFileSchema } from "@/lib/validators/application.schema";
import { uploadCvToSupabase, deleteCvFromSupabase } from "@/lib/storage/cv-storage";
import { insertApplication, updateEmailStatus } from "@/lib/database/applications";
import { sendHrNotification } from "@/lib/mail/send-hr-notification";

export const Route = createFileRoute("/api/applications")({
  server: {
    handlers: {
      GET: async () => {
        return Response.json({ success: false, error: "Method not allowed" }, { status: 405 });
      },
      POST: async ({ request }) => {
        try {
          let formData;
          try {
            formData = await request.formData();
          } catch (err) {
            return new Response(
              JSON.stringify({
                success: false,
                error: "Yêu cầu phải là định dạng multipart/form-data.",
              }),
              {
                status: 400,
                headers: { "Content-Type": "application/json" },
              },
            );
          }

          const rawData = {
            fullName: formData.get("fullName"),
            phone: formData.get("phone"),
            email: formData.get("email") || undefined,
            region: formData.get("region") || undefined,
            experience: formData.get("experience") || undefined,
            message: formData.get("message") || undefined,
            consent: formData.get("consent") === "true",
          };

          const cvFile = formData.get("cv");

          // Validate textual data
          const parsedData = applicationSchema.safeParse(rawData);
          if (!parsedData.success) {
            return new Response(
              JSON.stringify({ success: false, error: "Dữ liệu không hợp lệ." }),
              {
                status: 400,
                headers: { "Content-Type": "application/json" },
              },
            );
          }

          // Validate CV
          if (!cvFile || typeof cvFile === "string") {
            return new Response(
              JSON.stringify({ success: false, error: "Vui lòng tải lên file CV hợp lệ." }),
              {
                status: 400,
                headers: { "Content-Type": "application/json" },
              },
            );
          }

          const file = cvFile as File;
          const cvValidation = cvFileSchema.safeParse(file);
          if (!cvValidation.success) {
            return new Response(
              JSON.stringify({ success: false, error: cvValidation.error.errors[0].message }),
              {
                status: 400,
                headers: { "Content-Type": "application/json" },
              },
            );
          }

          // 1. Upload CV to Supabase Storage
          let storageResult;
          try {
            storageResult = await uploadCvToSupabase(file);
          } catch (e) {
            console.error("Storage Error:", e instanceof Error ? e.message : String(e));
            return new Response(
              JSON.stringify({ success: false, error: "Lỗi tải lên CV. Vui lòng thử lại sau." }),
              {
                status: 500,
                headers: { "Content-Type": "application/json" },
              },
            );
          }

          // 2. Insert Application Record to DB
          let dbRecord;
          try {
            dbRecord = await insertApplication({
              full_name: parsedData.data.fullName,
              phone: parsedData.data.phone,
              email: parsedData.data.email,
              experience: parsedData.data.experience,
              message: parsedData.data.message,
              consent: parsedData.data.consent,
              cv_file_name: file.name,
              cv_file_type: file.type || "application/octet-stream",
              cv_file_size: file.size,
              cv_storage_path: storageResult.storagePath,
              source: "landing_page",
            });
          } catch (e) {
            console.error("Database Insert Error:", e instanceof Error ? e.message : String(e));
            // Rollback CV in storage if DB insert fails to prevent orphans
            await deleteCvFromSupabase(storageResult.storagePath);
            return new Response(
              JSON.stringify({ success: false, error: "Lỗi lưu trữ hồ sơ. Vui lòng thử lại sau." }),
              {
                status: 500,
                headers: { "Content-Type": "application/json" },
              },
            );
          }

          // 3. Send Notification Email to HR
          try {
            await sendHrNotification({
              fullName: parsedData.data.fullName,
              phone: parsedData.data.phone,
              email: parsedData.data.email,
              experience: parsedData.data.experience,
              message: parsedData.data.message,
              cvSignedUrl: storageResult.signedUrl,
            });

            // Email success -> Update DB status
            await updateEmailStatus(dbRecord.id, "sent");
          } catch (e) {
            console.warn(
              "Email Sending Failed (Fallback to success):",
              e instanceof Error ? e.message : String(e),
            );
            // Email failed -> Update DB status, but DON'T fail the request for the user
            await updateEmailStatus(
              dbRecord.id,
              "failed",
              e instanceof Error ? e.message : String(e),
            );
          }

          // 4. Return Success
          return new Response(
            JSON.stringify({ success: true, message: "Application submitted successfully." }),
            {
              status: 200,
              headers: { "Content-Type": "application/json" },
            },
          );
        } catch (error) {
          console.error(
            "Unhandled API error:",
            error instanceof Error ? error.message : String(error),
          );
          return new Response(
            JSON.stringify({
              success: false,
              error: "Hệ thống đang gặp sự cố. Vui lòng thử lại sau.",
            }),
            {
              status: 500,
              headers: { "Content-Type": "application/json" },
            },
          );
        }
      },
    },
  },
});
