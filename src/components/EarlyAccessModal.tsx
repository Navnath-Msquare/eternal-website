import { CheckCircle2, Smartphone, X } from 'lucide-react';
import { useState, type FormEvent } from 'react';

interface EarlyAccessModalProps {
  open: boolean;
  selectedPlan: string | null;
  onClose: () => void;
}

export function EarlyAccessModal({ open, selectedPlan, onClose }: EarlyAccessModalProps) {
  const [contact, setContact] = useState('');
  const [city, setCity] = useState('Pune');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = contact.trim();
    if (trimmed.length < 5) {
      setError('Please enter a valid mobile number or email address.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError(null);
    setContact('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Get Eternal App"
    >
      <div className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl border border-amber-200/30 bg-[#240a0e] p-5 text-white shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 rounded-full p-1.5 text-rose-200 hover:bg-white/10"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3">
          <img
            src="/eternallogo.jpg"
            alt="Eternal"
            className="h-12 w-12 rounded-xl border border-amber-300/40 object-cover"
          />
          <div>
            <h3 className="font-serif-display text-2xl font-bold text-[#F7DF9C]">
              Join Eternal Today
            </h3>
            <p className="text-xs text-rose-100/80">
              {selectedPlan ? `Selected tier: ${selectedPlan}` : 'iOS & Android Beta + India Rollout'}
            </p>
          </div>
        </div>

        {submitted ? (
          <div className="mt-6 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-5 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
            <p className="mt-3 text-base font-bold text-white">You're on the Priority List!</p>
            <p className="mt-1 text-xs leading-relaxed text-emerald-100/85">
              We'll send your Eternal download link for <strong>{city}</strong> to{' '}
              <strong>{contact}</strong>.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-5 w-full rounded-full bg-[#F7DF9C] py-2.5 text-xs font-bold text-[#240a0e]"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-rose-100">
                Mobile Number or Email
              </label>
              <input
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="+91 98765 43210 or name@example.com"
                className="mt-1.5 w-full rounded-xl border border-amber-200/25 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-rose-200/50 focus:border-[#F7DF9C] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-rose-100">Your City</label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-amber-200/25 bg-[#330e14] px-4 py-2.5 text-sm text-white focus:border-[#F7DF9C] focus:outline-none"
              >
                <option value="Pune">Pune</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Bengaluru">Bengaluru</option>
                <option value="Delhi NCR">Delhi NCR</option>
                <option value="Hyderabad">Hyderabad</option>
                <option value="Other India City">Other India City</option>
              </select>
            </div>

            {error && <p className="text-xs font-medium text-rose-300">{error}</p>}

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F7DF9C] to-amber-300 py-3 text-sm font-bold text-[#240a0e] hover:brightness-105"
            >
              <Smartphone className="h-4 w-4" />
              Send App Invite Link
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
