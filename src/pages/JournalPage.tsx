import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import Reveal from '../components/Reveal';
import PortableText from '../components/PortableText';
import { sanityClient, queries } from '../lib/sanity';
import type { Thought } from '../types';

function formatDate(iso?: string) {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default function JournalPage() {
  const [thoughts, setThoughts] = useState<Thought[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    sanityClient
      .fetch(queries.allThoughts)
      .then((data) => setThoughts(data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <Layout>
      <div className="mx-auto max-w-[680px] px-6 md:px-10 py-16 md:py-24">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.2em] text-muted mb-4">Journal</p>
          <h1 className="font-serif text-4xl md:text-6xl font-light mb-16">Мысли художника</h1>
        </Reveal>

        {loading ? (
          <p className="text-muted">Загрузка…</p>
        ) : thoughts.length === 0 ? (
          <p className="text-muted font-light">
            Дневник пока пуст. Добавьте записи в разделе «Дневник / Мысли» в Sanity.
          </p>
        ) : (
          <div className="space-y-20">
            {thoughts.map((t, i) => (
              <Reveal key={t._id} delay={i * 50}>
                <article className="border-b border-border pb-16 last:border-0">
                  <time className="text-xs uppercase tracking-[0.14em] text-muted">
                    {formatDate(t.publishedAt)}
                  </time>
                  {t.title && (
                    <h2 className="font-serif text-3xl font-light mt-4 mb-6 text-text">
                      {t.title}
                    </h2>
                  )}
                  <PortableText
                    value={t.body}
                    className={`font-serif text-lg md:text-xl font-light leading-relaxed ${
                      t.title ? '' : 'mt-6'
                    }`}
                  />

                  {t.relatedArtwork && (
                    <Link
                      to={`/works/${t.relatedArtwork.slug}`}
                      className="mt-10 flex gap-5 items-center group"
                    >
                      {t.relatedArtwork.imageUrl && (
                        <div className="w-20 h-24 overflow-hidden bg-surface shrink-0">
                          <img
                            src={t.relatedArtwork.imageUrl}
                            alt={t.relatedArtwork.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                      )}
                      <div>
                        <p className="text-xs uppercase tracking-[0.14em] text-muted mb-1">
                          Связанная работа
                        </p>
                        <p className="font-serif text-xl text-text group-hover:text-accent transition-colors">
                          {t.relatedArtwork.title}
                        </p>
                      </div>
                    </Link>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
