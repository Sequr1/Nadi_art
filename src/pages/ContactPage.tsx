import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Layout from '../components/Layout';
import Reveal from '../components/Reveal';
import ContactForm from '../components/ContactForm';
import { sanityClient, queries } from '../lib/sanity';
import type { ArtistInfo } from '../types';

export default function ContactPage() {
  const [info, setInfo] = useState<ArtistInfo | null>(null);
  const [params] = useSearchParams();
  const prefill = params.get('artwork') || undefined;

  useEffect(() => {
    sanityClient
      .fetch(queries.artistInfo)
      .then(setInfo)
      .catch(console.error);
  }, []);

  const email = info?.contactEmail || 'nadi-2010-73@mail.ru';
  const social = info?.socialLinks;

  return (
    <Layout>
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-16 md:py-24">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.2em] text-muted mb-4">Contact</p>
          <h1 className="font-serif text-4xl md:text-6xl font-light mb-6">Контакты</h1>
          <p className="text-muted font-light max-w-xl mb-16">
            Для кураторов, коллекционеров и сотрудничества — напишите напрямую или через форму.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          <Reveal>
            <ContactForm email={email} prefillArtwork={prefill} />
          </Reveal>

          <Reveal delay={100}>
            <div className="space-y-10">
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-muted mb-3">Email</p>
                <a href={`mailto:${email}`} className="text-lg text-text hover:text-accent transition-colors">
                  {email}
                </a>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-muted mb-4">Соцсети</p>
                <div className="flex flex-col gap-3">
                  {(social?.telegram || 'https://t.me/NadiSok73') && (
                    <a
                      href={social?.telegram || 'https://t.me/NadiSok73'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-text hover:text-accent transition-colors"
                    >
                      Telegram
                    </a>
                  )}
                  {(social?.vk || 'https://vk.com/id351530308') && (
                    <a
                      href={social?.vk || 'https://vk.com/id351530308'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-text hover:text-accent transition-colors"
                    >
                      ВКонтакте
                    </a>
                  )}
                  {social?.instagram && (
                    <a
                      href={social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-text hover:text-accent transition-colors"
                    >
                      Instagram
                    </a>
                  )}
                </div>
              </div>

              {info?.cvPdfUrl && (
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-muted mb-4">Для кураторов</p>
                  <a
                    href={info.cvPdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost"
                  >
                    Скачать PDF-портфолио
                  </a>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </Layout>
  );
}
