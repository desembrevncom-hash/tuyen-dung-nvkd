import { createAPIFileRoute } from "@tanstack/react-start/api";
import { applicationSchema, cvFileSchema } from "@/lib/validators/application.schema";
import { uploadCvPlaceholder } from "@/lib/storage/cv-storage";

export const APIRoute = createAPIFileRoute("/api/applications")({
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
        return new Response(JSON.stringify({ success: false, error: "Dữ liệu không hợp lệ." }), {
          status: 400,
          headers: { "Content-Type": "application/json" },
        });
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

      const cvValidation = cvFileSchema.safeParse(cvFile);
      if (!cvValidation.success) {
        return new Response(
          JSON.stringify({ success: false, error: cvValidation.error.errors[0].message }),
          {
            status: 400,
            headers: { "Content-Type": "application/json" },
          },
        );
      }

      // Handle File storage
      const storageResult = await uploadCvPlaceholder(cvFile as File, {
        fullName: parsedData.data.fullName,
        phone: parsedData.data.phone,
        email: parsedData.data.email,
      });

      // Handle DB save (mocked)
      console.log("--- DB RECORD SIMULATION ---");
      console.log("Saving application for:", parsedData.data.fullName);
      console.log("CV Link:", storageResult.cvUrl);
      console.log("----------------------------");

      return new Response(
        JSON.stringify({ success: true, message: "Application submitted successfully." }),
        {
          status: 200,
          headers: { "Content-Type": "application/json" },
        },
      );
    } catch (error) {
      console.error("API error:", error);
      return new Response(JSON.stringify({ success: false, error: "Internal Server Error" }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }
  },
});
