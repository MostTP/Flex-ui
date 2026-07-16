import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router';
import { fetchListings } from '@/lib/api';
import ListingCard from '@/sections/ListingCard';
import Header from '@/sections/Header';
import Footer from '@/sections/Footer';
import type { Listing } from '@/types';

const categories = [
  { label: 'All', value: '' },
  { label: 'Electronics', value: 'electronics' },
  { label: 'Textbooks', value: 'textbooks' },
  { label: 'Furniture', value: 'furniture' },
  { label: 'Fashion', value: 'fashion' },
  { label: 'Appliances', value: 'appliances' },
  { label: 'Sports', value: 'sports' },
  { label: 'Others', value: 'others' }
];

const sortOptions = [
  { label: 'Newest', value: 'createdAt' },
  { label: 'Price: Low to High', value: 'price' },
  { label: 'Price: High to Low', value: 'price_desc' },
  { label: 'Most Viewed', value: 'views' }
];

const conditions = [
  { label: 'All', value: '' },
  { label: 'Excellent', value: 'excellent' },
  { label: 'Good', value: 'good' },
  { label: 'Fair', value: 'fair' },
  { label: 'Poor', value: 'poor' }
];

export default function Browse() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [condition, setCondition] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');
  const order: 'desc' | 'asc' = 'desc';
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const query = useMemo(() => ({
    search,
    category,
    condition,
    sortBy: sortBy === 'price_desc' ? 'price' : sortBy,
    order: sortBy === 'price_desc' ? 'desc' : order
  }), [search, category, condition, sortBy, order]);

  useEffect(() => {
    const controller = new AbortController();
    const loadListings = async () => {
      setLoading(true);
      setError('');

      try {
        const response = await fetchListings(query);
        setListings(response.data || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unable to fetch listings');
      } finally {
        setLoading(false);
      }
    };

    void loadListings();
    return () => controller.abort();
  }, [query]);

  return (
    <>
      <Header />
      <main className="mx-auto max-w-[1280px] px-4 py-24 md:px-6">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-primary">Browse Marketplace</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900">
              Find campus deals on books, electronics, furniture and more.
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">
              Filter by category, condition, and price. Tap any listing to see details and contact the seller safely.
            </p>
          </div>
          <Link
            to="/sell"
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-primary-dark"
          >
            Sell an item
          </Link>
        </div>

        <div className="grid gap-8 xl:grid-cols-[280px_minmax(0,1fr)]">
          <aside className="space-y-6 rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
            <div>
              <label className="text-sm font-semibold text-slate-900">Search</label>
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search items, title or description"
                className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
              />
            </div>

            <div>
              <p className="text-sm font-semibold text-slate-900">Category</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {categories.map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setCategory(item.value)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition ${category === item.value ? 'bg-primary text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold text-slate-900">Condition</p>
              <div className="mt-3 grid gap-2">
                {conditions.map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setCondition(item.value)}
                    className={`w-full rounded-2xl px-4 py-3 text-left text-sm font-medium transition ${condition === item.value ? 'bg-primary text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold text-slate-900">Sort</p>
              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </aside>

          <section className="space-y-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-slate-500">Showing {listings.length} results</p>
                <h2 className="text-2xl font-semibold text-slate-900">Marketplace listings</h2>
              </div>
              <p className="text-sm text-slate-500">Scroll horizontally or use filters to refine results.</p>
            </div>

            {loading ? (
              <div className="rounded-[32px] border border-slate-200 bg-white p-10 text-center text-slate-500 shadow-sm">
                Loading listings...
              </div>
            ) : error ? (
              <div className="rounded-[32px] border border-red-200 bg-red-50 p-8 text-center text-red-700 shadow-sm">
                {error}
              </div>
            ) : listings.length === 0 ? (
              <div className="rounded-[32px] border border-slate-200 bg-white p-10 text-center text-slate-500 shadow-sm">
                No listings matched your filters.
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {listings.map((listing) => (
                  <ListingCard key={listing._id ?? listing.id} listing={listing} />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
