import { createFileRoute } from "@tanstack/react-router";
import { HeroSection } from "@/components/landing/HeroSection";
import { JobSection } from "@/components/landing/JobSection";
import { RequirementsSection } from "@/components/landing/RequirementsSection";
import { BenefitsSection } from "@/components/landing/BenefitsSection";
import { ApplyForm } from "@/components/landing/ApplyForm";
import { Footer } from "@/components/landing/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tuyển Dụng HYUNJIN C&T – Gia Nhập Đội Ngũ Ngành Làm Đẹp" },
      {
        name: "description",
        content:
          "HYUNJIN C&T tuyển dụng nhân viên kinh doanh mỹ phẩm & thẩm mỹ viện. Lương 7-10tr + thưởng, đào tạo bài bản, phụ cấp đầy đủ.",
      },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* NAV */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-background/70 border-b border-border/60">
        <div className="mx-auto max-w-7xl px-5 md:px-8 h-16 flex items-center justify-between">
          <a href="#top" className="flex items-center">
            <img
              src="/logo.svg"
              alt="HYUNJIN Logo"
              className="h-10 md:h-12 w-auto object-contain"
            />
          </a>
          <nav className="hidden md:flex items-center gap-7 text-sm text-muted-foreground">
            <a href="#job" className="hover:text-foreground transition">
              Công việc
            </a>
            <a href="#req" className="hover:text-foreground transition">
              Yêu cầu
            </a>
            <a href="#benefits" className="hover:text-foreground transition">
              Quyền lợi
            </a>
            <a href="#apply" className="hover:text-foreground transition">
              Ứng tuyển
            </a>
          </nav>
          <a
            href="#apply"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-soft hover:opacity-90 transition"
          >
            Ứng tuyển
          </a>
        </div>
      </header>

      <HeroSection />
      <JobSection />
      <RequirementsSection />
      <BenefitsSection />
      <ApplyForm />
      <Footer />
    </div>
  );
}
