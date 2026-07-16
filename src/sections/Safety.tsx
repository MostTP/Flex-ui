import { ShieldCheck } from "lucide-react";
import { safetyPoints } from "@/data";

export default function Safety() {
  return (
    <section className="bg-primary px-4 py-20 text-white md:px-6">
      <div className="mx-auto grid max-w-[1280px] items-center gap-12 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold md:text-3xl">
            Your Safety is Our Priority 🛡️
          </h2>
          <p className="mt-2 text-white/70">
            Every transaction is protected by our trust layer.
          </p>
          <ul className="mt-6 space-y-3 text-sm">
            {safetyPoints.map((point) => (
              <li key={point} className="flex items-center gap-2 font-medium">
                ✅ {point}
              </li>
            ))}
          </ul>
          <a
            href="#how-it-works"
            className="mt-6 inline-flex items-center rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-primary transition hover:scale-[1.02]"
          >
            Learn More →
          </a>
        </div>

        <div className="relative mx-auto flex h-72 w-full max-w-sm items-center justify-center">
          <ShieldCheck className="h-48 w-48 animate-float text-gold" />
          <div className="absolute right-0 top-2 rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold backdrop-blur">
            🟢 Trusted 85/100
          </div>
          <div className="absolute right-4 top-24 rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold backdrop-blur">
            ⭐ 4.8 Rating
          </div>
          <div className="absolute bottom-4 left-0 rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold backdrop-blur">
            ✓ Verified
          </div>
        </div>
      </div>
    </section>
  );
}
