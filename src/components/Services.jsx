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
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { clinicConfig } from '../config/clinic';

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
          scrub: 1.5,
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

  const scrollByCard = (direction) => {
    if (!trackRef.current) return;
    const step = Math.round(window.innerWidth * 0.8);
    trackRef.current.scrollBy({
      left: direction * step,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative overflow-hidden bg-white"
    >
      <div
        ref={pinWrapperRef}
        className="bg-white py-14 sm:py-16 lg:py-8"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-7 flex items-end justify-between gap-4 lg:mb-8">
            <div className="max-w-3xl">
              <h2 className="font-heading text-3xl font-bold text-teal-dark sm:text-4xl">
                {t.services.title}
              </h2>
              <div className="mt-3 h-1 w-16 rounded-full bg-gold-accent" />
              <p className="mt-3 text-sm leading-relaxed text-ink/80 sm:text-base">
                {t.services.subtitle}
              </p>
            </div>

            {/* Mobile Left/Right Scroll Controls */}
            <div className="flex shrink-0 items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                aria-label="Previous service"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-teal-primary/20 bg-mint-light text-teal-primary shadow-xs active:scale-95"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                aria-label="Next service"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-teal-primary/20 bg-teal-primary text-white shadow-xs active:scale-95"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile: native horizontal swipe with next card peeking in.
            Desktop: horizontal track driven by vertical scroll. */}
        <div
          ref={trackRef}
          className="no-scrollbar touch-scroll-x flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-4 pb-6 sm:gap-6 sm:px-6 lg:w-max lg:overflow-visible lg:px-8 lg:pb-4"
        >
          {t.services.items.map((service, index) => {
            const Icon = serviceIcons[index % serviceIcons.length];
            const imgSrc = clinicConfig.media.serviceImages[service.id];
            return (
              <article
                key={service.id}
                className="group flex w-[84vw] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-3xl border border-teal-primary/12 bg-white shadow-lg shadow-teal-dark/6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl active:scale-[0.985] sm:w-88 lg:w-92 lg:active:scale-100"
              >
                <div>
                  {/* Treatment Photo */}
                  <div className="relative overflow-hidden bg-mint-light">
                    <img
                      src={imgSrc}
                      alt={service.title}
                      className="h-44 w-full object-cover object-center transition-transform duration-700 group-hover:scale-105 sm:h-48"
                      loading="lazy"
                    />
                    <span className="absolute top-3.5 left-3.5 flex h-10 w-10 items-center justify-center rounded-2xl bg-white/95 text-teal-primary shadow-md backdrop-blur-xs">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="absolute top-3.5 right-3.5 rounded-full bg-teal-dark/85 px-3 py-1 text-xs font-bold tracking-wider text-white backdrop-blur-xs">
                      0{index + 1}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 sm:p-6">
                    <h3 className="font-heading text-lg font-bold text-teal-dark sm:text-xl">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/80">
                      {service.description}
                    </p>

                    {service.keywords && (
                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {service.keywords.map((kw) => (
                          <span
                            key={kw}
                            className="rounded-full bg-mint-light px-2.5 py-1 text-[11px] font-medium text-teal-primary"
                          >
                            {kw}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="border-t border-teal-primary/10 px-5 py-3.5 sm:px-6">
                  <button
                    type="button"
                    onClick={() => onEnquireService?.(service.title)}
                    className="inline-flex w-full cursor-pointer items-center justify-between text-sm font-semibold text-teal-primary transition-colors hover:text-teal-dark"
                  >
                    <span>{t.services.enquireLabel}</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-mint-light text-teal-primary transition-colors group-hover:bg-teal-primary group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
