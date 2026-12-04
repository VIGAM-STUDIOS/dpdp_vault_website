import { EDITORIAL_CHAPTERS, EditorialChapter } from '../data/content';
import { useReveal } from '../hooks/useReveal';

export function EditorialChapters() {
  return (
    <section
      id="how-it-works"
      className="border-y border-black/[0.06] bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1160px] space-y-24 px-6 sm:px-8 lg:space-y-36">
        {EDITORIAL_CHAPTERS.map((chapter) => (
          <ChapterRow key={chapter.id} chapter={chapter} />
        ))}
      </div>
    </section>
  );
}

function ChapterRow({ chapter }: { chapter: EditorialChapter }) {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <article
      ref={ref}
      className={`reveal-section grid items-center gap-10 lg:grid-cols-12 lg:gap-12 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      {/* Editorial Copy */}
      <div className={`lg:col-span-5 ${chapter.reversed ? 'lg:order-2' : ''}`}>
        <h2 className="text-[clamp(1.75rem,3vw,2.35rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#1D1D1F]">
          {chapter.heading}
        </h2>

        <div className="mt-4 space-y-3.5 text-[15.5px] leading-[1.6] text-[#52555A]">
          {chapter.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <p className="mt-6 flex items-center gap-2 border-t border-black/[0.07] pt-4 text-[13.5px] leading-[1.5] text-[#6E6E73]">
          {chapter.hasStatusDot && (
            <span
              className="inline-block h-2 w-2 shrink-0 rounded-full bg-[#1F8B4C]"
              aria-hidden="true"
            />
          )}
          <span>{chapter.footerLine}</span>
        </p>
      </div>

      {/* Real Screenshot Frame */}
      <div className={`lg:col-span-7 ${chapter.reversed ? 'lg:order-1' : ''}`}>
        <div className="overflow-hidden rounded-[18px] border border-black/[0.08] bg-white shadow-showcase">
          <div className="aspect-[16/10] w-full bg-white">
            <img
              src={chapter.screenshotPath}
              alt={chapter.screenshotAlt}
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    </article>
  );
}
