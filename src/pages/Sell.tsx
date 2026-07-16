import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router';
import Header from '@/sections/Header';
import Footer from '@/sections/Footer';
import { createListing } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';

const categories = [
  'electronics',
  'textbooks',
  'furniture',
  'fashion',
  'appliances',
  'sports',
  'others'
];

const conditions = ['excellent', 'good', 'fair', 'poor'];

const locations = [
  'Library Front',
  'Student Union Building',
  'Gate A (Main Entrance)',
  'College of Pure and Applied Sciences',
  'College of Information and Communication Technology',
  'College of Engineering',
  'College of Education',
  'College of Humanities',
  'College of Management Sciences',
  'School of Postgraduate Studies',
  'Malete Market',
  'Other (specify in description)'
];

export default function Sell() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('electronics');
  const [condition, setCondition] = useState('good');
  const [price, setPrice] = useState('');
  const [originalPrice, setOriginalPrice] = useState('');
  const [location, setLocation] = useState(locations[0]);
  const [images, setImages] = useState<FileList | null>(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (!title || !description || !price || !location) {
      setError('Please fill in all required fields.');
      return;
    }

    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('category', category);
    formData.append('condition', condition);
    formData.append('price', price);
    if (originalPrice) formData.append('originalPrice', originalPrice);
    formData.append('location', location);

    if (images && images.length > 0) {
      Array.from(images).slice(0, 5).forEach((file) => {
        formData.append('images', file);
      });
    }

    setSubmitting(true);

    try {
      const response = await createListing(formData);
      const created = response.data;
      setSuccess('Listing created successfully!');
      setTitle('');
      setDescription('');
      setPrice('');
      setOriginalPrice('');
      setImages(null);
      void navigate(`/listing/${created._id || created.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to create listing.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Header />
        <main className="mx-auto max-w-5xl px-4 py-24 text-center sm:px-6">
          <p className="text-sm font-medium text-slate-500">Checking your account…</p>
        </main>
        <Footer />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Header />
        <main className="mx-auto max-w-3xl px-4 py-28 text-center sm:px-6">
          <p className="text-sm uppercase tracking-[0.3em] text-primary">Sell on KSU Market</p>
          <h1 className="mt-6 text-4xl font-semibold text-slate-900">Login to list your item</h1>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            You need to authenticate with your phone number before you can create a listing.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              to="/login"
              className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-primary-dark"
            >
              Continue to Login
            </Link>
            <Link
              to="/browse"
              className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Browse listings
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-4 py-24 sm:px-6">
        <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
          <div className="mb-8">
            <p className="text-sm uppercase tracking-[0.3em] text-primary">Sell an item</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-900">Create a new listing</h1>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Add details, upload photos, and publish your item for campus shoppers.
            </p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid gap-6 sm:grid-cols-2">
              <label className="space-y-2 text-sm font-medium text-slate-900">
                Title
                <input
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="Infinix Hot 10 — Clean, Boxed"
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
                />
              </label>
              <label className="space-y-2 text-sm font-medium text-slate-900">
                Price (₦)
                <input
                  type="number"
                  value={price}
                  onChange={(event) => setPrice(event.target.value)}
                  placeholder="28000"
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
                />
              </label>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <label className="space-y-2 text-sm font-medium text-slate-900">
                Original Price (optional)
                <input
                  type="number"
                  value={originalPrice}
                  onChange={(event) => setOriginalPrice(event.target.value)}
                  placeholder="43000"
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
                />
              </label>
              <label className="space-y-2 text-sm font-medium text-slate-900">
                Category
                <select
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
                >
                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item.charAt(0).toUpperCase() + item.slice(1)}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <label className="space-y-2 text-sm font-medium text-slate-900">
                Condition
                <select
                  value={condition}
                  onChange={(event) => setCondition(event.target.value)}
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
                >
                  {conditions.map((item) => (
                    <option key={item} value={item}>
                      {item.charAt(0).toUpperCase() + item.slice(1)}
                    </option>
                  ))}
                </select>
              </label>
              <label className="space-y-2 text-sm font-medium text-slate-900">
                Location
                <select
                  value={location}
                  onChange={(event) => setLocation(event.target.value)}
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
                >
                  {locations.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="space-y-2 text-sm font-medium text-slate-900">
              Description
              <textarea
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                rows={6}
                placeholder="Add condition, accessories, pickup location details and any important notes."
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
              />
            </label>

            <label className="space-y-2 text-sm font-medium text-slate-900">
              Photos (up to 5)
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={(event) => setImages(event.target.files)}
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
              />
            </label>

            {error && <div className="rounded-3xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
            {success && <div className="rounded-3xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{success}</div>}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? 'Publishing…' : 'Publish listing'}
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}
