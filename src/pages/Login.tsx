import { useEffect, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import Header from '@/sections/Header';
import Footer from '@/sections/Footer';
import { useAuth } from '@/contexts/AuthContext';

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [department, setDepartment] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (user) {
      navigate('/profile');
    }
  }, [user, navigate]);

  const normalizePhone = (rawPhone: string) => {
    const digits = rawPhone.replace(/[^0-9+]/g, '').trim();

    if (digits.startsWith('+234') && digits.length === 14) {
      return digits;
    }

    if (digits.startsWith('234') && digits.length === 13) {
      return `+${digits}`;
    }

    if (digits.startsWith('0') && digits.length === 11) {
      return `+234${digits.slice(1)}`;
    }

    if (digits.length === 10) {
      return `+234${digits}`;
    }

    return digits;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    if (!phone) {
      setError('Please enter your phone number.');
      return;
    }

    const normalizedPhone = normalizePhone(phone);
    if (!/^[+]234[0-9]{10}$/.test(normalizedPhone)) {
      setError('Enter a valid Nigerian number with country code, e.g. +2348012345678.');
      return;
    }

    setSubmitting(true);

    try {
      await login({ phone: normalizedPhone, name, department });
      navigate('/sell');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to authenticate.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-24 sm:px-6">
        <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
          <div className="mb-8">
            <p className="text-sm uppercase tracking-[0.3em] text-primary">Account login</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-900">Continue with your phone number</h1>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Enter your details to create or resume your marketplace account. We use WhatsApp-style phone authentication.
            </p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <label className="space-y-2 text-sm font-medium text-slate-900">
              Phone number
              <input
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="+2348012345678"
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
              />
            </label>
            <label className="space-y-2 text-sm font-medium text-slate-900">
              Name (optional)
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Tunde"
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
              />
            </label>
            <label className="space-y-2 text-sm font-medium text-slate-900">
              Department (optional)
              <input
                value={department}
                onChange={(event) => setDepartment(event.target.value)}
                placeholder="Computer Science"
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
              />
            </label>

            {error && <div className="rounded-3xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}
