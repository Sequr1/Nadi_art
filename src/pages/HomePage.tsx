import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import Reveal from '../components/Reveal';
import PortableText from '../components/PortableText';
import StoryChapter from '../components/StoryChapter';
import ArtworkLightbox from '../components/ArtworkLightbox';
import { heroChapters, heroIntro, type StoryChapter as StoryChapterData } from '../data/heroStories';
import { sanityClient, queries } from '../lib/sanity';
import type { Series, Thought } from '../types';

export default function HomePage() {
  const [series, setSeries] = useState<Series[]>([]);
  const [thought, setThought] = useState<Thought | null>(null);
  const [lightbox, setLightbox] = useState<StoryChapterData | null>(null);

  useEffect(() => {
    sanityClient
      .fetch(queries.homeData)
      .then((data) => {
        setSeries(data.series || []);
        setThought(data.thought || null);
      })
      .catch(console.error);
  }, []);

  return (
    <Layout>
      {/* Hero — brand + first painting */}
      <section className="relative min-h-[calc(100vh-4rem)] md:min-h-[calc(100vh-5rem)] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroIntro.image}
            alt={heroIntro.imageAlt}
            className="hero-drift w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/75 to-bg/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/20 to-bg/50" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl w-full px-6 md:px-10 pb-16 md:pb-24 pt-28">
          <p className="font-serif text-5xl md:text-7xl lg:text-8xl tracking-wide text-text mb-8 animate-[fade-in_0.9s_ease-out]">
            {heroIntro.brand}
          </p>
          <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl font-light leading-[1.15] max-w-3xl text-text whitespace-pre-line animate-[fade-in_1.1s_ease-out]">
            {heroIntro.headline}
          </h1>
          <p className="mt-6 max-w-xl text-sm md:text-base text-muted font-light leading-relaxed animate-[fade-in_1.3s_ease-out]">
            {heroIntro.support}
          </p>
          <div className="mt-10 flex flex-wrap gap-4 animate-[fade-in_1.5s_ease-out]">
            <a href="#red-blue-sea" className="btn-accent">
              {heroIntro.cta}
            </a>
            <Link to="/about" className="btn-ghost">
              {heroIntro.ctaSecondary}
            </Link>
          </div>
        </div>
      </section>

      {/* Works */}
      <div>
        {heroChapters.map((chapter, i) => (
          <StoryChapter
            key={chapter.id}
            chapter={chapter}
            index={i}
            onOpen={setLightbox}
          />
        ))}
      </div>

      {/* Selected Series from CMS, if any */}
      {series.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 md:px-10 py-24 md:py-32 border-t border-border">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.2em] text-muted mb-4">Избранные серии</p>
            <h2 className="font-serif text-3xl md:text-5xl font-light mb-14">Selected Series</h2>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-10 md:gap-12">
            {series.map((s, i) => (
              <Reveal key={s._id} delay={i * 100}>
                <Link to={`/works?series=${s.slug}`} className="group block">
                  <div className="aspect-[3/4] overflow-hidden bg-surface mb-5">
                    {s.imageUrl ? (
                      <img
                        src={s.imageUrl}
                        alt={s.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full bg-surface" />
                    )}
                  </div>
                  <h3 className="font-serif text-2xl text-text group-hover:text-accent transition-colors">
                    {s.title}
                  </h3>
                  {s.description && (
                    <p className="mt-2 text-sm text-muted font-light leading-relaxed">
                      {s.description}
                    </p>
                  )}
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {thought && (
        <section className="border-t border-border">
          <div className="mx-auto max-w-3xl px-6 md:px-10 py-24 md:py-32 text-center">
            <Reveal>
              <p className="text-xs uppercase tracking-[0.2em] text-muted mb-8">Из дневника</p>
              {thought.title && (
                <h2 className="font-serif text-3xl md:text-4xl font-light mb-8">{thought.title}</h2>
              )}
              <div className="font-serif text-xl md:text-2xl font-light leading-relaxed text-text/90 italic">
                <PortableText value={thought.body?.slice(0, 2)} />
              </div>
              <Link
                to="/journal"
                className="inline-block mt-10 text-sm tracking-[0.14em] uppercase text-accent hover:opacity-80 transition-opacity"
              >
                Читать дневник →
              </Link>
            </Reveal>
          </div>
        </section>
      )}

      {lightbox && (
        <ArtworkLightbox
          src={lightbox.fullImage || lightbox.image}
          alt={lightbox.alt}
          title={lightbox.title}
          onClose={() => setLightbox(null)}
        />
      )}
    </Layout>
  );
}
