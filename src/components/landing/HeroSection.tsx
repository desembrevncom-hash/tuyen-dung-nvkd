import { Send, Sparkles } from "lucide-react";

export function HeroSection() {
  return (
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
            Gia Nhập <span className="text-foreground/90">Team Mỹ Phẩm Hàn Quốc</span>
            <br />
            <span className="bg-gradient-to-r from-primary to-secondary-foreground bg-clip-text text-transparent">
              Desembre
            </span>
          </h1>
          <p className="mt-6 text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed">
            Chúng tôi đang tìm kiếm những ứng viên năng động, yêu thích kinh doanh và mong muốn phát
            triển sự nghiệp trong lĩnh vực mỹ phẩm & thẩm mỹ viện.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#apply"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-primary-foreground shadow-soft hover:scale-[1.02] active:scale-[0.98] transition"
            >
              Ứng Tuyển Ngay <Send className="h-4 w-4" />
            </a>
            <a
              href="#benefits"
              className="inline-flex items-center gap-2 rounded-full bg-card px-7 py-3.5 text-base font-medium text-foreground border border-border hover:bg-muted transition"
            >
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
              src="/481059683_611073005105052_4303975335520159425_n.jpg"
              alt="Đội ngũ HYUNJIN C&T"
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
                <div className="text-xs text-muted-foreground truncate">
                  Trẻ trung & Chuyên nghiệp
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
