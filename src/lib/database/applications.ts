import { supabaseAdmin } from "../supabase/server";

export type ApplicationInsert = {
  full_name: string;
  phone: string;
  email?: string;
  experience?: string;
  message?: string;
  consent: boolean;
  cv_file_name: string;
  cv_file_type: string;
  cv_file_size: number;
  cv_storage_path: string;
  source?: string;
};

export async function insertApplication(data: ApplicationInsert) {
  if (!supabaseAdmin) {
    throw new Error("Cấu hình Supabase bị thiếu. Không thể lưu hồ sơ.");
  }
  const { data: insertedData, error } = await supabaseAdmin
    .from("applications")
    .insert([
      {
        ...data,
        status: "new",
        email_status: "pending",
      },
    ])
    .select("id")
    .single();

  if (error) {
    throw new Error(`DB Insert failed: ${error.message}`);
  }

  return insertedData;
}

export async function updateEmailStatus(
  applicationId: string,
  status: "sent" | "failed",
  errorMessage?: string,
) {
  if (!supabaseAdmin) return;

  const updateData: Record<string, unknown> = {
    email_status: status,
  };

  if (status === "sent") {
    updateData.emailed_at = new Date().toISOString();
  }

  if (errorMessage) {
    // Only store short error message up to 255 chars
    updateData.email_error = errorMessage.substring(0, 255);
  }

  const { error } = await supabaseAdmin
    .from("applications")
    .update(updateData)
    .eq("id", applicationId);

  if (error) {
    console.warn(
      `⚠️ Failed to update email status for application [${applicationId}]: ${error.message}`,
    );
  }
}
