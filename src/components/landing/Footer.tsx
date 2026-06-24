import { Mail, Sparkles } from "lucide-react";

export function Footer() {
  return (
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
          <h4 className="text-sm font-semibold uppercase tracking-wider text-background/90">
            Liên hệ tuyển dụng
          </h4>
          <a
            href="mailto:tuyendung.hjcnt.vn@gmail.com"
            className="mt-3 inline-flex items-center gap-2 text-sm text-background/80 hover:text-background transition break-all"
          >
            <Mail className="h-4 w-4 shrink-0" />
            tuyendung.hjcnt.vn@gmail.com
          </a>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-background/90">
            Khám phá
          </h4>
          <ul className="mt-3 space-y-2 text-sm text-background/70">
            <li>
              <a href="#job" className="hover:text-background transition">
                Mô tả công việc
              </a>
            </li>
            <li>
              <a href="#benefits" className="hover:text-background transition">
                Quyền lợi
              </a>
            </li>
            <li>
              <a href="#apply" className="hover:text-background transition">
                Ứng tuyển
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-5 md:px-8 mt-10 pt-6 border-t border-background/10 text-xs text-background/60 flex flex-wrap justify-between gap-2">
        <span>Copyright © 2025 HYUNJIN C&T. All rights reserved.</span>
        <span>Made with ♡ for K-Beauty</span>
      </div>
    </footer>
  );
}
