import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import Header from '@/sections/Header';
import Footer from '@/sections/Footer';
import { confirmTransaction, getCurrentUser, getMyListings, getMyTransactions } from '@/lib/api';

export default function Profile() {
  const [user, setUser] = useState<any>(null);
  const [listings, setListings] = useState<any[]>([]);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [confirmingId, setConfirmingId] = useState('');

  useEffect(() => {
    const loadProfile = async () => {
      setLoading(true);
      setError('');
      setSuccess('');

      try {
        const profileResp = await getCurrentUser();
        setUser(profileResp.data);

        const myListingsResp = await getMyListings();
        setListings(myListingsResp.data || []);

        const myTransactionsResp = await getMyTransactions();
        setTransactions(myTransactionsResp.data || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unable to load your profile.');
      } finally {
        setLoading(false);
      }
    };

    void loadProfile();
  }, []);

  const handleConfirmTransaction = async (transactionId: string) => {
    setError('');
    setSuccess('');
    setConfirmingId(transactionId);

    try {
      const response = await confirmTransaction(transactionId);
      setTransactions((current) => current.map((txn) => (txn._id === transactionId ? response.data : txn)));
      setSuccess('Transaction confirmed. Status has been updated.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to confirm transaction.');
    } finally {
      setConfirmingId('');
    }
  };

  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-primary">Profile</p>
              <h1 className="mt-3 text-3xl font-semibold text-slate-900">Your account</h1>
            </div>
            <Link
              to="/sell"
              className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-primary-dark"
            >
              Create new listing
            </Link>
          </div>

          {loading ? (
            <div className="mt-10 rounded-3xl bg-slate-50 p-10 text-center text-slate-500">Loading profile…</div>
          ) : error ? (
            <div className="mt-10 rounded-3xl bg-red-50 p-10 text-center text-red-700">{error}</div>
          ) : (
            <>
              {success && (
                <div className="mt-6 rounded-3xl bg-emerald-50 p-4 text-center text-emerald-700">{success}</div>
              )}
              {error && (
                <div className="mt-6 rounded-3xl bg-red-50 p-4 text-center text-red-700">{error}</div>
              )}
              <div className="mt-10 grid gap-10 lg:grid-cols-[320px_minmax(0,1fr)]">
                <div className="space-y-6 rounded-[32px] border border-slate-200 bg-slate-50 p-6">
                  <div className="flex items-center gap-4">
                    <div className="grid h-16 w-16 place-items-center rounded-3xl bg-primary text-xl font-bold text-white">
                      {user?.name?.charAt(0) ?? 'A'}
                    </div>
                    <div>
                      <p className="text-xl font-semibold text-slate-900">{user?.name}</p>
                      <p className="text-sm text-slate-500">{user?.department || 'Student'}</p>
                    </div>
                  </div>

                  <div className="rounded-3xl bg-white p-4 shadow-sm">
                    <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Phone</p>
                    <p className="mt-2 text-sm text-slate-900">{user?.phone}</p>
                  </div>
                  <div className="rounded-3xl bg-white p-4 shadow-sm">
                    <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Verified</p>
                    <p className="mt-2 text-sm text-slate-900">{user?.isVerified ? 'Yes' : 'No'}</p>
                  </div>
                  <div className="rounded-3xl bg-white p-4 shadow-sm">
                    <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Trust score</p>
                    <p className="mt-2 text-sm text-slate-900">{user?.trustScore ?? 0}</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div className="rounded-[32px] bg-white p-6 shadow-sm">
                      <p className="text-sm text-slate-500">Rating</p>
                      <p className="mt-3 text-2xl font-semibold text-slate-900">{user?.rating ?? 0}</p>
                    </div>
                    <div className="rounded-[32px] bg-white p-6 shadow-sm">
                      <p className="text-sm text-slate-500">Total sales</p>
                      <p className="mt-3 text-2xl font-semibold text-slate-900">{user?.totalSales ?? 0}</p>
                    </div>
                    <div className="rounded-[32px] bg-white p-6 shadow-sm">
                      <p className="text-sm text-slate-500">Total buys</p>
                      <p className="mt-3 text-2xl font-semibold text-slate-900">{user?.totalBuys ?? 0}</p>
                    </div>
                  </div>

                  <section className="rounded-[32px] bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-slate-900">Your listings</p>
                        <p className="mt-2 text-sm text-slate-500">Live and draft items you can update or remove.</p>
                      </div>
                      <Link
                        to="/sell"
                        className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-dark"
                      >
                        Add new
                      </Link>
                    </div>

                    {listings.length === 0 ? (
                      <div className="mt-6 rounded-3xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center text-slate-500">
                        You have not created any listings yet.
                      </div>
                    ) : (
                      <div className="mt-6 space-y-4">
                        {listings.map((listing) => (
                          <Link
                            key={listing._id}
                            to={`/listing/${listing._id}`}
                            className="flex items-center justify-between rounded-3xl border border-slate-200 bg-slate-50 p-4 transition hover:border-primary/50 hover:bg-white"
                          >
                            <div>
                              <p className="font-medium text-slate-900">{listing.title}</p>
                              <p className="mt-1 text-sm text-slate-500">{listing.location} · ₦{listing.price}</p>
                            </div>
                            <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">Manage</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </section>

                  <section className="rounded-[32px] bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-slate-900">Recent transactions</p>
                        <p className="mt-2 text-sm text-slate-500">Track your latest buyer and seller activity.</p>
                      </div>
                    </div>

                    {transactions.length === 0 ? (
                      <div className="mt-6 rounded-3xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center text-slate-500">
                        No transactions yet. Reserve a listing to get started.
                      </div>
                    ) : (
                      <div className="mt-6 space-y-4">
                        {transactions.slice(0, 5).map((transaction) => {
                          const currentUserId = user?.id ?? user?._id;
                          const sellerId = transaction.sellerId?._id ?? transaction.sellerId;
                          const buyerId = transaction.buyerId?._id ?? transaction.buyerId;
                          const isSeller = sellerId === currentUserId;
                          const isBuyer = buyerId === currentUserId;
                          const counterparty = isSeller ? transaction.buyerId : transaction.sellerId;
                          const canConfirm = transaction.status !== 'completed' && (isSeller || isBuyer);
                          const roleLabel = isSeller ? 'Seller' : 'Buyer';

                          return (
                            <div
                              key={transaction._id}
                              className="flex flex-col gap-3 rounded-3xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between"
                            >
                              <div>
                                <p className="font-medium text-slate-900">
                                  {transaction.listingId?.title || 'Reserved item'}
                                </p>
                                <p className="mt-1 text-sm text-slate-500">
                                  {roleLabel} · {counterparty?.name || 'Counterparty'} · ₦{transaction.priceAgreed}
                                </p>
                              </div>
                              <div className="flex flex-col items-start gap-2 sm:items-end">
                                <span className="rounded-full bg-slate-200 px-3 py-1 text-xs font-semibold text-slate-700">
                                  {transaction.status}
                                </span>
                                {canConfirm && (
                                  <button
                                    type="button"
                                    onClick={() => handleConfirmTransaction(transaction._id)}
                                    disabled={confirmingId === transaction._id}
                                    className="rounded-full bg-primary px-4 py-2 text-xs font-semibold text-white transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60"
                                  >
                                    {confirmingId === transaction._id ? 'Confirming…' : isSeller ? 'Confirm sale' : 'Confirm purchase'}
                                  </button>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </section>
                </div>
              </div>
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
