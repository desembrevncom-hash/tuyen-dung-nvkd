import { supabaseAdmin } from "../supabase/server";

const BUCKET_NAME = process.env.SUPABASE_STORAGE_BUCKET || "candidate-cvs";
const SIGNED_URL_EXPIRES_IN = parseInt(process.env.CV_SIGNED_URL_EXPIRES_IN || "604800", 10);

export async function uploadCvToSupabase(file: File): Promise<{
  storagePath: string;
  signedUrl: string;
}> {
  if (!supabaseAdmin) {
    throw new Error("Cấu hình Supabase bị thiếu. Không thể tải lên CV.");
  }
  // Extract ArrayBuffer and convert to Node Buffer
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const safeName = file.name.replace(/[^a-zA-Z0-9.-]/g, "_");
  const storagePath = `${Date.now()}_${safeName}`;

  // Upload to Supabase Storage
  const { data, error } = await supabaseAdmin.storage
    .from(BUCKET_NAME)
    .upload(storagePath, buffer, {
      contentType: file.type || "application/octet-stream",
      upsert: false,
    });

  if (error) {
    throw new Error(`Upload CV failed: ${error.message}`);
  }

  // Create signed URL
  const { data: signedUrlData, error: signedUrlError } = await supabaseAdmin.storage
    .from(BUCKET_NAME)
    .createSignedUrl(data.path, SIGNED_URL_EXPIRES_IN);

  if (signedUrlError) {
    throw new Error(`Create signed URL failed: ${signedUrlError.message}`);
  }

  return {
    storagePath: data.path,
    signedUrl: signedUrlData.signedUrl,
  };
}

export async function deleteCvFromSupabase(storagePath: string) {
  if (!supabaseAdmin) {
    console.warn(`⚠️ Supabase Admin not initialized. Skipping delete for [${storagePath}]`);
    return;
  }
  try {
    const { error } = await supabaseAdmin.storage.from(BUCKET_NAME).remove([storagePath]);

    if (error) {
      console.warn(`⚠️ Failed to delete orphaned CV [${storagePath}]: ${error.message}`);
    }
  } catch (err) {
    console.warn(
      `⚠️ Unexpected error while deleting orphaned CV [${storagePath}]: ${err instanceof Error ? err.message : String(err)}`,
    );
  }
}
