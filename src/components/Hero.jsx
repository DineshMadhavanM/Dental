import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  CalendarCheck,
  ShieldCheck,
  Sparkles,
  Smile,
  Baby,
  GraduationCap,
  Briefcase,
  HeartHandshake,
  Users,
} from 'lucide-react';
import { clinicConfig } from '../config/clinic';

gsap.registerPlugin(ScrollTrigger);

const ageIcons = {
  children: Baby,
  teens: GraduationCap,
  adults: Briefcase,
  seniors: HeartHandshake,
  together: Users,
};

const highlightIcons = [Sparkles, ShieldCheck, Smile];

export default function Hero({ lang, t, onOpenWhatsApp }) {
  const sectionRef = useRef(null);
  const pinWrapperRef = useRef(null);
  const headingRef = useRef(null);
  const subtextRef = useRef(null);
  const actionsRef = useRef(null);
  const smilePathRef = useRef(null);
  const centerPhotoRef = useRef(null);
  const rightColRef = useRef(null);
  const scrollTriggerRef = useRef(null);

  const cards = t.careByAge.cards;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const activeCard = cards[activeIndex] || cards[0];

  // Preload all age-group images immediately so switching is instant (0ms) on live hosting
  useEffect(() => {
    Object.values(clinicConfig.media.ageImages).forEach((src) => {
      if (!src) return;
      const img = new Image();
      img.src = src;
    });
  }, []);

  // Auto-cycle on mobile/tablet (< 1024px) unless user interacted or reduced motion is preferred
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion || isPaused || window.innerWidth >= 1024) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % cards.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [cards.length, isPaused]);

  // Initial Hero entrance + Desktop ScrollTrigger age cycling
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const smilePath = smilePathRef.current;
    if (prefersReducedMotion) {
      if (smilePath) {
        smilePath.style.strokeDasharray = 'none';
        smilePath.style.strokeDashoffset = '0';
      }
      return;
    }

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        headingRef.current,
        { y: 26, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75 }
      );

      if (smilePath) {
        const length = smilePath.getTotalLength();
        gsap.set(smilePath, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
        tl.to(
          smilePath,
          { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut' },
          '-=0.45'
        );
      }

      tl.fromTo(
        subtextRef.current,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        '-=0.5'
      )
        .fromTo(
          actionsRef.current,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5 },
          '-=0.35'
        )
        .fromTo(
          [centerPhotoRef.current, rightColRef.current],
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.1 },
          '-=0.55'
        );
    }, sectionRef);

    mm.add('(min-width: 1024px)', () => {
      if (!pinWrapperRef.current) return;
      scrollTriggerRef.current = ScrollTrigger.create({
        trigger: pinWrapperRef.current,
        start: 'top 84px',
        end: `+=${(cards.length - 1) * 520}`,
        pin: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          const idx = Math.min(
            cards.length - 1,
            Math.round(self.progress * (cards.length - 1))
          );
          setActiveIndex((prev) => (prev !== idx ? idx : prev));
        },
      });
    });

    return () => {
      mm.revert();
      ctx.revert();
      scrollTriggerRef.current = null;
    };
  }, [lang, cards.length]);

  // Smooth transition when switching age groups
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return;

    if (centerPhotoRef.current) {
      gsap.fromTo(
        centerPhotoRef.current,
        { scale: 0.96, opacity: 0.5 },
        { scale: 1, opacity: 1, duration: 0.55, ease: 'power2.out' }
      );
    }

    if (rightColRef.current) {
      gsap.fromTo(
        rightColRef.current,
        { y: 10, opacity: 0.4 },
        { y: 0, opacity: 1, duration: 0.45, ease: 'power2.out' }
      );
    }
  }, [activeIndex]);

  const handleSelectAge = (index) => {
    setIsPaused(true);
    setActiveIndex(index);

    const st = scrollTriggerRef.current;
    if (st && window.innerWidth >= 1024) {
      const targetScroll =
        st.start + (index / (cards.length - 1)) * (st.end - st.start);
      if (window.__lenis) {
        window.__lenis.scrollTo(targetScroll, { duration: 1.1 });
      } else {
        window.scrollTo({ top: targetScroll, behavior: 'smooth' });
      }
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-hidden bg-linear-to-br from-peach-soft via-mint-light to-lavender-soft"
    >
      <div
        ref={pinWrapperRef}
        className="relative pt-5 pb-10 sm:pt-10 sm:pb-12 lg:pt-8 lg:pb-10"
      >
        {/* Subtle decorative radial glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-teal-primary/6 blur-3xl sm:h-96 sm:w-96"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 -left-24 h-72 w-72 rounded-full bg-gold-accent/12 blur-3xl"
        />

        <div className="relative mx-auto max-w-360 px-4 sm:px-6 lg:px-8">
        {activeCard.isGroupShowcase ? (
          /* "Together" Multi-Generational Centered Showcase */
          <div className="mx-auto max-w-5xl text-center">
            <h2 className="font-heading text-3xl leading-[1.12] font-extrabold tracking-tight text-teal-primary sm:text-4xl lg:text-5xl">
              <span>{activeCard.headlineFirst} </span>
              <span className="text-gold-accent">
                {activeCard.headlineAccent}
              </span>
            </h2>

            <div className="mt-4 flex justify-center">
              <button
                type="button"
                onClick={onOpenWhatsApp}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-teal-primary px-7 py-3 text-sm font-semibold text-white shadow-md shadow-teal-primary/20 transition-all hover:bg-teal-dark active:scale-95 sm:text-base"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4 text-gold-accent" />
              </button>
            </div>

            <div
              ref={centerPhotoRef}
              className="relative mx-auto mt-6 aspect-video max-w-2xl overflow-hidden rounded-4xl shadow-2xl shadow-teal-dark/15 ring-1 ring-white/80"
            >
              {cards.map((card, index) => (
                <img
                  key={card.id}
                  src={clinicConfig.media.ageImages[card.id]}
                  alt={card.age}
                  loading="eager"
                  decoding="async"
                  className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-300 ${
                    index === activeIndex
                      ? 'opacity-100'
                      : 'pointer-events-none opacity-0'
                  }`}
                />
              ))}
            </div>
          </div>
        ) : (
          /* 3-Column Editorial Showcase: Left (Copy + CTAs) | Center (Age Portrait) | Right (Age Highlights) */
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-6">
            {/* Left Column */}
            <div className="text-center lg:col-span-4 lg:text-left">
              <h1
                ref={headingRef}
                className="font-heading text-4xl leading-[1.08] font-extrabold tracking-tight text-teal-dark sm:text-5xl xl:text-[3.5rem]"
              >
                {t.hero.headline.includes(',') ? (
                  <>
                    <span>{t.hero.headline.split(',')[0]},</span>
                    <br />
                    <span className="text-gold-accent">
                      {t.hero.headline.split(',').slice(1).join(',')}
                    </span>
                  </>
                ) : (
                  t.hero.headline
                )}
              </h1>

              {/* Self-drawing smile curve */}
              <div
                className="mx-auto mt-3 flex justify-center sm:mt-4 lg:mx-0 lg:justify-start"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 260 44"
                  className="h-8 w-44 sm:h-10 sm:w-56"
                  fill="none"
                >
                  <path
                    ref={smilePathRef}
                    d="M16 10 C 74 42, 186 42, 244 10"
                    stroke="#e5834b"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <p
                ref={subtextRef}
                className="mx-auto mt-3 max-w-lg text-base leading-relaxed text-ink/85 sm:text-lg lg:mx-0"
              >
                {t.hero.subtext}
              </p>

              <div
                ref={actionsRef}
                className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-3.5 lg:justify-start"
              >
                <button
                  type="button"
                  onClick={onOpenWhatsApp}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-teal-primary px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-teal-primary/20 transition-all hover:bg-teal-dark active:scale-95 sm:w-auto sm:text-base"
                >
                  <CalendarCheck className="h-4 w-4 text-gold-accent" />
                  <span>{t.hero.primaryCta}</span>
                </button>

                <a
                  href="#services"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-teal-primary/30 bg-white/80 px-6 py-3.5 text-sm font-semibold text-teal-dark shadow-xs transition-all hover:border-teal-primary hover:bg-white active:scale-95 sm:w-auto sm:text-base"
                >
                  <span>{t.hero.secondaryCta}</span>
                  <ArrowRight className="h-4 w-4 text-teal-primary" />
                </a>
              </div>
            </div>

            {/* Center Column: Active Age Smiling Portrait */}
            <div className="lg:col-span-5">
              <div
                ref={centerPhotoRef}
                className="relative mx-auto aspect-4/3 max-w-md overflow-hidden rounded-[2.25rem] shadow-2xl shadow-teal-dark/15 ring-1 ring-white/80 lg:max-w-lg"
              >
                {cards.map((card, index) => (
                  <img
                    key={card.id}
                    src={clinicConfig.media.ageImages[card.id]}
                    alt={card.age}
                    loading="eager"
                    decoding="async"
                    className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-300 ${
                      index === activeIndex
                        ? 'opacity-100'
                        : 'pointer-events-none opacity-0'
                    }`}
                  />
                ))}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-teal-dark/25 to-transparent" />
                <span className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-white/95 px-3.5 py-1 text-xs font-semibold text-teal-dark shadow-sm backdrop-blur-xs">
                  {clinicConfig.locationShort[lang]}
                </span>
              </div>
            </div>

            {/* Right Column: Active Age Title, Line & 3 Clinical Highlights */}
            <div
              ref={rightColRef}
              className="rounded-3xl border border-white/80 bg-white/60 p-6 text-center shadow-sm backdrop-blur-sm lg:col-span-3 lg:border-0 lg:bg-transparent lg:p-0 lg:pl-4 lg:text-left lg:shadow-none lg:backdrop-blur-none"
            >
              <h2 className="font-heading text-2xl font-bold text-teal-primary sm:text-3xl lg:text-4xl">
                {activeCard.age}
              </h2>
              <p className="mt-2 text-base leading-snug font-semibold text-teal-dark sm:text-lg">
                {activeCard.line}
              </p>

              {activeCard.tags && (
                <ul className="mt-5 space-y-3 text-left">
                  {activeCard.tags.map((tag, idx) => {
                    const Icon = highlightIcons[idx % highlightIcons.length];
                    return (
                      <li
                        key={tag}
                        className="flex items-center justify-center gap-3 text-sm font-medium text-ink/90 sm:text-base lg:justify-start"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-teal-primary shadow-2xs">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span>{tag}</span>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>
        )}

        {/* Bottom Floating Age Selector Pill Bar */}
        <div className="mx-auto mt-6 max-w-4xl lg:mt-8">
          <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-white/90 bg-white/90 p-1.5 shadow-xl shadow-teal-dark/10 backdrop-blur-md sm:flex-nowrap sm:justify-between sm:gap-2 sm:rounded-full sm:px-3 sm:py-2.5">
            {cards.map((card, index) => {
              const AgeIcon = ageIcons[card.id] || Smile;
              const isActive = index === activeIndex;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => handleSelectAge(index)}
                  className={`flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold transition-all active:scale-95 sm:flex-1 sm:justify-center sm:gap-2 sm:px-5 sm:py-3 sm:text-sm lg:text-base ${
                    isActive
                      ? 'bg-teal-primary text-white shadow-md shadow-teal-primary/25'
                      : 'text-teal-dark/80 hover:bg-mint-light hover:text-teal-primary'
                  }`}
                >
                  <AgeIcon
                    className={`h-4 w-4 shrink-0 sm:h-5 sm:w-5 ${
                      isActive ? 'text-gold-accent' : 'text-teal-primary'
                    }`}
                  />
                  <span className="whitespace-nowrap">{card.age}</span>
                </button>
              );
            })}
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
