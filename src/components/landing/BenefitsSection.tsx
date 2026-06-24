import { benefits } from "@/data/recruitment";

export function BenefitsSection() {
  return (
    <section id="benefits" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">
            Chính sách & quyền lợi
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold">
            Quyền lợi khi gia nhập HYUNJIN C&T
          </h2>
          <p className="mt-4 text-muted-foreground">
            Chúng tôi đầu tư vào con người — vì con người là tài sản quý giá nhất.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={i}
              className="relative bg-card rounded-3xl p-7 border border-border hover:shadow-soft transition-all hover:-translate-y-1 overflow-hidden"
            >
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
  );
}
