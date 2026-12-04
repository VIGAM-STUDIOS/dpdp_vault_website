import { useState, useEffect, FormEvent } from 'react';
import { X, Check, ArrowRight, Copy } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { APPLE_EASE } from '../lib/motion';

// Drop a Cal.com or Calendly link here when ready; empty falls back to pre-filled email.
const BOOKING_URL = '';

interface AccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ORG_TYPES = [
  'Clinic / Diagnostics',
  'D2C / E-Commerce',
  'CA / Advisory Firm',
  'HR / Payroll',
  'SaaS / Tech SMB',
  'Other',
] as const;

export function AccessModal({ isOpen, onClose }: AccessModalProps) {
  const [orgType, setOrgType] = useState<string>(ORG_TYPES[0]);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const trimmedEmail = email.trim();
  const mailtoHref = `mailto:founders@vigamai.com?subject=${encodeURIComponent(
    `DPDP Vault Walkthrough — ${orgType}`
  )}&body=${encodeURIComponent(
    `Hi VIGAM Labs team,\n\nI’d like to book a 15-minute walkthrough of DPDP Vault and get the local installer.\n\nOrganisation type: ${orgType}\nWork email: ${trimmedEmail || '(not entered)'}\n\nThanks.`
  )}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (BOOKING_URL) {
      window.open(BOOKING_URL, '_blank', 'noopener,noreferrer');
    } else {
      window.location.href = mailtoHref;
    }
    setSubmitted(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('founders@vigamai.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts.
    }
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setCopied(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: APPLE_EASE }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="access-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleResetAndClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 4 }}
            transition={{ duration: 0.18, ease: APPLE_EASE }}
            className="relative w-full max-w-[460px] rounded-2xl border border-black/[0.08] bg-white p-6 shadow-showcase sm:p-7"
          >
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full text-[#6E6E73] transition-colors hover:bg-[#ECEEEF] hover:text-[#1D1D1F]"
        >
          <X className="h-4 w-4" strokeWidth={1.75} />
        </button>

        {!submitted ? (
          <>
            <h2
              id="access-modal-title"
              className="text-[22px] font-semibold tracking-[-0.02em] text-[#1D1D1F]"
            >
              Book a 15-minute walkthrough
            </h2>
            <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#52555A]">
              We’ll walk through the 8-file Indian SMB workspace live and share the local installer for Windows or macOS.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
              <div>
                <span className="block text-[12px] font-medium text-[#6E6E73]">
                  Organisation type
                </span>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {ORG_TYPES.map((type) => {
                    const active = orgType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setOrgType(type)}
                        className={`rounded-xl border px-3 py-2 text-left text-[13px] font-medium transition-all duration-150 active:scale-[0.98] ${
                          active
                            ? 'border-[#C4DCD9] bg-[#E6F1F0] text-[#1D1D1F]'
                            : 'border-black/[0.08] bg-[#F8F9FA] text-[#52555A] hover:border-black/[0.16]'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="work-email"
                  className="block text-[12px] font-medium text-[#6E6E73]"
                >
                  Work email <span className="text-[#6E6E73]/80">(optional)</span>
                </label>
                <input
                  id="work-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="aarti@company.in"
                  autoComplete="email"
                  className="mt-1.5 w-full rounded-xl border border-black/[0.12] bg-white px-3.5 py-2.5 text-[14.5px] text-[#1D1D1F] placeholder:text-[#6E6E73]/70 focus:border-[#337973] focus:outline-none"
                />
              </div>

              <div className="pt-1">
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#337973] px-5 py-2.5 text-[14.5px] font-medium text-white transition-[background-color,transform] duration-150 hover:bg-[#28625D] active:scale-[0.98]"
                >
                  Book a 15-min walkthrough
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="py-2">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#C4DCD9] bg-[#E6F1F0] text-[#1F8B4C]">
              <Check className="h-5 w-5" strokeWidth={2} />
            </div>
            <h2
              id="access-modal-title"
              className="mt-3 text-[20px] font-semibold tracking-[-0.015em] text-[#1D1D1F]"
            >
              Your walkthrough draft is ready
            </h2>
            <p className="mt-2 text-[14.5px] leading-relaxed text-[#52555A]">
              {trimmedEmail
                ? `Prepared for ${trimmedEmail} (${orgType}). If your mail app didn’t open automatically, copy our address below or re-open the draft.`
                : `Prepared for ${orgType}. If your mail app didn’t open automatically, copy our address below or re-open the draft.`}
            </p>
            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#337973] px-4 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#28625D]"
              >
                {copied ? <Check className="h-4 w-4" strokeWidth={2} /> : <Copy className="h-4 w-4" strokeWidth={1.75} />}
                {copied ? 'Copied!' : 'Copy founders@vigamai.com'}
              </button>
              <a
                href={mailtoHref}
                className="inline-flex items-center justify-center rounded-full bg-[#ECEEEF] px-4 py-2.5 text-[14px] font-medium text-[#1D1D1F] transition-colors hover:bg-black/[0.08]"
              >
                Open email
              </a>
            </div>
          </div>
        )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
