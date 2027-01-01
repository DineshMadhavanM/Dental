import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { clinicConfig } from '../config/clinic';

gsap.registerPlugin(ScrollTrigger);

export default function WhyChooseUs({ lang, t }) {
  const sectionRef = useRef(null);
  const itemsRef = useRef([]);
  const visualRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const items = itemsRef.current.filter(Boolean);
      gsap.fromTo(
        items,
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.16,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );

      if (visualRef.current) {
        gsap.fromTo(
          visualRef.current,
          { y: 28, opacity: 0, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: visualRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [lang]);

  return (
    <section
      id="why-us"
      ref={sectionRef}
      className="relative z-10 bg-teal-dark py-16 text-white sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-3xl lg:mb-12">
          <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            {t.whyUs.title}
          </h2>
          <div className="mt-4 h-1 w-16 rounded-full bg-gold-accent" />
          <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
            {t.whyUs.subtitle}
          </p>
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:col-span-7 lg:gap-6">
            {t.whyUs.items.map((item, idx) => (
              <div
                key={item.number}
                ref={(el) => {
                  itemsRef.current[idx] = el;
                }}
                className="rounded-2xl border border-white/12 bg-white/5 p-4 backdrop-blur-xs sm:rounded-3xl sm:p-8"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gold-accent text-xs font-bold text-teal-dark sm:h-11 sm:w-11 sm:text-sm">
                  {item.number}
                </span>
                {item.tag && (
                  <p className="mt-3 text-[10px] font-semibold tracking-wider text-gold-accent uppercase sm:mt-4 sm:text-xs">
                    {item.tag}
                  </p>
                )}
                <h3 className="font-heading mt-1.5 text-base font-bold text-white sm:mt-2 sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-white/80 sm:mt-3 sm:text-base lg:text-lg">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Animated AI Dental Care Visual */}
          <div ref={visualRef} className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-white/15 bg-white/5 p-2 shadow-2xl">
              <img
                src={clinicConfig.media.careImage}
                alt={t.whyUs.title}
                className="aspect-4/3 w-full rounded-2xl object-cover lg:aspect-4/5"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
