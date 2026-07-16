import { steps } from "@/data";

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-slate-50 px-4 py-20 md:px-6">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-12 text-center">
          <h2 className="text-2xl font-bold md:text-3xl">How It Works</h2>
          <p className="mt-2 text-muted-foreground">
            4 simple steps. Zero stress.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-4">
          {steps.map((step) => (
            <div key={step.title} className="text-center">
              <div
                className={`mx-auto grid h-16 w-16 place-items-center rounded-full shadow-lg ${
                  step.gold
                    ? "bg-gold text-primary-dark"
                    : "bg-primary text-white"
                }`}
              >
                <step.icon className="h-7 w-7" />
              </div>
              <div className="mt-4 text-base font-semibold">{step.title}</div>
              <p className="mt-2 text-sm text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
