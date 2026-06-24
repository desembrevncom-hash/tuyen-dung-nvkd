export async function uploadCvPlaceholder(
  file: File,
  applicantData: { fullName: string; phone: string; email?: string },
) {
  // Extract metadata
  const metadata = {
    fileName: file.name,
    fileType: file.type || "unknown",
    fileSize: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
    submittedAt: new Date().toISOString(),
    applicant: {
      fullName: applicantData.fullName,
      phone: applicantData.phone,
      email: applicantData.email || "N/A",
    },
  };

  // Log only metadata to console, no binary data
  console.log("--- NEW CV SUBMITTED (METADATA ONLY) ---");
  console.dir(metadata, { depth: null });
  console.log("----------------------------------------");

  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Return fake URL/Key for now.
  // In the future, this will be replaced with actual Supabase Storage or S3 upload logic.
  const fakeStorageKey = `cv_${Date.now()}_${file.name.replace(/[^a-zA-Z0-9.-]/g, "_")}`;
  return {
    cvUrl: `https://fake-storage.hyunjin.vn/uploads/${fakeStorageKey}`,
    storageKey: fakeStorageKey,
  };
}
