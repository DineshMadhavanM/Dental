import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { clinicConfig } from '../config/clinic';

gsap.registerPlugin(ScrollTrigger);

export default function About({ lang, t }) {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const imageWrapRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      gsap.fromTo(
        textRef.current,
        { x: -36, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.75,
          force3D: true,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        imageWrapRef.current,
        { x: 36, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          force3D: true,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );
    });

    mm.add('(max-width: 767px)', () => {
      gsap.fromTo(
        [textRef.current, imageWrapRef.current],
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.15,
          force3D: true,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 84%',
            once: true,
          },
        }
      );
    });

    const ctx = gsap.context(() => {
      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { scale: 1.08 },
          {
            scale: 1,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );
      }
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [lang]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="bg-mint-light/70 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Text Column */}
          <div ref={textRef} className="lg:col-span-6">
            <h2 className="font-heading text-3xl leading-snug font-bold text-teal-dark sm:text-4xl lg:text-5xl">
              {t.about.title}
            </h2>
            <div className="mt-4 h-1 w-16 rounded-full bg-gold-accent" />
            <p className="mt-6 text-lg leading-relaxed text-ink/85 sm:text-xl">
              {t.about.p1}
            </p>
            <p className="mt-5 text-lg leading-relaxed text-ink/85 sm:text-xl">
              {t.about.p2}
            </p>
            <p className="mt-5 text-base leading-relaxed text-ink/80 sm:text-lg">
              {t.about.p3}
            </p>
          </div>

          {/* Clinic Photo with Scroll Reveal & Parallax */}
          <div ref={imageWrapRef} className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl shadow-2xl shadow-teal-primary/12 ring-1 ring-teal-primary/12">
              <img
                ref={imageRef}
                src={clinicConfig.media.clinicImage}
                alt={t.about.title}
                className="aspect-4/3 w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
