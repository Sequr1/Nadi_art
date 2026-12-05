import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Layout from '../components/Layout';
import FlexibleContent from '../components/FlexibleContent';
import { sanityClient, queries } from '../lib/sanity';
import type { Workshop } from '../types';

export default function PracticePage() {
  const { slug } = useParams<{ slug: string }>();
  const [item, setItem] = useState<Workshop | null>(null);

  useEffect(() => {
    if (!slug) return;
    sanityClient
      .fetch(queries.workshopBySlug(slug))
      .then(setItem)
      .catch(console.error);
  }, [slug]);

  if (!item) {
    return (
      <Layout>
        <div className="mx-auto max-w-7xl px-6 py-24 text-muted">Загрузка…</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <article>
        {item.imageUrl && (
          <div className="w-full max-h-[70vh] overflow-hidden bg-surface">
            <img
              src={item.imageUrl}
              alt={item.title}
              className="w-full h-full max-h-[70vh] object-cover"
            />
          </div>
        )}

        <div className="mx-auto max-w-3xl px-6 md:px-10 py-14 md:py-20">
          <Link
            to="/practices"
            className="text-xs uppercase tracking-[0.14em] text-muted hover:text-accent transition-colors"
          >
            ← Все встречи
          </Link>
          <h1 className="font-serif text-4xl md:text-5xl font-light mt-6 mb-12 text-text">
            {item.title}
          </h1>

          {item.content && item.content.length > 0 && (
            <FlexibleContent content={item.content} />
          )}
        </div>
      </article>
    </Layout>
  );
}
