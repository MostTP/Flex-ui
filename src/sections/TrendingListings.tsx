import { useEffect, useState } from "react";
import ListingCard from "./ListingCard";
import { fetchFeaturedListings } from "@/lib/api";
import type { Listing } from "@/types";

export default function TrendingListings() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadFeatured = async () => {
      setLoading(true);
      try {
        const response = await fetchFeaturedListings();
        setListings(response.data || []);
      } catch (err) {
        console.error('Unable to load featured listings', err);
      } finally {
        setLoading(false);
      }
    };
    void loadFeatured();
  }, []);

  return (
    <section id="trending" className="mx-auto max-w-[1280px] px-4 py-16 md:px-6">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Trending Now 🔥</h2>
        <a href="/browse" className="group text-sm font-medium text-primary">
          View All{" "}
          <span className="inline-block transition-transform group-hover:translate-x-1">
            →
          </span>
        </a>
      </div>

      <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0">
        {loading ? (
          <div className="min-h-[240px] w-full rounded-3xl bg-slate-100 p-10 text-center text-slate-500 md:col-span-4">
            Loading featured listings...
          </div>
        ) : (
          listings.map((listing, index) => (
            <ListingCard key={listing.id ?? String(index)} listing={listing} />
          ))
        )}
      </div>
    </section>
  );
}
