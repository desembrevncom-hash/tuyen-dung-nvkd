import { jobItems } from "@/data/recruitment";

export function JobSection() {
  return (
    <section id="job" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">
            Mô tả công việc
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold">Bạn sẽ làm gì tại HYUNJIN C&T?</h2>
          <p className="mt-4 text-muted-foreground">
            Một vai trò đa dạng, năng động — nơi bạn vừa chăm sóc khách hàng, vừa kiến tạo cơ hội
            kinh doanh mới.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {jobItems.map(({ icon: Icon, text }, i) => (
            <div
              key={i}
              className="group relative bg-card rounded-2xl p-6 border border-border hover:shadow-card transition-all hover:-translate-y-1"
            >
              <div className="h-12 w-12 rounded-xl bg-gradient-soft grid place-items-center shadow-soft mb-4">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <p className="text-foreground/85 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
