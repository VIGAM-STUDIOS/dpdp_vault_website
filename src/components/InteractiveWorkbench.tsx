import { useState } from 'react';
import { motion } from 'motion/react';
import {
  REMEDIATION_STRATEGIES,
  PRIMARY_RECORD_FIELDS,
  RemediationStrategy,
} from '../data/content';
import { useReveal } from '../hooks/useReveal';
import { APPLE_EASE, PILL_SPRING } from '../lib/motion';

export function InteractiveWorkbench() {
  const { ref, isVisible } = useReveal();
  const [strategy, setStrategy] = useState<RemediationStrategy>('mask');

  const activeStrategyMeta =
    REMEDIATION_STRATEGIES.find((s) => s.id === strategy) ?? REMEDIATION_STRATEGIES[0];

  return (
    <section className="py-20 lg:py-28">
      <div
        ref={ref}
        className={`reveal-section mx-auto max-w-[1160px] px-6 sm:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="mx-auto max-w-[720px] text-center">
          <h2 className="text-[clamp(1.875rem,3.2vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#1D1D1F]">
            See what changes before a single file is touched.
          </h2>
          <p className="mx-auto mt-3.5 max-w-[60ch] text-[16px] leading-[1.55] text-[#52555A]">
            Switch between redaction strategies below. Notice how Row 15 stays untouched even though both employees share the exact same bank IFSC.
          </p>
        </div>

        {/* Single Elevated White Card */}
        <div className="mx-auto mt-10 max-w-[880px] rounded-2xl border border-black/[0.08] bg-white p-6 shadow-card sm:p-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div
              role="group"
              aria-label="Redaction strategy"
              className="inline-flex max-w-full flex-wrap gap-1 rounded-full bg-[#ECEEEF] p-1"
            >
              {REMEDIATION_STRATEGIES.map((item) => {
                const active = item.id === strategy;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setStrategy(item.id)}
                    className={`relative rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors duration-200 ${
                      active ? 'text-[#1D1D1F]' : 'text-[#52555A] hover:text-[#1D1D1F]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="strategy-pill"
                        transition={PILL_SPRING}
                        className="absolute inset-0 rounded-full bg-white shadow-pill"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </div>

            <span className="text-[12.5px] text-[#6E6E73]">
              HR_Employee_KYC_Master.xlsx · Row 14
            </span>
          </div>

          <p className="mt-3.5 text-[14px] text-[#52555A]">{activeStrategyMeta.description}</p>

          {/* Horizontal Diff Table */}
          <div className="mt-5 overflow-x-auto rounded-xl border border-black/[0.08]">
            <table className="w-full min-w-[540px] border-collapse text-left">
              <thead>
                <tr className="border-b border-black/[0.08] bg-[#F8F9FA] text-[12px] font-medium text-[#6E6E73]">
                  <th className="w-[24%] px-4 py-3">Field</th>
                  <th className="w-[38%] px-4 py-3">Original</th>
                  <th className="w-[38%] px-4 py-3">After remediation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.05] text-[13.5px]">
                {PRIMARY_RECORD_FIELDS.map((field, index) => {
                  const original = field.values.original;
                  const next = field.values[strategy];
                  const changed = strategy !== 'original';
                  return (
                    <tr key={field.key} className="bg-white">
                      <td className="px-4 py-3 font-medium text-[#1D1D1F]">{field.label}</td>
                      <td className="px-4 py-3 font-mono text-[12.5px] tabular-nums">
                        <span
                          className={`transition-colors duration-200 ${
                            changed
                              ? 'text-[#D93025] line-through decoration-[#D93025]/60'
                              : 'text-[#1D1D1F]'
                          }`}
                        >
                          {original}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-mono text-[12.5px] font-medium tabular-nums">
                        <motion.span
                          key={`${field.key}-${strategy}`}
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.18,
                            delay: index * 0.025,
                            ease: APPLE_EASE,
                          }}
                          className={`inline-block rounded-md px-2 py-0.5 transition-colors duration-200 ${
                            changed
                              ? 'bg-[#E9F6EE] text-[#1F8B4C]'
                              : 'bg-[#F8F9FA] text-[#1D1D1F]'
                          }`}
                        >
                          {next}
                        </motion.span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Neighbor Comparison Row */}
          <div className="mt-4 flex flex-col justify-between gap-2 rounded-xl border border-black/[0.06] bg-[#F8F9FA] px-4 py-3 sm:flex-row sm:items-center">
            <div className="text-[13.5px] text-[#1D1D1F]">
              <span className="font-medium">Row 15 · Riya Kulkarni</span>
              <span className="mx-2 text-[#6E6E73]">·</span>
              <span className="text-[#52555A]">Bank IFSC: </span>
              <span className="font-mono text-[12.5px] font-medium text-[#1D1D1F]">HDFC0001234</span>
            </div>
            <span className="text-[12.5px] font-medium text-[#1F8B4C]">
              Preserved — unrelated row
            </span>
          </div>

          <p className="mt-4 text-[13px] leading-[1.55] text-[#6E6E73]">
            DPDP Vault edits exact cells and PDF coordinates rather than blind find-and-replace, and keeps an encrypted backup in case you need to roll back.
          </p>
        </div>
      </div>
    </section>
  );
}
