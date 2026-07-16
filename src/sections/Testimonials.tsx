import { Star } from "lucide-react";
import { testimonials } from "@/data";

export default function Testimonials() {
  return (
    <section className="mx-auto max-w-[1280px] bg-white px-4 py-16 md:px-6">
      <div className="mb-10 text-center">
        <h2 className="text-2xl font-semibold">What Students Say</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Real reviews from real KSU students
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((t) => (
          <div
            key={t.name + t.detail}
            className="rounded-2xl border-l-4 border-primary bg-slate-50 p-6 transition-all hover:border-l-[6px] hover:shadow-md"
          >
            <div className="mb-2 flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < t.stars
                      ? "fill-gold text-gold"
                      : "fill-slate-300 text-slate-300"
                  }`}
                />
              ))}
            </div>
            <p className="text-sm text-slate-700">"{t.quote}"</p>
            <div className="mt-4 flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-full bg-primary text-sm font-semibold text-white">
                {t.initial}
              </div>
              <div>
                <div className="text-sm font-semibold">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.detail}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
