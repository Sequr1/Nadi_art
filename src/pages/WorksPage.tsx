import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Layout from '../components/Layout';
import Reveal from '../components/Reveal';
import { sanityClient, queries } from '../lib/sanity';
import type { Artwork, Series } from '../types';

export default function WorksPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeSeries = searchParams.get('series') || 'all';
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [series, setSeries] = useState<Series[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      sanityClient.fetch(queries.allArtworks),
      sanityClient.fetch(queries.allSeries),
    ])
      .then(([a, s]) => {
        setArtworks(a || []);
        setSeries(s || []);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    if (activeSeries === 'all') return artworks;
    return artworks.filter((a) => a.seriesSlug === activeSeries);
  }, [artworks, activeSeries]);

  const setFilter = (slug: string) => {
    if (slug === 'all') setSearchParams({});
    else setSearchParams({ series: slug });
  };

  return (
    <Layout>
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-16 md:py-24">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.2em] text-muted mb-4">Каталог</p>
          <h1 className="font-serif text-4xl md:text-6xl font-light mb-10">Работы</h1>
        </Reveal>

        {series.length > 0 && (
          <div className="flex flex-wrap gap-3 mb-14">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-4 py-2 text-xs uppercase tracking-[0.12em] border transition-colors ${
                activeSeries === 'all'
                  ? 'border-accent text-accent'
                  : 'border-border text-muted hover:text-text'
              }`}
            >
              Все
            </button>
            {series.map((s) => (
              <button
                key={s._id}
                type="button"
                onClick={() => setFilter(s.slug)}
                className={`px-4 py-2 text-xs uppercase tracking-[0.12em] border transition-colors ${
                  activeSeries === s.slug
                    ? 'border-accent text-accent'
                    : 'border-border text-muted hover:text-text'
                }`}
              >
                {s.title}
              </button>
            ))}
          </div>
        )}

        {loading ? (
          <p className="text-muted">Загрузка…</p>
        ) : filtered.length === 0 ? (
          <p className="text-muted font-light">
            Пока нет работ в этой серии. Добавьте картины в Sanity Studio.
          </p>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-12 md:gap-16 [column-fill:_balance]">
            {filtered.map((art, i) => (
              <Reveal key={art._id} delay={(i % 6) * 60} className="break-inside-avoid mb-12 md:mb-16">
                <Link to={`/works/${art.slug}`} className="group block">
                  <div className="overflow-hidden bg-surface">
                    {art.imageUrl ? (
                      <img
                        src={art.imageUrl}
                        alt={art.title}
                        className="w-full h-auto transition-transform duration-700 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="aspect-[3/4] bg-surface" />
                    )}
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-4">
                    <h2 className="font-serif text-xl text-text group-hover:text-accent transition-colors">
                      {art.title}
                    </h2>
                    {art.year && <span className="text-sm text-muted shrink-0">{art.year}</span>}
                  </div>
                  {art.series?.title && (
                    <p className="mt-1 text-xs uppercase tracking-[0.12em] text-muted">
                      {art.series.title}
                    </p>
                  )}
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
