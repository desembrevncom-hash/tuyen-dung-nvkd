import { CheckCircle2, Sparkles } from "lucide-react";
import { requirements } from "@/data/recruitment";

export function RequirementsSection() {
  return (
    <section id="req" className="py-20 md:py-28 bg-muted/40">
      <div className="mx-auto max-w-7xl px-5 md:px-8 grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">
            Yêu cầu ứng viên
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold">Chúng tôi tìm kiếm ai?</h2>
          <p className="mt-4 text-muted-foreground max-w-md">
            Nếu bạn đam mê ngành làm đẹp và muốn xây dựng sự nghiệp bền vững — đây là nơi dành cho
            bạn.
          </p>
          <ul className="mt-8 space-y-4">
            {requirements.map((r, i) => (
              <li
                key={i}
                className="flex items-start gap-4 bg-card rounded-xl p-4 border border-border shadow-card"
              >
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
  );
}
