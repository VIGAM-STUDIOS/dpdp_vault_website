import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/content';
import { useReveal } from '../hooks/useReveal';

interface FaqAndCtaProps {
  onOpenAccess: () => void;
}

export function FaqAndCta({ onOpenAccess }: FaqAndCtaProps) {
  const { ref: faqRef, isVisible: faqVisible } = useReveal();
  const { ref: ctaRef, isVisible: ctaVisible } = useReveal();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      {/* FAQ */}
      <section id="faq" className="py-20 lg:py-24">
        <div
          ref={faqRef}
          className={`reveal-section mx-auto max-w-[720px] px-6 sm:px-8 ${
            faqVisible ? 'is-visible' : ''
          }`}
        >
          <h2 className="text-center text-[clamp(1.75rem,3vw,2.35rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-[#1D1D1F]">
            Common questions
          </h2>

          <div className="mt-10 divide-y divide-black/[0.08] border-y border-black/[0.08]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="text-[16px] font-semibold text-[#1D1D1F]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#6E6E73] transition-transform duration-200 ease-apple ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      strokeWidth={1.75}
                    />
                  </button>
                  <div
                    {...(!isOpen ? ({ inert: '' } as Record<string, string>) : {})}
                    className={`grid transition-[grid-template-rows,opacity] duration-200 ease-apple ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pt-3 pr-6 text-[14.5px] leading-[1.65] text-[#52555A]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quiet Closing CTA */}
      <section className="pb-20 lg:pb-24">
        <div
          ref={ctaRef}
          className={`reveal-section mx-auto max-w-[1160px] px-6 sm:px-8 ${
            ctaVisible ? 'is-visible' : ''
          }`}
        >
          <div className="rounded-2xl border border-black/[0.08] bg-white px-8 py-14 text-center shadow-card">
            <h2 className="mx-auto max-w-[26ch] text-[clamp(1.75rem,3vw,2.35rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-[#1D1D1F]">
              Test it on the built-in 8-file demo workspace first.
            </h2>
            <p className="mx-auto mt-3.5 max-w-[54ch] text-[16px] leading-[1.55] text-[#52555A]">
              No cloud account or data sharing agreement needed. Point it at your own folders only when you’re comfortable.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={onOpenAccess}
                className="rounded-full bg-[#337973] px-6 py-3 text-[14.5px] font-medium text-white transition-[background-color,transform] duration-150 hover:bg-[#28625D] active:scale-[0.98]"
              >
                Book a 15-min walkthrough
              </button>
              <a
                href="mailto:founders@vigamai.com"
                className="text-[14px] font-medium text-[#52555A] underline decoration-black/20 underline-offset-4 transition-colors hover:text-[#1D1D1F]"
              >
                founders@vigamai.com
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="border-t border-black/[0.08] bg-[#F5F5F7] py-8">
        <div className="mx-auto flex max-w-[1160px] flex-col items-start justify-between gap-4 px-6 text-[13px] text-[#6E6E73] sm:flex-row sm:items-center sm:px-8">
          <p className="font-medium text-[#1D1D1F]">
            DPDP Vault <span className="font-normal text-[#6E6E73]">— A VIGAM Labs product</span>
          </p>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-6">
            <a href="#how-it-works" className="transition-colors hover:text-[#1D1D1F]">
              How it works
            </a>
            <a href="#dpdp-coverage" className="transition-colors hover:text-[#1D1D1F]">
              DPDP Coverage
            </a>
            <a href="#faq" className="transition-colors hover:text-[#1D1D1F]">
              FAQ
            </a>
            <a href="mailto:founders@vigamai.com" className="transition-colors hover:text-[#1D1D1F]">
              Contact
            </a>
          </nav>

          <p className="text-[13px] text-[#6E6E73]">On-device · Zero telemetry</p>
        </div>
      </footer>
    </>
  );
}
