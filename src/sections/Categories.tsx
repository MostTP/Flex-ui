import { categories } from "@/data";

export default function Categories() {
  return (
    <section id="categories" className="mx-auto max-w-[1280px] px-4 py-16 md:px-6">
      <div className="mb-8">
        <h2 className="text-2xl font-semibold md:text-3xl">
          What are you looking for?
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Browse by category or search everything
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {categories.map((cat) => (
          <a
            key={cat.name}
            href="#trending"
            className="group relative flex aspect-square flex-col rounded-2xl border bg-white p-5 transition-all duration-200 hover:-translate-y-2 hover:shadow-card-hover md:aspect-[4/3]"
          >
            <span className="absolute right-3 top-3 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
              {cat.items}
            </span>
            <div
              className={`grid h-12 w-12 place-items-center rounded-xl ${cat.iconBg} transition-transform group-hover:scale-110`}
            >
              <cat.icon className={`h-6 w-6 ${cat.iconColor}`} />
            </div>
            <div className="mt-auto">
              <div className="text-base font-semibold transition-colors group-hover:text-primary">
                {cat.name}
              </div>
              <div className="mt-0.5 text-xs text-muted-foreground">
                {cat.description}
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
