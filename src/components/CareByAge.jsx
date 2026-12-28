import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { clinicConfig } from '../config/clinic';

gsap.registerPlugin(ScrollTrigger);

const cardThemes = [
  'bg-white border-teal-primary/15 text-teal-dark',
  'bg-mint-light border-teal-primary/20 text-teal-dark',
  'bg-white border-gold-accent/35 text-teal-dark',
  'bg-teal-dark border-teal-dark text-white',
];

export default function CareByAge({ lang, t }) {
  const sectionRef = useRef(null);
  const pinWrapperRef = useRef(null);
  const cardsRef = useRef([]);
  const scrollTriggerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const cards = cardsRef.current.filter(Boolean);
      if (cards.length < 2) return;

      gsap.set(cards, { clearProps: 'all' });

      cards.forEach((card, idx) => {
        if (idx > 0) {
          gsap.set(card, { yPercent: 115, opacity: 0 });
        }
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinWrapperRef.current,
          start: 'top 92px',
          end: `+=${(cards.length - 1) * 460}`,
          pin: true,
          scrub: 1.2,
          anticipatePin: 1,
          onUpdate: (self) => {
            const idx = Math.min(
              cards.length - 1,
              Math.round(self.progress * (cards.length - 1))
            );
            setActiveIndex(idx);
          },
        },
      });

      scrollTriggerRef.current = tl.scrollTrigger;

      cards.forEach((card, idx) => {
        if (idx === 0) return;
        tl.to(card, {
          yPercent: idx * 3.5,
          opacity: 1,
          duration: 1,
          force3D: true,
          ease: 'power3.out',
        });
      });
    });

    mm.add('(max-width: 1023px)', () => {
      const cards = cardsRef.current.filter(Boolean);
      cards.forEach((card, idx) => {
        gsap.set(card, { clearProps: 'all' });
        gsap.fromTo(
          card,
          { y: 28, scale: 0.96, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.65,
            force3D: true,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              once: true,
              onEnter: () => setActiveIndex(idx),
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, [lang]);

  return (
    <section
      ref={sectionRef}
      className="bg-white py-16 sm:py-20 lg:py-24"
      aria-labelledby="care-by-age-heading"
    >
      <div
        ref={pinWrapperRef}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="mb-10 text-center lg:mb-12">
          <span className="inline-block rounded-full bg-mint-light px-4 py-1.5 text-xs font-semibold tracking-wider text-teal-primary uppercase sm:text-sm">
            {t.careByAge.eyebrow}
          </span>
          <h2
            id="care-by-age-heading"
            className="font-heading mt-3 text-3xl font-bold text-teal-dark sm:text-4xl lg:text-5xl"
          >
            {t.careByAge.title}
          </h2>
        </div>

        {/* Desktop: stacked/pinned deck; Mobile: normal vertical stack */}
        <div className="relative mx-auto flex max-w-5xl flex-col gap-6 lg:h-100">
          {t.careByAge.cards.map((card, index) => {
            const isDark = index === 3;
            const imgSrc = clinicConfig.media.ageImages[card.id];
            return (
              <article
                key={card.id}
                ref={(el) => {
                  cardsRef.current[index] = el;
                }}
                className={`grid overflow-hidden rounded-3xl border shadow-md transition-transform duration-200 active:scale-[0.985] sm:grid-cols-12 lg:absolute lg:inset-x-0 lg:top-0 lg:h-92 lg:shadow-xl lg:active:scale-100 ${cardThemes[index]}`}
                style={{ zIndex: index + 1 }}
              >
                {/* Age Group Portrait */}
                <div className="overflow-hidden sm:col-span-5">
                  <img
                    src={imgSrc}
                    alt={card.age}
                    className="aspect-4/3 h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                    loading="lazy"
                  />
                </div>

                {/* Age Group Copy */}
                <div className="flex flex-col justify-center p-6 sm:col-span-7 sm:p-10">
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold ${
                        isDark
                          ? 'bg-gold-accent text-teal-dark'
                          : 'bg-mint-light text-teal-primary'
                      }`}
                    >
                      0{index + 1}
                    </span>
                    <span
                      className={`h-1 w-14 rounded-full ${
                        isDark ? 'bg-gold-accent/70' : 'bg-gold-accent'
                      }`}
                    />
                  </div>

                  <h3 className="font-heading mt-5 text-3xl font-bold sm:text-4xl">
                    {card.age}
                  </h3>
                  <p
                    className={`mt-4 text-base leading-relaxed sm:text-xl ${
                      isDark ? 'text-white/90' : 'text-ink/80'
                    }`}
                  >
                    {card.line}
                  </p>

                  {card.tags && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {card.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            isDark
                              ? 'bg-white/12 text-mint-light'
                              : 'bg-mint-light text-teal-primary'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Responsive Age Progress Pills (clickable on both mobile and desktop) */}
        <div className="mx-auto mt-7 flex max-w-2xl flex-wrap items-center justify-center gap-1.5 rounded-3xl border border-teal-primary/12 bg-mint-light/70 p-1.5 sm:rounded-full sm:gap-2 sm:p-2">
          {t.careByAge.cards.map((card, index) => (
            <button
              key={card.id}
              type="button"
              onClick={() => {
                setActiveIndex(index);
                const st = scrollTriggerRef.current;
                if (st && window.innerWidth >= 1024) {
                  const targetScroll =
                    st.start +
                    (index / (t.careByAge.cards.length - 1)) *
                      (st.end - st.start);
                  window.scrollTo({ top: targetScroll, behavior: 'smooth' });
                } else {
                  const cardEl = cardsRef.current[index];
                  if (cardEl) {
                    const top =
                      cardEl.getBoundingClientRect().top + window.scrollY - 88;
                    window.scrollTo({ top, behavior: 'smooth' });
                  }
                }
              }}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all active:scale-95 sm:px-5 sm:py-2 sm:text-sm ${
                activeIndex === index
                  ? 'bg-teal-primary text-white shadow-xs'
                  : 'text-teal-dark/75 hover:text-teal-primary'
              }`}
            >
              {card.age}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
