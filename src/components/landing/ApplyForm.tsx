import { useState } from "react";
import { Mail, Upload, Send, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  applicationSchema,
  ApplicationFormValues,
  cvFileSchema,
} from "@/lib/validators/application.schema";

const inputCls =
  "w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition";

function Field({
  label,
  error,
  required,
  full,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  full?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label className="text-sm font-medium text-foreground mb-1.5 block">
        {label} {required && <span className="text-primary">*</span>}
      </label>
      {children}
      {error && <p className="mt-1.5 text-sm text-destructive">{error}</p>}
    </div>
  );
}

export function ApplyForm() {
  const [submitState, setSubmitState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [apiError, setApiError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ApplicationFormValues>({
    resolver: zodResolver(applicationSchema),
  });

  const onSubmit = async (data: ApplicationFormValues) => {
    try {
      setSubmitState("loading");
      setApiError(null);

      // Validate CV file manually since it's not strictly part of hook-form object
      const fileList = data.cv as FileList;
      if (!fileList || fileList.length === 0) {
        setApiError("Vui lòng tải lên file CV.");
        setSubmitState("error");
        return;
      }

      const file = fileList[0];
      const cvValidation = cvFileSchema.safeParse(file);
      if (!cvValidation.success) {
        setApiError(cvValidation.error.errors[0].message);
        setSubmitState("error");
        return;
      }

      // Create FormData
      const formData = new FormData();
      formData.append("fullName", data.fullName);
      formData.append("phone", data.phone);
      if (data.email) formData.append("email", data.email);
      if (data.region) formData.append("region", data.region);
      if (data.experience) formData.append("experience", data.experience);
      if (data.message) formData.append("message", data.message);
      formData.append("consent", data.consent ? "true" : "false");
      formData.append("cv", file);

      // Send to API
      const res = await fetch("/api/applications", {
        method: "POST",
        body: formData,
      });

      const result = await res.json();

      if (!res.ok || !result.success) {
        throw new Error(result.error || "Có lỗi xảy ra khi nộp hồ sơ.");
      }

      setSubmitState("success");
      reset();
    } catch (err) {
      console.error(err);
      setApiError(err instanceof Error ? err.message : "Có lỗi xảy ra. Vui lòng thử lại sau.");
      setSubmitState("error");
    }
  };

  return (
    <section id="apply" className="py-20 md:py-28 bg-gradient-soft relative overflow-hidden">
      <div className="absolute top-0 right-0 h-80 w-80 rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-secondary/30 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5 md:px-8 grid lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2">
          <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">
            Cách thức ứng tuyển
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold">Ứng tuyển ngay hôm nay</h2>
          <p className="mt-5 text-foreground/80 leading-relaxed">
            Gửi CV của bạn ngay bên dưới. Nếu có bất kỳ thắc mắc nào, hãy chia sẻ trong phần mô tả
            để chúng tôi hiểu bạn hơn.
          </p>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            Đội ngũ HYUNJIN C&T sẽ xem xét hồ sơ và liên hệ với bạn sớm nhất để có buổi trò chuyện
            giúp hai bên hiểu nhau hơn. Chúng tôi rất mong được đồng hành cùng bạn trong hành trình
            phát triển sự nghiệp.
          </p>

          <div className="mt-8 rounded-2xl bg-card border border-border p-5 shadow-card">
            <div className="flex items-start gap-3">
              <div className="h-10 w-10 shrink-0 rounded-xl bg-primary/10 grid place-items-center">
                <Mail className="h-5 w-5 text-primary" />
              </div>
              <div className="text-sm min-w-0">
                <p className="font-semibold mb-1">Gặp lỗi khi gửi CV?</p>
                <p className="text-muted-foreground">Vui lòng gửi CV trực tiếp qua email:</p>
                <a
                  href="mailto:tuyendung.hjcnt.vn@gmail.com"
                  className="mt-1 inline-block font-medium text-primary hover:underline break-all"
                >
                  tuyendung.hjcnt.vn@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="lg:col-span-3 bg-card rounded-3xl border border-border shadow-soft p-6 md:p-9"
        >
          <h3 className="text-2xl md:text-3xl font-display font-bold">Nộp Hồ Sơ Ứng Tuyển</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Điền thông tin bên dưới — chúng tôi sẽ phản hồi trong vòng 3 ngày làm việc.
          </p>

          {apiError && (
            <div className="mt-4 p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm font-medium">
              {apiError}
            </div>
          )}

          {submitState === "success" ? (
            <div className="mt-8 p-8 rounded-2xl bg-primary/5 border border-primary/20 text-center">
              <div className="mx-auto h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Send className="h-8 w-8 text-primary" />
              </div>
              <h4 className="text-xl font-bold text-foreground">Gửi hồ sơ thành công!</h4>
              <p className="text-muted-foreground mt-2">
                Cảm ơn bạn! HYUNJIN C&T đã nhận được hồ sơ của bạn và sẽ liên hệ trong thời gian sớm
                nhất.
              </p>
              <button
                type="button"
                onClick={() => setSubmitState("idle")}
                className="mt-6 text-primary hover:underline font-medium text-sm"
              >
                Gửi thêm hồ sơ khác
              </button>
            </div>
          ) : (
            <>
              <div className="mt-6 grid sm:grid-cols-2 gap-4">
                <Field label="Họ và tên" required error={errors.fullName?.message}>
                  <input
                    type="text"
                    maxLength={100}
                    className={inputCls}
                    placeholder="Nguyễn Văn A"
                    {...register("fullName")}
                  />
                </Field>
                <Field label="Email" error={errors.email?.message}>
                  <input
                    type="email"
                    maxLength={255}
                    className={inputCls}
                    placeholder="email@example.com"
                    {...register("email")}
                  />
                </Field>
                <Field label="Số điện thoại" required error={errors.phone?.message}>
                  <input
                    type="tel"
                    maxLength={20}
                    className={inputCls}
                    placeholder="09xx xxx xxx"
                    {...register("phone")}
                  />
                </Field>
                <Field label="Khu vực làm việc mong muốn" error={errors.region?.message}>
                  <input
                    type="text"
                    maxLength={100}
                    className={inputCls}
                    placeholder="VD: Hà Nội, TP.HCM"
                    {...register("region")}
                  />
                </Field>
                <Field label="Kinh nghiệm làm việc" full error={errors.experience?.message}>
                  <input
                    type="text"
                    maxLength={200}
                    className={inputCls}
                    placeholder="VD: 2 năm sale mỹ phẩm"
                    {...register("experience")}
                  />
                </Field>
                <Field label="Giới thiệu bản thân" full error={errors.message?.message}>
                  <textarea
                    rows={4}
                    maxLength={1000}
                    className={inputCls}
                    placeholder="Hãy chia sẻ về bản thân, kinh nghiệm và mong muốn của bạn..."
                    {...register("message")}
                  />
                </Field>

                <div className="sm:col-span-2">
                  <label className="text-sm font-medium text-foreground mb-1.5 block">
                    Upload CV <span className="text-primary">*</span>{" "}
                    <span className="text-muted-foreground font-normal">(PDF, DOC, DOCX)</span>
                  </label>
                  <label className="flex items-center gap-3 rounded-xl border-2 border-dashed border-border bg-muted/40 px-4 py-5 cursor-pointer hover:border-primary/50 hover:bg-muted/70 transition">
                    <span className="h-10 w-10 shrink-0 rounded-lg bg-primary/10 grid place-items-center">
                      <Upload className="h-5 w-5 text-primary" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-medium">Kéo thả file hoặc nhấn để chọn</div>
                      <div className="text-xs text-muted-foreground">Tối đa 10MB</div>
                    </div>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className="hidden"
                      {...register("cv")}
                    />
                  </label>
                </div>

                <div className="sm:col-span-2">
                  <label className="flex items-start gap-3 text-sm text-foreground/80">
                    <input
                      type="checkbox"
                      className="mt-0.5 h-4 w-4 rounded border-border text-primary focus:ring-primary"
                      {...register("consent")}
                    />
                    <span>
                      Tôi đồng ý cho <strong>HYUNJIN C&T</strong> lưu trữ thông tin tuyển dụng của
                      tôi.
                    </span>
                  </label>
                  {errors.consent?.message && (
                    <p className="mt-1.5 text-sm text-destructive">{errors.consent.message}</p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                disabled={submitState === "loading"}
                className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-soft hover:opacity-90 active:scale-[0.99] transition disabled:opacity-70"
              >
                {submitState === "loading" ? (
                  <>
                    ĐANG XỬ LÝ <Loader2 className="h-5 w-5 animate-spin" />
                  </>
                ) : (
                  <>
                    GỬI HỒ SƠ NGAY <Send className="h-4 w-4" />
                  </>
                )}
              </button>
            </>
          )}
        </form>
      </div>
    </section>
  );
}
