import Header from '@/sections/Header';
import Footer from '@/sections/Footer';
import { Link } from 'react-router';

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-slate-50 px-4 py-24 sm:px-6">
        <div className="mx-auto max-w-3xl rounded-[32px] border border-slate-200 bg-white p-10 text-center shadow-sm">
          <p className="text-sm uppercase tracking-[0.3em] text-primary">Page not found</p>
          <h1 className="mt-6 text-4xl font-semibold text-slate-900">We couldn't find that page.</h1>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            The route you entered doesn't exist. Try going back to the marketplace.
          </p>
          <Link
            to="/browse"
            className="mt-8 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-primary-dark"
          >
            Go to browse
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
