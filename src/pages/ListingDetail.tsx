import { ArrowLeft, Heart, MapPin, Share2, Star } from "lucide-react";
import { Link, useParams } from "react-router";
import { useEffect, useState, type FormEvent } from "react";
import Footer from "@/sections/Footer";
import Header from "@/sections/Header";
import { createTransaction, fetchListing } from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";

const DEFAULT_WHATSAPP =
  "https://wa.me/2348000000000?text=Hi%20KSU%20Market";

const formatWhatsAppLink = (phone?: string) => {
  if (!phone) return DEFAULT_WHATSAPP;
  const digits = phone.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent('Hi, I saw your listing on KSU Market and I am interested.')}`;
};

export default function ListingDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [listing, setListing] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [transaction, setTransaction] = useState<any>(null);
  const [priceAgreed, setPriceAgreed] = useState('');
  const [meetupLocation, setMeetupLocation] = useState('Library Front');
  const [meetupTime, setMeetupTime] = useState('');
  const [submittingPurchase, setSubmittingPurchase] = useState(false);

  useEffect(() => {
    if (!id) return;

    const loadListing = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await fetchListing(id);
        setListing(response.data);
        setPriceAgreed(String(response.data.price || ''));
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Listing not found');
      } finally {
        setLoading(false);
      }
    };

    void loadListing();
  }, [id]);

  const handlePurchase = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!id) return;
    setError('');
    setSuccess('');

    if (!priceAgreed || !meetupLocation) {
      setError('Enter the price and meetup location to reserve this item.');
      return;
    }

    setSubmittingPurchase(true);
    try {
      const response = await createTransaction({
        listingId: id,
        priceAgreed: Number(priceAgreed),
        meetupLocation,
        meetupTime: meetupTime || undefined
      });
      setTransaction(response.data);
      setSuccess('Transaction reserved. You can review it on your profile.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to reserve this listing.');
    } finally {
      setSubmittingPurchase(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Header />
        <main className="mx-auto max-w-5xl px-4 py-24 text-center sm:px-6">
          <p className="text-sm font-medium text-slate-500">Loading listing details…</p>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !listing) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Header />
        <main className="mx-auto max-w-5xl px-4 py-20 text-center sm:px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">
            Listing not found
          </p>
          <h1 className="mt-6 text-3xl font-semibold text-slate-900 sm:text-4xl">
            We couldn&apos;t load that item.
          </h1>
          <p className="mt-4 text-sm text-slate-600">
            {error || 'The listing you&apos;re looking for may have been removed or the link is invalid.'}
          </p>
          <Link
            to="/browse"
            className="mt-8 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-primary-dark"
          >
            Back to browse
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const seller = listing.sellerId || listing.seller || {};
  const imageUrl = listing.images?.[0] ?? listing.image ?? '';
  const conditionLabel = listing.condition?.charAt(0).toUpperCase() + listing.condition?.slice(1);
  const isListingAvailable = listing.status === 'active';
  const whatsappLink = formatWhatsAppLink(listing?.sellerId?.phone);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />
      <main className="mx-auto max-w-[1220px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <Link
              to="/browse"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-slate-900"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to browse
            </Link>
            <div className="text-xs uppercase tracking-[0.25em] text-slate-400">
              Home / {listing.category ?? 'Electronics'}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">
              <MapPin className="h-4 w-4" />
              {listing.location}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">
              <Star className="h-4 w-4" />
              {listing.sellerId?.rating ?? listing.rating ?? 0}
            </span>
          </div>
        </div>

        <div className="grid gap-10 xl:grid-cols-[1.5fr_1fr]">
          <section className="space-y-6">
            <div className="overflow-hidden rounded-[32px] bg-slate-100 shadow-sm">
              <div className="aspect-[5/3] bg-cover bg-center" style={{ backgroundImage: imageUrl ? `url(${imageUrl})` : undefined }} />
            </div>

            <div className="grid grid-cols-3 gap-4 sm:grid-cols-3">
              {(listing.images || [imageUrl]).slice(0, 3).map((src: string, index: number) => (
                <div key={index} className="overflow-hidden rounded-[28px] bg-white shadow-sm">
                  <div
                    className="aspect-square bg-cover bg-center transition-all duration-300 hover:scale-[1.03]"
                    style={{ backgroundImage: src ? `url(${src})` : undefined }}
                  />
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <span className="inline-flex items-center gap-2 rounded-full border px-3 py-2 text-sm font-semibold text-slate-700">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  {conditionLabel}
                </span>
                <button
                  type="button"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-primary hover:text-primary"
                  aria-label="Save listing"
                >
                  <Heart className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                    {listing.title}
                  </h1>
                  <p className="mt-2 text-sm text-slate-500">
                    Seller: {seller.name ?? 'Seller'} · {seller.totalSales ?? 0} sales · Trust: {seller.trustScore ?? 0}/100
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    {seller.isVerified ? (
                      <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-emerald-700">
                        Verified seller
                      </span>
                    ) : (
                      <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-slate-600">
                        Unverified seller
                      </span>
                    )}
                    {seller.badges?.includes('top_seller') && (
                      <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-primary">
                        Top seller
                      </span>
                    )}
                    {seller.trustScore >= 80 && (
                      <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-emerald-700">
                        High trust
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-end gap-4">
                  <div className="text-4xl font-bold text-primary">₦{listing.price}</div>
                  {listing.originalPrice && (
                    <div className="text-sm text-slate-500 line-through">
                      ₦{listing.originalPrice}
                    </div>
                  )}
                </div>

                <div className="rounded-3xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
                  {listing.description ?? 'No additional description was provided for this listing.'}
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-50 p-5">
                  <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Condition</p>
                  <p className="mt-2 text-base font-semibold text-slate-900">{conditionLabel}</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-5">
                  <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Item ID</p>
                  <p className="mt-2 text-base font-semibold text-slate-900">{listing._id ?? id}</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-5">
                  <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Posted</p>
                  <p className="mt-2 text-base font-semibold text-slate-900">{new Date(listing.createdAt || listing.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-5">
                  <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Views</p>
                  <p className="mt-2 text-base font-semibold text-slate-900">{listing.views ?? 0}</p>
                </div>
              </div>

              <div className="mt-6 grid gap-3">
                <a
                  href={whatsappLink}
                  className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-emerald-700"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>Chat on WhatsApp</span>
                  <Share2 className="h-4 w-4" />
                </a>

                {user && listing?.sellerId?._id !== user.id ? (
                  isListingAvailable ? (
                    <form onSubmit={handlePurchase} className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-900">Offer price (₦)</label>
                        <input
                          type="number"
                          value={priceAgreed}
                          onChange={(event) => setPriceAgreed(event.target.value)}
                          className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-900">Meetup location</label>
                        <input
                          value={meetupLocation}
                          onChange={(event) => setMeetupLocation(event.target.value)}
                          placeholder="Library Front, Gate A, etc."
                          className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-900">Preferred meetup time</label>
                        <input
                          type="datetime-local"
                          value={meetupTime}
                          onChange={(event) => setMeetupTime(event.target.value)}
                          className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={submittingPurchase}
                        className="inline-flex w-full items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {submittingPurchase ? 'Reserving…' : 'Reserve this item'}
                      </button>
                    </form>
                  ) : (
                    <div className="rounded-3xl bg-yellow-50 px-4 py-3 text-sm text-yellow-700">
                      This listing is currently {listing.status}. Messaging the seller is still available.
                    </div>
                  )
                ) : user && listing?.sellerId?._id === user.id ? (
                  <div className="rounded-3xl bg-slate-50 px-4 py-3 text-sm text-slate-700">
                    This is your listing. You can manage it from your profile.
                  </div>
                ) : (
                  <Link
                    to="/login"
                    className="inline-flex w-full items-center justify-center rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-slate-800"
                  >
                    Login to reserve this item
                  </Link>
                )}

                {success && (
                  <div className="rounded-3xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                    {success}
                  </div>
                )}
                {error && (
                  <div className="rounded-3xl bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error}
                  </div>
                )}
                {transaction && (
                  <div className="rounded-3xl bg-slate-50 p-4 text-sm text-slate-700">
                    <p className="font-semibold text-slate-900">Transaction reserved</p>
                    <p>Price: ₦{transaction.priceAgreed}</p>
                    <p>Meetup: {transaction.meetupLocation}</p>
                    {transaction.meetupTime && <p>Time: {new Date(transaction.meetupTime).toLocaleString()}</p>}
                    <p>Status: {transaction.status}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-slate-900">About this item</h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                {listing.description ??
                  "This item has been well maintained, comes with original packaging, and is available for campus pickup at a verified spot. Contact the seller on WhatsApp to arrange a meeting time."}
              </p>
              <ul className="mt-6 space-y-3 text-sm text-slate-600">
                <li className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-slate-400" />
                  Pickup at a verified campus location
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-slate-400" />
                  Seller has a trusted rating and verified profile
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-slate-400" />
                  Secure communication through WhatsApp before meeting
                </li>
              </ul>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
