import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RotateCw } from 'lucide-react';
import { clinicConfig } from '../config/clinic';

gsap.registerPlugin(ScrollTrigger);

export default function About({ lang, t }) {
  const [flippedCards, setFlippedCards] = useState({});

  const toggleCard = (id) => {
    setFlippedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const imageWrapRef = useRef(null);
  const imageRef = useRef(null);
  const doctorCardRef = useRef(null);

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

      if (doctorCardRef.current) {
        gsap.fromTo(
          doctorCardRef.current,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            force3D: true,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: doctorCardRef.current,
              start: 'top 84%',
              once: true,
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

        {/* Meet Our Doctor Subsection */}
        <div
          ref={doctorCardRef}
          className="mt-16 overflow-hidden rounded-3xl border border-teal-primary/12 bg-white shadow-xl shadow-teal-dark/8 lg:mt-20"
        >
          <div className="grid items-center lg:grid-cols-12">
            {/* Doctor Portrait */}
            <div className="overflow-hidden bg-teal-dark/5 lg:col-span-5">
              <img
                src={clinicConfig.media.doctorImage}
                alt={t.about.doctorName}
                className="aspect-4/5 h-full w-full object-cover object-top sm:aspect-4/3 lg:aspect-4/5"
                loading="lazy"
              />
            </div>

            {/* Doctor Details & Stats */}
            <div className="p-7 sm:p-10 lg:col-span-7 lg:p-12">
              <span className="inline-block rounded-full bg-mint-light px-4 py-1.5 text-xs font-semibold tracking-wider text-teal-primary uppercase sm:text-sm">
                {t.about.doctorEyebrow}
              </span>

              <h3 className="font-heading mt-4 text-2xl leading-snug font-bold text-teal-dark sm:text-3xl lg:text-4xl">
                {t.about.doctorName}
              </h3>

              <p className="mt-3 text-base font-medium text-teal-primary sm:text-lg">
                {t.about.doctorRole}
              </p>

              <div className="mt-4 h-1 w-16 rounded-full bg-gold-accent" />

              {t.about.doctorSpecialties && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {t.about.doctorSpecialties.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-teal-primary/15 bg-mint-light/70 px-3.5 py-1 text-xs font-semibold text-teal-dark"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              )}

              {/* Stats Grid */}
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {t.about.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-teal-primary/12 bg-mint-light/65 p-5 text-center sm:text-left"
                  >
                    <p className="font-heading text-3xl font-bold text-teal-dark sm:text-4xl">
                      {stat.value}
                    </p>
                    <p className="mt-1.5 text-sm font-medium leading-snug text-ink/80">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Visiting Specialists & Team 3D Flip Cards */}
        <div className="mt-14 lg:mt-16">
          <div className="mb-8 text-center">
            <span className="inline-block rounded-full bg-white px-4 py-1.5 text-xs font-semibold tracking-wider text-teal-primary uppercase shadow-2xs sm:text-sm">
              {t.about.specialistHeading}
            </span>
          </div>

          <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
            {t.about.specialists.map((doc) => {
              const isFlipped = Boolean(flippedCards[doc.id]);
              return (
                <div key={doc.id} className="perspective-1000">
                  <button
                    type="button"
                    onClick={() => toggleCard(doc.id)}
                    aria-pressed={isFlipped}
                    className={`preserve-3d relative block h-140 w-full cursor-pointer text-left transition-transform duration-700 focus:outline-none sm:h-136 ${
                      isFlipped ? 'rotate-y-180' : ''
                    }`}
                  >
                    {/* Front Face: Photo, Name & Specialist */}
                    <div className="backface-hidden absolute inset-0 flex flex-col overflow-hidden rounded-3xl border border-teal-primary/15 bg-white shadow-xl shadow-teal-dark/10">
                      <div className="relative flex-1 overflow-hidden bg-mint-light/40">
                        <img
                          src={clinicConfig.media[doc.imageKey]}
                          alt={doc.name}
                          className="h-full w-full object-cover object-top"
                          loading="lazy"
                        />
                        <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-teal-dark shadow-md backdrop-blur-xs">
                          <RotateCw className="h-3.5 w-3.5 text-teal-primary" />
                          <span>{t.about.tapHintFront}</span>
                        </span>
                      </div>

                      <div className="p-6 text-center">
                        <h4 className="font-heading text-2xl font-bold text-teal-dark">
                          {doc.name}
                        </h4>
                        <p className="mt-1.5 text-sm font-semibold text-teal-primary sm:text-base">
                          {doc.specialty}
                        </p>
                      </div>
                    </div>

                    {/* Back Face: Qualifications & Training */}
                    <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between overflow-y-auto rounded-3xl border border-teal-dark bg-teal-dark p-5 text-white shadow-xl shadow-teal-dark/20 sm:p-7">
                      <div>
                        <span className="inline-block rounded-full bg-gold-accent/20 px-3 py-1 text-[11px] font-semibold tracking-wider text-gold-accent uppercase">
                          {doc.specialty}
                        </span>
                        <h4 className="font-heading mt-2.5 text-2xl font-bold text-white sm:text-3xl">
                          {doc.name}
                        </h4>
                        <div className="mt-2.5 h-1 w-12 rounded-full bg-gold-accent" />

                        <dl className="mt-4 space-y-2.5">
                          {doc.credentials.map((item) => (
                            <div
                              key={`${item.label}-${item.value}`}
                              className="rounded-2xl border border-white/12 bg-white/6 px-3.5 py-2.5"
                            >
                              <dt className="text-[11px] font-bold tracking-wider text-gold-accent uppercase">
                                {item.label}
                              </dt>
                              <dd className="mt-0.5 text-xs font-medium leading-snug text-white/95 sm:text-sm">
                                {item.value}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>

                      <div className="mt-3 flex items-center justify-center gap-1.5 text-xs font-semibold text-mint-light/80">
                        <RotateCw className="h-3.5 w-3.5 text-gold-accent" />
                        <span>{t.about.tapHintBack}</span>
                      </div>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
