import { Heart, MapPin, ShieldCheck, Star } from "lucide-react";
import { Link } from "react-router";
import type { Listing } from "@/types";

export default function ListingCard({ listing }: { listing: Listing }) {
  const listingId = listing._id ?? listing.id;

  return (
    <div className="min-w-[280px] snap-start md:min-w-0">
      <Link
        to={`/listing/${listingId}`}
        className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <div
            className="h-full w-full transition-transform duration-500 group-hover:scale-105"
            style={{ background: listing.gradient }}
            aria-label={listing.title}
          />
          <span
            className={`absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium backdrop-blur ${listing.conditionText}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${listing.conditionDot}`} />
            {listing.condition}
          </span>
          {listing.featured && (
            <span className="absolute right-3 top-3 rounded-full bg-gold px-2.5 py-1 text-xs font-bold text-primary-dark shadow">
              ★ Featured
            </span>
          )}
          <button
            className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-white/80 backdrop-blur transition hover:bg-red-50 hover:text-red-500"
            aria-label="Save to favorites"
          >
            <Heart className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-1 flex-col gap-2 p-4">
          <h3 className="line-clamp-1 text-base font-semibold text-foreground">
            {listing.title}
          </h3>
          <div className="text-xl font-bold text-primary">{listing.price}</div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="h-3.5 w-3.5" />
            {listing.location}
          </div>
          <div className="mt-1 flex items-center gap-2">
            <div className="grid h-7 w-7 place-items-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
              {listing.sellerInitial}
            </div>
            <span className="truncate text-xs font-medium">
              {listing.seller}
            </span>
            <ShieldCheck className="h-3.5 w-3.5 text-success" />
            <span className="ml-auto inline-flex items-center gap-0.5 text-xs text-muted-foreground">
              <Star className="h-3 w-3 fill-gold text-gold" />
              {listing.rating}
            </span>
          </div>
          <div className="mt-2 rounded-lg bg-primary/5 py-2 text-center text-sm font-semibold text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
            Interested
          </div>
        </div>
      </Link>
    </div>
  );
}
