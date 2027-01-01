import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { content } from './data/content';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import MeetDoctors from './components/MeetDoctors';
import WhyChooseUs from './components/WhyChooseUs';
import Reviews from './components/Reviews';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppWidget from './components/WhatsAppWidget';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const LANG_STORAGE_KEY = 'hari_dental_lang';

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      return saved === 'ta' ? 'ta' : 'en';
    } catch {
      return 'en';
    }
  });

  const [whatsappOpen, setWhatsappOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  // Silky-smooth inertial scroll synced with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.35,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.85,
      touchMultiplier: 1.4,
    });

    window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Smooth anchor navigation with sticky header offset
    const handleAnchorClick = (event) => {
      const anchor = event.target.closest('a[href^="#"]');
      if (!anchor) return;
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;
      event.preventDefault();
      lenis.scrollTo(targetEl, { offset: -72, duration: 1.3 });
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      gsap.ticker.remove(tick);
      delete window.__lenis;
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors in restricted environments
    }

    const frame = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(frame);
  }, [lang]);

  const t = content[lang];

  const handleToggleWhatsApp = () => {
    setSelectedService('');
    setWhatsappOpen((prev) => !prev);
  };

  const handleEnquireService = (serviceTitle) => {
    setSelectedService(serviceTitle);
    setWhatsappOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-ink">
      <Header
        lang={lang}
        onToggleLang={setLang}
        t={t}
        onOpenWhatsApp={handleToggleWhatsApp}
      />

      <main>
        <Hero lang={lang} t={t} onOpenWhatsApp={handleToggleWhatsApp} />
        <About lang={lang} t={t} />
        <Services lang={lang} t={t} onEnquireService={handleEnquireService} />
        <MeetDoctors lang={lang} t={t} />
        <WhyChooseUs lang={lang} t={t} />
        <Reviews lang={lang} t={t} />
        <FAQ t={t} />
        <Contact lang={lang} t={t} onOpenWhatsApp={handleToggleWhatsApp} />
      </main>

      <Footer lang={lang} t={t} />

      <WhatsAppWidget
        isOpen={whatsappOpen}
        onToggle={handleToggleWhatsApp}
        onClose={() => setWhatsappOpen(false)}
        t={t}
        presetService={selectedService}
      />
    </div>
  );
}
