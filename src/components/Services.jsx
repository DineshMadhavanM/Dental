import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Stethoscope,
  HeartPulse,
  Smile,
  ShieldCheck,
  Sparkles,
  Baby,
  ArrowUpRight,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const serviceIcons = [
  Stethoscope,
  HeartPulse,
  Smile,
  ShieldCheck,
  Sparkles,
  Baby,
];

export default function Services({ lang, t, onEnquireService }) {
  const sectionRef = useRef(null);
  const pinWrapperRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const pinEl = pinWrapperRef.current;
      const track = trackRef.current;
      if (!pinEl || !track) return;

      gsap.set(track, { x: 0 });

      const getScrollAmount = () =>
        Math.max(0, track.scrollWidth - window.innerWidth + 96);

      if (getScrollAmount() <= 0) return;

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        force3D: true,
        scrollTrigger: {
          trigger: pinEl,
          start: 'top 80px',
          end: () => `+=${getScrollAmount()}`,
          pin: true,
          scrub: 1.2,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
    });

    mm.add('(max-width: 1023px)', () => {
      if (trackRef.current) {
        gsap.set(trackRef.current, { clearProps: 'transform' });
        gsap.fromTo(
          trackRef.current,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            force3D: true,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, [lang]);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
    >
      <div ref={pinWrapperRef}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-3xl lg:mb-14">
          <h2 className="font-heading text-3xl font-bold text-teal-dark sm:text-4xl lg:text-5xl">
            {t.services.title}
          </h2>
          <div className="mt-4 h-1 w-16 rounded-full bg-gold-accent" />
          <p className="mt-4 text-base leading-relaxed text-ink/80 sm:text-lg">
            {t.services.subtitle}
          </p>
        </div>
      </div>

      {/* Mobile: native horizontal swipe with next card peeking in.
          Desktop: horizontal track driven by vertical scroll. */}
      <div
        ref={trackRef}
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 pb-4 sm:gap-6 sm:px-6 lg:w-max lg:overflow-visible lg:px-8 lg:pb-0"
      >
        {t.services.items.map((service, index) => {
          const Icon = serviceIcons[index % serviceIcons.length];
          return (
            <article
              key={service.id}
              className="flex w-[84vw] shrink-0 snap-start flex-col justify-between rounded-3xl border border-teal-primary/12 bg-mint-light/55 p-7 shadow-sm transition-all duration-200 hover:shadow-md active:scale-[0.985] sm:w-96 sm:p-8 lg:w-104 lg:active:scale-100"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-teal-primary shadow-xs">
                    <Icon className="h-7 w-7" />
                  </span>
                  <span className="text-sm font-bold tracking-widest text-gold-accent">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="font-heading mt-6 text-xl font-bold text-teal-dark sm:text-2xl">
                  {service.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-ink/80 sm:text-lg">
                  {service.description}
                </p>

                {service.keywords && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {service.keywords.map((kw) => (
                      <span
                        key={kw}
                        className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-teal-dark shadow-2xs"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => onEnquireService?.(service.title)}
                className="mt-7 inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-teal-primary transition-colors hover:text-teal-dark"
              >
                <span>{t.services.enquireLabel}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </article>
          );
        })}
        </div>
      </div>
    </section>
  );
}
