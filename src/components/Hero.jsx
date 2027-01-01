import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, CalendarCheck } from 'lucide-react';
import { clinicConfig } from '../config/clinic';

export default function Hero({ lang, t, onOpenWhatsApp }) {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const subtextRef = useRef(null);
  const actionsRef = useRef(null);
  const smilePathRef = useRef(null);
  const photoFrameRef = useRef(null);
  const photoImgRef = useRef(null);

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

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        headingRef.current,
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 }
      );

      if (smilePath) {
        const length = smilePath.getTotalLength();
        gsap.set(smilePath, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
        tl.to(
          smilePath,
          { strokeDashoffset: 0, duration: 1.0, ease: 'power2.inOut' },
          '-=0.45'
        );
      }

      tl.fromTo(
        subtextRef.current,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65 },
        '-=0.55'
      )
        .fromTo(
          actionsRef.current,
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55 },
          '-=0.4'
        )
        .fromTo(
          photoFrameRef.current,
          { y: 26, opacity: 0, scale: 0.96 },
          { y: 0, opacity: 1, scale: 1, duration: 0.85, ease: 'power2.out' },
          '-=0.7'
        );

      if (photoImgRef.current) {
        gsap.fromTo(
          photoImgRef.current,
          { scale: 1.08 },
          { scale: 1, duration: 1.2, ease: 'power2.out' }
        );
      }

      // Gentle ambient float on the hero visual frame
      if (photoFrameRef.current) {
        gsap.to(photoFrameRef.current, {
          y: -8,
          duration: 3.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: 0.9,
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [lang]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-hidden bg-linear-to-br from-peach-soft via-mint-light to-lavender-soft py-16 sm:py-24 lg:py-28"
    >
      {/* Subtle decorative backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-teal-primary/8 blur-3xl sm:h-96 sm:w-96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-64 w-64 rounded-full bg-gold-accent/12 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        {/* Left Copy Column */}
        <div className="text-center lg:col-span-6 lg:text-left">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-primary/15 bg-white/90 px-4 py-2 text-xs font-semibold tracking-wide text-teal-primary shadow-xs sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-gold-accent" />
            <span>{clinicConfig.clinicName[lang]}</span>
            <span className="text-teal-primary/40">•</span>
            <span className="text-teal-dark/80">
              {clinicConfig.locationShort[lang]}
            </span>
          </p>

          <h1
            ref={headingRef}
            className="font-heading mx-auto max-w-2xl text-4xl leading-[1.1] font-extrabold tracking-tight text-teal-dark sm:text-6xl lg:mx-0 lg:text-6xl xl:text-[4.25rem]"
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
            className="mx-auto mt-5 flex justify-center sm:mt-6 lg:mx-0 lg:justify-start"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 260 44"
              className="h-10 w-52 sm:h-12 sm:w-72"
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
            className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-ink/85 sm:mt-6 sm:text-xl lg:mx-0"
          >
            {t.hero.subtext}
          </p>

          <div
            ref={actionsRef}
            className="mt-9 flex flex-col items-center justify-center gap-4 sm:mt-10 sm:flex-row lg:justify-start"
          >
            <button
              type="button"
              onClick={onOpenWhatsApp}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-teal-primary px-8 py-4 text-base font-semibold text-white shadow-md shadow-teal-primary/20 transition-all hover:bg-teal-dark sm:w-auto"
            >
              <CalendarCheck className="h-5 w-5 text-gold-accent" />
              <span>{t.hero.primaryCta}</span>
            </button>

            <a
              href="#services"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-teal-primary/25 bg-white px-8 py-4 text-base font-semibold text-teal-dark shadow-xs transition-all hover:border-teal-primary hover:bg-mint-light sm:w-auto"
            >
              <span>{t.hero.secondaryCta}</span>
              <ArrowRight className="h-5 w-5 text-teal-primary" />
            </a>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
            {t.hero.highlights.map((item) => (
              <span
                key={item}
                className="rounded-full border border-teal-primary/15 bg-white/85 px-3.5 py-1 text-xs font-semibold text-teal-dark shadow-2xs"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Right Animated AI Visual Column */}
        <div className="lg:col-span-6">
          <div
            ref={photoFrameRef}
            className="relative mx-auto max-w-xl overflow-hidden rounded-4xl shadow-2xl shadow-teal-dark/15 ring-1 ring-teal-primary/10 lg:max-w-none"
          >
            <img
              ref={photoImgRef}
              src={clinicConfig.media.heroImage}
              alt={clinicConfig.clinicName[lang]}
              className="aspect-4/3 w-full object-cover"
            />

            <div className="pointer-events-none absolute right-5 bottom-5 rounded-full border border-white/60 bg-white/90 px-4 py-1.5 text-xs font-semibold text-teal-dark shadow-md backdrop-blur-sm">
              {clinicConfig.locationShort[lang]}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
