import { useEffect, type ReactNode } from 'react';
import Lenis from 'lenis';

export default function LenisProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let frame = 0;
    function raf(time: number) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    }
    frame = requestAnimationFrame(raf);

    const onLightboxOpen = () => lenis.stop();
    const onLightboxClose = () => lenis.start();
    window.addEventListener('nadi:lightbox-open', onLightboxOpen);
    window.addEventListener('nadi:lightbox-close', onLightboxClose);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('nadi:lightbox-open', onLightboxOpen);
      window.removeEventListener('nadi:lightbox-close', onLightboxClose);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
