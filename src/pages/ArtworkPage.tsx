import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Layout from '../components/Layout';
import ContactForm from '../components/ContactForm';
import { sanityClient, queries } from '../lib/sanity';
import {
  formatDimensions,
  formatPrice,
  STATUS_LABELS,
  type Artwork,
  type ArtworkStatus,
  type ArtistInfo,
} from '../types';

export default function ArtworkPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [art, setArt] = useState<Artwork | null>(null);
  const [artist, setArtist] = useState<ArtistInfo | null>(null);
  const [activeImage, setActiveImage] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [zooming, setZooming] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });

  useEffect(() => {
    if (!slug) return;
    Promise.all([
      sanityClient.fetch(queries.artworkBySlug(slug)),
      sanityClient.fetch(queries.artistInfo),
    ])
      .then(([a, info]) => {
        setArt(a);
        setArtist(info);
        setActiveImage(a?.imageUrl || null);
      })
      .catch(console.error);
  }, [slug]);

  const thumbs = useMemo(() => {
    if (!art) return [];
    const list: { url: string; label: string }[] = [];
    if (art.imageUrl) list.push({ url: art.imageUrl, label: 'Общий вид' });
    art.detailImages?.forEach((d) => {
      if (d.url) {
        list.push({
          url: d.url,
          label: d.caption || (d.kind === 'interior' ? 'В интерьере' : 'Фактура'),
        });
      }
    });
    return list;
  }, [art]);

  if (!art) {
    return (
      <Layout>
        <div className="mx-auto max-w-7xl px-6 py-24 text-muted">Загрузка…</div>
      </Layout>
    );
  }

  const status = (art.status || 'available') as ArtworkStatus;
  const dims = formatDimensions(art.dimensions);
  const price = formatPrice(art.price);
  const hasPrice = art.price != null;

  return (
    <Layout>
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-10 md:py-16">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="text-xs uppercase tracking-[0.14em] text-muted hover:text-accent transition-colors mb-10"
        >
          ← Назад
        </button>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16">
          {/* Media 60% */}
          <div className="lg:col-span-3">
            <div
              className="relative bg-surface overflow-hidden cursor-zoom-in"
              onMouseEnter={() => setZooming(true)}
              onMouseLeave={() => setZooming(false)}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 100;
                const y = ((e.clientY - rect.top) / rect.height) * 100;
                setZoomPos({ x, y });
              }}
            >
              {activeImage && (
                <img
                  src={activeImage}
                  alt={art.title}
                  className="w-full h-auto transition-transform duration-200"
                  style={
                    zooming
                      ? {
                          transform: 'scale(1.6)',
                          transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                        }
                      : undefined
                  }
                />
              )}
            </div>

            {thumbs.length > 1 && (
              <div className="flex flex-wrap gap-3 mt-5">
                {thumbs.map((t) => (
                  <button
                    key={t.url + t.label}
                    type="button"
                    onClick={() => setActiveImage(t.url)}
                    className={`w-20 h-20 overflow-hidden border transition-colors ${
                      activeImage === t.url ? 'border-accent' : 'border-border opacity-70 hover:opacity-100'
                    }`}
                    title={t.label}
                  >
                    <img src={t.url} alt={t.label} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Meta 40% */}
          <div className="lg:col-span-2">
            <h1 className="font-serif text-4xl md:text-5xl font-light text-text">{art.title}</h1>
            {art.year && <p className="mt-2 text-muted">{art.year}</p>}

            <dl className="mt-10 space-y-4 text-sm">
              {art.medium && (
                <div>
                  <dt className="text-xs uppercase tracking-[0.14em] text-muted mb-1">Техника</dt>
                  <dd className="text-text font-light">{art.medium}</dd>
                </div>
              )}
              {dims && (
                <div>
                  <dt className="text-xs uppercase tracking-[0.14em] text-muted mb-1">Размеры</dt>
                  <dd className="text-text font-light">{dims}</dd>
                </div>
              )}
              {art.series?.title && (
                <div>
                  <dt className="text-xs uppercase tracking-[0.14em] text-muted mb-1">Серия</dt>
                  <dd>
                    <Link
                      to={`/works?series=${art.series.slug}`}
                      className="text-text hover:text-accent transition-colors font-light"
                    >
                      {art.series.title}
                    </Link>
                  </dd>
                </div>
              )}
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-muted mb-1">Статус</dt>
                <dd className="text-text font-light">{STATUS_LABELS[status]}</dd>
              </div>
              {price && (
                <div>
                  <dt className="text-xs uppercase tracking-[0.14em] text-muted mb-1">Цена</dt>
                  <dd className="text-sm text-muted tracking-wide">{price}</dd>
                </div>
              )}
            </dl>

            {art.description && (
              <div className="mt-10 pt-10 border-t border-border">
                <p className="text-xs uppercase tracking-[0.14em] text-muted mb-4">История работы</p>
                <p className="font-light leading-relaxed text-text/90 whitespace-pre-line">
                  {art.description}
                </p>
              </div>
            )}

            {art.exhibitions && art.exhibitions.length > 0 && (
              <div className="mt-8">
                <p className="text-xs uppercase tracking-[0.14em] text-muted mb-3">Выставки</p>
                <ul className="space-y-2 text-sm text-muted font-light">
                  {art.exhibitions.map((ex) => (
                    <li key={ex}>{ex}</li>
                  ))}
                </ul>
              </div>
            )}

            {(status === 'available' || status === 'reserved') && (
              <div className="mt-12 pt-10 border-t border-border">
                {!showForm ? (
                  <button type="button" className="btn-accent" onClick={() => setShowForm(true)}>
                    {hasPrice ? 'Запросить работу' : 'Узнать стоимость'}
                  </button>
                ) : (
                  <ContactForm
                    email={artist?.contactEmail}
                    prefillArtwork={art.title}
                  />
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
