import Reveal from './Reveal';
import type { StoryChapter as StoryChapterData } from '../data/heroStories';

type Props = {
  chapter: StoryChapterData;
  index: number;
  onOpen: (chapter: StoryChapterData) => void;
};

export default function StoryChapter({ chapter, index, onOpen }: Props) {
  const reverse = index % 2 === 1;
  const isArtist = chapter.kind === 'artist';

  return (
    <section
      id={chapter.id}
      className={`border-t border-border ${isArtist ? 'bg-surface/40' : ''}`}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-20 md:py-28 grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <Reveal className={`lg:col-span-7 ${reverse ? 'lg:order-2' : ''}`}>
          <button
            type="button"
            onClick={() => onOpen(chapter)}
            className="group relative block w-full text-left focus:outline-none"
            aria-label={`Открыть «${chapter.title}» на весь экран`}
          >
            <div
              className={`relative overflow-hidden bg-surface ${
                isArtist ? 'aspect-[3/4] max-w-xl mx-auto lg:mx-0' : 'aspect-[4/5] md:aspect-[5/6]'
              }`}
            >
              <img
                src={chapter.image}
                alt={chapter.alt}
                className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg/55 via-transparent to-transparent opacity-80 pointer-events-none" />
              <div className="absolute bottom-5 right-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="inline-flex h-10 w-10 items-center justify-center border border-text/40 bg-bg/40 backdrop-blur-sm text-text text-lg group-hover:border-accent group-hover:text-accent transition-colors">
                  ↗
                </span>
              </div>
            </div>
          </button>
        </Reveal>

        <Reveal className={`lg:col-span-5 ${reverse ? 'lg:order-1' : ''}`} delay={100}>
          {chapter.eyebrow && (
            <p className="text-xs uppercase tracking-[0.2em] text-accent mb-4">{chapter.eyebrow}</p>
          )}
          <h2 className="font-serif text-3xl md:text-5xl font-light leading-tight mb-6">
            {chapter.title}
          </h2>
          {chapter.lead && (
            <p
              className={`font-serif text-xl md:text-2xl font-light leading-relaxed mb-8 ${
                isArtist ? 'text-accent' : 'text-text/90'
              }`}
            >
              {isArtist ? `«${chapter.lead}»` : chapter.lead}
            </p>
          )}

          {chapter.points && chapter.points.length > 0 && (
            <ol className="space-y-4 mb-8">
              {chapter.points.map((point, i) => (
                <li key={i} className="grid grid-cols-[2rem_1fr] gap-3 text-sm md:text-[0.95rem] text-muted font-light leading-relaxed">
                  <span className="text-accent/80 tabular-nums pt-0.5">{String(i + 1).padStart(2, '0')}</span>
                  <span>{point}</span>
                </li>
              ))}
            </ol>
          )}

          {chapter.body.length > 0 && (
            <div className="space-y-5">
              {chapter.body.map((p, i) => (
                <p key={i} className="text-[0.95rem] md:text-base text-muted font-light leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          )}

          {chapter.closing && (
            <p className="mt-8 font-serif text-xl text-text/90 italic">{chapter.closing}</p>
          )}

          {chapter.meta && (
            <p className="mt-8 text-xs uppercase tracking-[0.14em] text-muted/80">{chapter.meta}</p>
          )}

          <button
            type="button"
            onClick={() => onOpen(chapter)}
            className="mt-10 btn-ghost"
          >
            Смотреть вблизи
          </button>
        </Reveal>
      </div>
    </section>
  );
}
