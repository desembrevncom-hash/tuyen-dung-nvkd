import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Sparkles, Users, Target, MessageCircle, TrendingUp,
  CheckCircle2, Wallet, GraduationCap, Gift, Shield, PartyPopper, Rocket,
  Mail, Upload, Send,
} from "lucide-react";
import heroTeam from "@/assets/hero-team.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tuyển Dụng HYUNJIN C&T – Gia Nhập Đội Ngũ Ngành Làm Đẹp" },
      { name: "description", content: "HYUNJIN C&T tuyển dụng nhân viên kinh doanh mỹ phẩm & thẩm mỹ viện. Lương 7-10tr + thưởng, đào tạo bài bản, phụ cấp đầy đủ." },
    ],
  }),
  component: Landing,
});

const jobItems = [
  { icon: Users, text: "Chăm sóc, duy trì và phát triển hệ thống khách hàng spa, thẩm mỹ viện." },
  { icon: MessageCircle, text: "Tư vấn sản phẩm, hỗ trợ khách hàng trong quá trình sử dụng." },
  { icon: Target, text: "Tìm kiếm và mở rộng tệp khách hàng mới." },
  { icon: Sparkles, text: "Tiếp nhận và xử lý các phản hồi, khiếu nại của khách hàng." },
  { icon: TrendingUp, text: "Thu thập thông tin thị trường và đề xuất giải pháp phát triển kinh doanh." },
];

const requirements = [
  "Có kinh nghiệm sale trong lĩnh vực mỹ phẩm hoặc làm đẹp.",
  "Kỹ năng giao tiếp, đàm phán tốt.",
  "Năng động, chăm chỉ và yêu thích công việc kinh doanh.",
  "Sẵn sàng đi thị trường để phát triển khách hàng mới.",
];

const benefits = [
  { icon: Wallet, title: "Thu nhập", desc: "Lương cơ bản 7 – 10 triệu + thưởng doanh số theo quy định công ty." },
  { icon: GraduationCap, title: "Đào tạo", desc: "Được đào tạo bài bản, nâng cao kỹ năng và trình độ nghiệp vụ." },
  { icon: Gift, title: "Phụ cấp", desc: "Ăn trưa, xăng xe, điện thoại, công tác phí." },
  { icon: Shield, title: "Chế độ", desc: "BHXH đầy đủ theo quy định, quyền lợi theo Luật Lao động." },
  { icon: PartyPopper, title: "Văn hóa", desc: "Team Building, Year End Party, sinh nhật nhân viên, hoạt động nội bộ." },
  { icon: Rocket, title: "Phát triển", desc: "Lộ trình thăng tiến rõ ràng, môi trường trẻ trung và sáng tạo." },
];

const inputCls =
  "w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition";

function Field({ label, required, full, children }: { label: string; required?: boolean; full?: boolean; children: React.ReactNode }) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label className="text-sm font-medium text-foreground mb-1.5 block">
        {label} {required && <span className="text-primary">*</span>}
      </label>
      {children}
    </div>
  );
}

function Landing() {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* NAV */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-background/70 border-b border-border/60">
        <div className="mx-auto max-w-7xl px-5 md:px-8 h-16 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2">
            <span className="inline-grid place-items-center h-9 w-9 rounded-full bg-gradient-soft shadow-soft">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </span>
            <span className="font-display text-lg font-semibold tracking-tight">HYUNJIN <span className="text-primary">C&T</span></span>
          </a>
          <nav className="hidden md:flex items-center gap-7 text-sm text-muted-foreground">
            <a href="#job" className="hover:text-foreground transition">Công việc</a>
            <a href="#req" className="hover:text-foreground transition">Yêu cầu</a>
            <a href="#benefits" className="hover:text-foreground transition">Quyền lợi</a>
            <a href="#apply" className="hover:text-foreground transition">Ứng tuyển</a>
          </nav>
          <a href="#apply" className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-soft hover:opacity-90 transition">
            Ứng tuyển
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="top" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-primary/30 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-secondary/40 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 md:px-8 pt-16 pb-20 md:pt-24 md:pb-28 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-card/80 backdrop-blur px-4 py-1.5 text-xs font-medium text-foreground/80 border border-border/60">
              <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              HYUNJIN C&T đang tuyển dụng
            </span>
            <h1 className="mt-5 text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Gia Nhập <span className="text-primary">HYUNJIN C&T</span>
              <br />
              <span className="text-foreground/90">Cùng Kiến Tạo Thành Công</span>
              <br />
              <span className="bg-gradient-to-r from-primary to-secondary-foreground bg-clip-text text-transparent">Trong Ngành Làm Đẹp</span>
            </h1>
            <p className="mt-6 text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed">
              Chúng tôi đang tìm kiếm những ứng viên năng động, yêu thích kinh doanh và mong muốn phát triển sự nghiệp
              trong lĩnh vực mỹ phẩm & thẩm mỹ viện.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#apply" className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-primary-foreground shadow-soft hover:scale-[1.02] active:scale-[0.98] transition">
                Ứng Tuyển Ngay <Send className="h-4 w-4" />
              </a>
              <a href="#benefits" className="inline-flex items-center gap-2 rounded-full bg-card px-7 py-3.5 text-base font-medium text-foreground border border-border hover:bg-muted transition">
                Xem quyền lợi
              </a>
            </div>
            <div className="mt-10 flex items-center gap-6 sm:gap-8 text-sm">
              <div>
                <div className="text-2xl font-display font-bold text-primary">7–10tr</div>
                <div className="text-muted-foreground">Lương cơ bản</div>
              </div>
              <div className="h-10 w-px bg-border" />
              <div>
                <div className="text-2xl font-display font-bold text-primary">100%</div>
                <div className="text-muted-foreground">BHXH đầy đủ</div>
              </div>
              <div className="h-10 w-px bg-border" />
              <div>
                <div className="text-2xl font-display font-bold text-primary">∞</div>
                <div className="text-muted-foreground">Thăng tiến</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-soft border border-card">
              <img
                src={heroTeam}
                alt="Đội ngũ HYUNJIN C&T trong môi trường K-Beauty hiện đại"
                width={1600}
                height={1100}
                className="w-full h-full object-cover aspect-[4/3]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-card rounded-2xl shadow-card p-4 border border-border max-w-[200px]">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 shrink-0 rounded-full bg-secondary grid place-items-center">
                  <Sparkles className="h-5 w-5 text-secondary-foreground" />
                </div>
                <div className="min-w-0">
                  <div className="font-semibold text-sm">K-Beauty Team</div>
                  <div className="text-xs text-muted-foreground truncate">Trẻ trung & Chuyên nghiệp</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION A — JOB */}
      <section id="job" className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">Mô tả công việc</span>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold">Bạn sẽ làm gì tại HYUNJIN C&T?</h2>
            <p className="mt-4 text-muted-foreground">Một vai trò đa dạng, năng động — nơi bạn vừa chăm sóc khách hàng, vừa kiến tạo cơ hội kinh doanh mới.</p>
          </div>

          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {jobItems.map(({ icon: Icon, text }, i) => (
              <div key={i} className="group relative bg-card rounded-2xl p-6 border border-border hover:shadow-card transition-all hover:-translate-y-1">
                <div className="h-12 w-12 rounded-xl bg-gradient-soft grid place-items-center shadow-soft mb-4">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <p className="text-foreground/85 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION C — REQUIREMENTS */}
      <section id="req" className="py-20 md:py-28 bg-muted/40">
        <div className="mx-auto max-w-7xl px-5 md:px-8 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">Yêu cầu ứng viên</span>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold">Chúng tôi tìm kiếm ai?</h2>
            <p className="mt-4 text-muted-foreground max-w-md">
              Nếu bạn đam mê ngành làm đẹp và muốn xây dựng sự nghiệp bền vững — đây là nơi dành cho bạn.
            </p>
            <ul className="mt-8 space-y-4">
              {requirements.map((r, i) => (
                <li key={i} className="flex items-start gap-4 bg-card rounded-xl p-4 border border-border shadow-card">
                  <span className="shrink-0 h-7 w-7 rounded-full bg-primary grid place-items-center mt-0.5">
                    <CheckCircle2 className="h-4 w-4 text-primary-foreground" />
                  </span>
                  <span className="text-foreground/85 leading-relaxed">{r}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="aspect-square max-w-md mx-auto rounded-[2rem] bg-gradient-soft p-8 shadow-soft border border-card relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/20" />
              <div className="relative h-full flex flex-col justify-between">
                <div className="flex items-center gap-2 text-foreground/80">
                  <Sparkles className="h-5 w-5 text-primary" />
                  <span className="font-display text-lg">K-Beauty Career</span>
                </div>
                <div>
                  <p className="font-display text-3xl md:text-4xl font-bold text-foreground leading-tight">
                    "Đam mê là điểm khởi đầu — kỷ luật là con đường."
                  </p>
                  <p className="mt-4 text-sm text-muted-foreground">— HYUNJIN C&T</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION D — BENEFITS */}
      <section id="benefits" className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">Chính sách & quyền lợi</span>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold">Quyền lợi khi gia nhập HYUNJIN C&T</h2>
            <p className="mt-4 text-muted-foreground">Chúng tôi đầu tư vào con người — vì con người là tài sản quý giá nhất.</p>
          </div>

          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map(({ icon: Icon, title, desc }, i) => (
              <div key={i} className="relative bg-card rounded-3xl p-7 border border-border hover:shadow-soft transition-all hover:-translate-y-1 overflow-hidden">
                <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-gradient-soft opacity-50 blur-2xl" />
                <div className="relative">
                  <div className="h-14 w-14 rounded-2xl bg-primary/10 grid place-items-center mb-5">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-display font-semibold mb-2">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION E + FORM */}
      <section id="apply" className="py-20 md:py-28 bg-gradient-soft relative overflow-hidden">
        <div className="absolute top-0 right-0 h-80 w-80 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-secondary/30 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-5 md:px-8 grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2">
            <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">Cách thức ứng tuyển</span>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold">Ứng tuyển ngay hôm nay</h2>
            <p className="mt-5 text-foreground/80 leading-relaxed">
              Gửi CV của bạn ngay bên dưới. Nếu có bất kỳ thắc mắc nào, hãy chia sẻ trong phần mô tả để chúng tôi hiểu bạn hơn.
            </p>
            <p className="mt-4 text-foreground/80 leading-relaxed">
              Đội ngũ HYUNJIN C&T sẽ xem xét hồ sơ và liên hệ với bạn sớm nhất để có buổi trò chuyện giúp hai bên hiểu nhau hơn.
              Chúng tôi rất mong được đồng hành cùng bạn trong hành trình phát triển sự nghiệp.
            </p>

            <div className="mt-8 rounded-2xl bg-card border border-border p-5 shadow-card">
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 shrink-0 rounded-xl bg-primary/10 grid place-items-center">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <div className="text-sm min-w-0">
                  <p className="font-semibold mb-1">Gặp lỗi khi gửi CV?</p>
                  <p className="text-muted-foreground">Vui lòng gửi CV trực tiếp qua email:</p>
                  <a href="mailto:tuyendung.hjcnt.vn@gmail.com" className="mt-1 inline-block font-medium text-primary hover:underline break-all">
                    tuyendung.hjcnt.vn@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* FORM */}
          <form onSubmit={onSubmit} className="lg:col-span-3 bg-card rounded-3xl border border-border shadow-soft p-6 md:p-9">
            <h3 className="text-2xl md:text-3xl font-display font-bold">Nộp Hồ Sơ Ứng Tuyển</h3>
            <p className="text-sm text-muted-foreground mt-1">Điền thông tin bên dưới — chúng tôi sẽ phản hồi trong vòng 3 ngày làm việc.</p>

            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              <Field label="Họ và tên" required>
                <input required type="text" maxLength={100} className={inputCls} placeholder="Nguyễn Văn A" />
              </Field>
              <Field label="Email" required>
                <input required type="email" maxLength={255} className={inputCls} placeholder="email@example.com" />
              </Field>
              <Field label="Số điện thoại" required>
                <input required type="tel" maxLength={20} className={inputCls} placeholder="09xx xxx xxx" />
              </Field>
              <Field label="Khu vực làm việc mong muốn">
                <input type="text" maxLength={100} className={inputCls} placeholder="VD: Hà Nội, TP.HCM" />
              </Field>
              <Field label="Kinh nghiệm làm việc" full>
                <input type="text" maxLength={200} className={inputCls} placeholder="VD: 2 năm sale mỹ phẩm" />
              </Field>
              <Field label="Giới thiệu bản thân" full>
                <textarea rows={4} maxLength={1000} className={inputCls} placeholder="Hãy chia sẻ về bản thân, kinh nghiệm và mong muốn của bạn..." />
              </Field>

              <div className="sm:col-span-2">
                <label className="text-sm font-medium text-foreground mb-1.5 block">
                  Upload CV <span className="text-muted-foreground font-normal">(PDF, DOC, DOCX)</span>
                </label>
                <label className="flex items-center gap-3 rounded-xl border-2 border-dashed border-border bg-muted/40 px-4 py-5 cursor-pointer hover:border-primary/50 hover:bg-muted/70 transition">
                  <span className="h-10 w-10 shrink-0 rounded-lg bg-primary/10 grid place-items-center">
                    <Upload className="h-5 w-5 text-primary" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-medium">Kéo thả file hoặc nhấn để chọn</div>
                    <div className="text-xs text-muted-foreground">Tối đa 10MB</div>
                  </div>
                  <input type="file" accept=".pdf,.doc,.docx" className="hidden" />
                </label>
              </div>

              <label className="sm:col-span-2 flex items-start gap-3 text-sm text-foreground/80">
                <input required type="checkbox" className="mt-0.5 h-4 w-4 rounded border-border text-primary focus:ring-primary" />
                <span>Tôi đồng ý cho <strong>HYUNJIN C&T</strong> lưu trữ thông tin tuyển dụng của tôi.</span>
              </label>
            </div>

            <button
              type="submit"
              className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-soft hover:opacity-90 active:scale-[0.99] transition"
            >
              {submitted ? "✓ Đã gửi hồ sơ thành công!" : "GỬI HỒ SƠ NGAY"}
              {!submitted && <Send className="h-4 w-4" />}
            </button>
            {submitted && (
              <p className="mt-3 text-center text-sm text-muted-foreground">
                Cảm ơn bạn! HYUNJIN C&T sẽ liên hệ trong thời gian sớm nhất.
              </p>
            )}
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-foreground text-background py-14">
        <div className="mx-auto max-w-7xl px-5 md:px-8 grid md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-grid place-items-center h-9 w-9 rounded-full bg-primary">
                <Sparkles className="h-4 w-4 text-primary-foreground" />
              </span>
              <span className="font-display text-xl font-semibold">HYUNJIN C&T</span>
            </div>
            <p className="mt-4 text-sm text-background/70 leading-relaxed max-w-xs">
              Đồng hành cùng sự phát triển của ngành làm đẹp Việt Nam.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-background/90">Liên hệ tuyển dụng</h4>
            <a href="mailto:tuyendung.hjcnt.vn@gmail.com" className="mt-3 inline-flex items-center gap-2 text-sm text-background/80 hover:text-background transition break-all">
              <Mail className="h-4 w-4 shrink-0" />
              tuyendung.hjcnt.vn@gmail.com
            </a>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-background/90">Khám phá</h4>
            <ul className="mt-3 space-y-2 text-sm text-background/70">
              <li><a href="#job" className="hover:text-background transition">Mô tả công việc</a></li>
              <li><a href="#benefits" className="hover:text-background transition">Quyền lợi</a></li>
              <li><a href="#apply" className="hover:text-background transition">Ứng tuyển</a></li>
            </ul>
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-5 md:px-8 mt-10 pt-6 border-t border-background/10 text-xs text-background/60 flex flex-wrap justify-between gap-2">
          <span>Copyright © 2025 HYUNJIN C&T. All rights reserved.</span>
          <span>Made with ♡ for K-Beauty</span>
        </div>
      </footer>
    </div>
  );
}
