import { DPDP_SPEC_ROWS } from '../data/content';
import { useReveal } from '../hooks/useReveal';

export function SpecTable() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="dpdp-coverage" className="border-t border-black/[0.06] bg-white py-20 lg:py-28">
      <div
        ref={ref}
        className={`reveal-section mx-auto max-w-[1160px] px-6 sm:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="max-w-[740px]">
          <h2 className="text-[clamp(1.875rem,3.2vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#1D1D1F]">
            What DPDP Vault covers under the Act.
          </h2>
          <p className="mt-3.5 max-w-[60ch] text-[16px] leading-[1.55] text-[#52555A]">
            Mapped directly to the DPDP Act, 2023 and DPDP Rules, 2025.
          </p>
        </div>

        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-b border-black/[0.08] text-[12px] font-medium text-[#6E6E73]">
                <th className="w-[26%] py-3.5 pr-6">Statutory Mandate</th>
                <th className="w-[24%] py-3.5 pr-6">DPDP Reference &amp; Exposure</th>
                <th className="w-[50%] py-3.5">What DPDP Vault Delivers Locally</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.08] text-[14.5px]">
              {DPDP_SPEC_ROWS.map((row) => {
                const badgeStyle =
                  row.exposureTone === 'critical'
                    ? 'bg-[#FDECEC]/80 text-[#B42318]'
                    : row.exposureTone === 'warning'
                    ? 'bg-[#FEF5E6]/90 text-[#9A5B00]'
                    : 'bg-[#F5F5F7] text-[#52555A]';

                return (
                  <tr key={row.mandate} className="align-top">
                    <td className="py-5 pr-6 font-semibold text-[#1D1D1F]">{row.mandate}</td>
                    <td className="py-5 pr-6">
                      <span className="block font-mono text-[12.5px] font-medium text-[#1D1D1F]">
                        {row.reference}
                      </span>
                      <span
                        className={`mt-1.5 inline-block rounded-full px-2.5 py-0.5 text-[11.5px] font-medium tabular-nums ${badgeStyle}`}
                      >
                        {row.exposure}
                      </span>
                    </td>
                    <td className="py-5 leading-[1.6] text-[#52555A]">{row.deliverable}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
