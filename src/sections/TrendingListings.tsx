import ListingCard from "./ListingCard";
import { listings } from "@/data";

export default function TrendingListings() {
  return (
    <section id="trending" className="mx-auto max-w-[1280px] px-4 py-16 md:px-6">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Trending Now 🔥</h2>
        <a href="#" className="group text-sm font-medium text-primary">
          View All{" "}
          <span className="inline-block transition-transform group-hover:translate-x-1">
            →
          </span>
        </a>
      </div>

      <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0">
        {listings.map((listing) => (
          <ListingCard key={listing.id} listing={listing} />
        ))}
      </div>
    </section>
  );
}
