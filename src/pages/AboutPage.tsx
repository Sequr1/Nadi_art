import { useState } from 'react';
import Layout from '../components/Layout';
import Reveal from '../components/Reveal';
import ArtworkLightbox from '../components/ArtworkLightbox';
import { aboutChapters } from '../data/aboutStory';

export default function AboutPage() {
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);

  return (
    <Layout>
      <section className="mx-auto max-w-7xl px-6 md:px-10 py-16 md:py-24">
        <Reveal>
          <h1 className="font-serif text-4xl md:text-6xl font-light mb-4">Надежда Частухина</h1>
          <p className="text-sm uppercase tracking-[0.2em] text-accent mb-16 md:mb-24">Nadi</p>
        </Reveal>

        <div className="space-y-20 md:space-y-28">
          {aboutChapters.map((chapter, index) => {
            const reverse = index % 2 === 1;

            return (
              <div
                key={chapter.photo.src}
                className="grid lg:grid-cols-12 gap-8 lg:gap-14 items-center"
              >
                <Reveal className={`lg:col-span-5 ${reverse ? 'lg:order-2' : ''}`}>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox({
                        src: chapter.photo.fullSrc || chapter.photo.src,
                        alt: chapter.photo.alt,
                      })
                    }
                    className="group relative block w-full aspect-[3/4] overflow-hidden bg-surface text-left"
                    aria-label={chapter.photo.alt}
                  >
                    <img
                      src={chapter.photo.src}
                      alt={chapter.photo.alt}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </button>
                </Reveal>

                <Reveal className={`lg:col-span-7 ${reverse ? 'lg:order-1' : ''}`} delay={80}>
                  <div className="space-y-6 max-w-xl lg:max-w-none">
                    {chapter.paragraphs.map((paragraph) => (
                      <p
                        key={paragraph.slice(0, 48)}
                        className="font-serif text-xl md:text-2xl font-light leading-relaxed text-text/90"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </Reveal>
              </div>
            );
          })}
        </div>
      </section>

      {lightbox && (
        <ArtworkLightbox
          src={lightbox.src}
          alt={lightbox.alt}
          onClose={() => setLightbox(null)}
        />
      )}
    </Layout>
  );
}
