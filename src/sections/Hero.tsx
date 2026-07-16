import { ChevronDown, MessageCircle, Star } from "lucide-react";
import { WHATSAPP_URL, heroAvatars } from "@/data";

function PhoneMockup() {
  return (
    <div className="relative mx-auto hidden w-full max-w-sm md:block">
      <div
        className="relative mx-auto aspect-[9/18] w-64 rounded-[2.5rem] bg-slate-900 p-3 shadow-2xl"
        style={{ transform: "rotateY(-8deg) rotate(2deg)" }}
      >
        <div className="h-full w-full overflow-hidden rounded-[2rem] bg-white">
          <div className="flex items-center gap-2 bg-whatsapp px-4 py-3 text-white">
            <div className="grid h-8 w-8 place-items-center rounded-full bg-white/20 text-xs font-bold">
              KM
            </div>
            <div>
              <div className="text-xs font-semibold">KSU Market Bot</div>
              <div className="text-[10px] opacity-80">online</div>
            </div>
          </div>
          <div className="space-y-2 p-3">
            <div className="max-w-[75%] rounded-2xl rounded-tl-sm bg-slate-100 px-3 py-2 text-[11px]">
              Hi 👋 What are you looking for today?
            </div>
            <div className="ml-auto max-w-[75%] rounded-2xl rounded-tr-sm bg-green-100 px-3 py-2 text-[11px]">
              I want to sell my textbook
            </div>
            <div className="max-w-[75%] rounded-2xl rounded-tl-sm bg-slate-100 px-3 py-2 text-[11px]">
              Great! Which course? 📚
            </div>
            <div className="ml-auto max-w-[75%] rounded-2xl rounded-tr-sm bg-green-100 px-3 py-2 text-[11px]">
              GST 101
            </div>
          </div>
        </div>
      </div>

      <div className="absolute -right-4 top-8 animate-float rounded-2xl bg-white px-3 py-2 text-xs font-semibold shadow-xl">
        📱 Infinix Hot 10
        <div className="text-primary">₦28,000</div>
      </div>
      <div className="absolute -left-4 bottom-16 animate-float-delayed rounded-2xl bg-white px-3 py-2 text-xs font-semibold shadow-xl">
        📚 GST 101
        <div className="text-primary">₦1,500</div>
      </div>
      <div className="absolute -bottom-2 right-8 animate-sparkle text-2xl">✨</div>
      <div
        className="absolute -left-2 top-24 animate-sparkle text-xl"
        style={{ animationDelay: "0.7s" }}
      >
        ✨
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] px-4 md:px-6">
      <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-40 h-96 w-96 rounded-full bg-gold/30 blur-3xl" />

      <div className="mx-auto grid max-w-[1280px] items-center gap-12 py-14 md:grid-cols-2 md:py-24">
        <div className="animate-fade-up">
          <span className="inline-block rounded-full bg-gold/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-gold-dark">
            🎓 For KSU Students, By KSU Students
          </span>

          <h1 className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl lg:text-6xl">
            <span className="text-primary">Buy &amp; Sell</span>
            <br />
            <span className="text-foreground">on Campus.</span>
            <br />
            <span className="inline-block -rotate-2 text-gold-dark">
              No Stress.
            </span>
          </h1>

          <p className="mt-5 max-w-[480px] text-base text-muted-foreground md:text-lg">
            The safest way to trade textbooks, phones, furniture &amp; more at
            Kwara State University. All through WhatsApp.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#trending"
              className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-float transition hover:scale-[1.02] hover:bg-primary-dark active:scale-[0.98]"
            >
              Browse Items
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-[1.02] hover:bg-whatsapp-dark"
            >
              <MessageCircle className="h-4 w-4" />
              Start on WhatsApp
            </a>
            <a
              href="#how-it-works"
              className="text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              How It Works
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
            <div className="flex items-center">
              {heroAvatars.map((a, i) => (
                <div
                  key={a.initial}
                  className={`grid h-8 w-8 place-items-center rounded-full border-2 border-white text-xs font-semibold text-white shadow ${
                    i > 0 ? "-ml-2" : ""
                  }`}
                  style={{ backgroundColor: a.color }}
                >
                  {a.initial}
                </div>
              ))}
              <span className="ml-3 font-medium text-foreground">
                500+ students trading
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Star className="h-4 w-4 fill-gold text-gold" />
              <span className="font-semibold text-foreground">4.8</span>
              <span>from 200+ reviews</span>
            </div>
          </div>
        </div>

        <PhoneMockup />
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-6 flex justify-center text-muted-foreground">
        <div className="flex flex-col items-center text-xs">
          <span>Scroll to explore</span>
          <ChevronDown className="mt-1 h-4 w-4 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
