import { useEffect, useState, type ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';
import { sanityClient, queries } from '../lib/sanity';
import type { ArtistInfo } from '../types';

export default function Layout({ children }: { children: ReactNode }) {
  const [info, setInfo] = useState<ArtistInfo | null>(null);

  useEffect(() => {
    sanityClient
      .fetch(queries.artistInfo)
      .then((data) => setInfo(data))
      .catch(console.error);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-bg text-text">
      <Header />
      <main className="flex-1 pt-16 md:pt-20">{children}</main>
      <Footer email={info?.contactEmail} social={info?.socialLinks} />
    </div>
  );
}
