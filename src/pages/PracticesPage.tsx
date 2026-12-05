import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import Reveal from '../components/Reveal';
import { sanityClient, queries } from '../lib/sanity';
import type { Workshop } from '../types';

export default function PracticesPage() {
  const [items, setItems] = useState<Workshop[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    sanityClient
      .fetch(queries.allWorkshops)
      .then((data) => setItems(data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <Layout>
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-16 md:py-24">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.2em] text-muted mb-4">Practices</p>
          <h1 className="font-serif text-4xl md:text-6xl font-light mb-6">Творческие встречи</h1>
          <p className="text-muted font-light max-w-xl mb-16">
            Практики и встречи для тех, кто хочет прикоснуться к процессу.
          </p>
        </Reveal>

        {loading ? (
          <p className="text-muted">Загрузка…</p>
        ) : items.length === 0 ? (
          <p className="text-muted font-light">Пока нет опубликованных встреч.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-12">
            {items.map((w, i) => (
              <Reveal key={w._id} delay={i * 80}>
                <Link to={`/practices/${w.slug}`} className="group block">
                  <div className="aspect-[4/3] overflow-hidden bg-surface mb-5">
                    {w.imageUrl ? (
                      <img
                        src={w.imageUrl}
                        alt={w.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full bg-surface" />
                    )}
                  </div>
                  <h2 className="font-serif text-2xl text-text group-hover:text-accent transition-colors">
                    {w.title}
                  </h2>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
