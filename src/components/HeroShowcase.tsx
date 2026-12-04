import { useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { SHOWCASE_TABS, ShowcaseTabId } from '../data/content';

interface HeroShowcaseProps {
  onOpenAccess: () => void;
}

export function HeroShowcase({ onOpenAccess }: HeroShowcaseProps) {
  const [activeTab, setActiveTab] = useState<ShowcaseTabId>('overview');
  const currentTab = SHOWCASE_TABS.find((t) => t.id === activeTab) ?? SHOWCASE_TABS[0];

  return (
    <section id="overview" className="pt-16 pb-20 lg:pt-24 lg:pb-28">
      <div className="mx-auto max-w-[1160px] px-6 sm:px-8">
        {/* Centred Editorial Header */}
        <div className="mx-auto max-w-[740px] text-center">
          <h1 className="text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[#1D1D1F]">
            DPDP compliance that never leaves your desk.
          </h1>

          <p className="mx-auto mt-5 max-w-[62ch] text-[clamp(1.0625rem,1.6vw,1.25rem)] leading-[1.55] text-[#52555A]">
            Scan local PDFs, Excel HR sheets, scanned KYC copies, and old backups for Indian personal data. Redact records, handle DSARs, and export signed audit proof without uploading a single file to the cloud.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onOpenAccess}
              className="rounded-full bg-[#337973] px-6 py-3 text-[14.5px] font-medium text-white transition-colors duration-200 hover:bg-[#28625D]"
            >
              Book a walkthrough
            </button>
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#ECEEEF] px-5 py-3 text-[14.5px] font-medium text-[#1D1D1F] transition-colors duration-200 hover:bg-black/[0.08]"
            >
              See how it works
              <ArrowDown className="h-4 w-4" strokeWidth={1.75} />
            </a>
          </div>

          <p className="mt-5 text-[13px] text-[#6E6E73]">
            Runs 100% locally on Windows &amp; macOS &nbsp;·&nbsp; Zero cloud uploads &nbsp;·&nbsp; Zero telemetry
          </p>
        </div>

        {/* Screenshot Switcher */}
        <div className="mt-12 lg:mt-16">
          <div className="flex justify-center">
            <div
              role="tablist"
              aria-label="DPDP Vault application views"
              className="inline-flex max-w-full flex-wrap items-center justify-center gap-1 rounded-full bg-[#ECEEEF] p-1"
            >
              {SHOWCASE_TABS.map((tab) => {
                const selected = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-all duration-200 ${
                      selected
                        ? 'bg-white text-[#1D1D1F] shadow-pill'
                        : 'text-[#52555A] hover:text-[#1D1D1F]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 overflow-hidden rounded-[18px] border border-black/[0.08] bg-white shadow-showcase">
            <div key={activeTab} className="frame-fade-in aspect-[16/10] w-full bg-white">
              <img
                src={currentTab.screenshotPath}
                alt={currentTab.alt}
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>

          <p className="mt-4 text-center text-[14px] text-[#6E6E73]">{currentTab.caption}</p>
        </div>
      </div>
    </section>
  );
}
