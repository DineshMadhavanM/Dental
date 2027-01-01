import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RotateCw, ChevronLeft, ChevronRight } from 'lucide-react';
import { clinicConfig } from '../config/clinic';

gsap.registerPlugin(ScrollTrigger);

export default function MeetDoctors({ lang, t }) {
  const [flippedCards, setFlippedCards] = useState({});
  const sectionRef = useRef(null);
  const doctorCardRef = useRef(null);
  const specialistsTrackRef = useRef(null);

  const scrollSpecialists = (direction) => {
    if (!specialistsTrackRef.current) return;
    specialistsTrackRef.current.scrollBy({
      left: direction * Math.round(window.innerWidth * 0.8),
      behavior: 'smooth',
    });
  };

  const toggleCard = (id) => {
    setFlippedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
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

    return () => ctx.revert();
  }, [lang]);

  return (
    <section
      id="doctors"
      ref={sectionRef}
      className="bg-mint-light/70 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Meet Our Doctor Subsection */}
        <div
          ref={doctorCardRef}
          className="overflow-hidden rounded-3xl border border-teal-primary/12 bg-white shadow-xl shadow-teal-dark/8"
        >
          <div className="grid items-center lg:grid-cols-12">
            {/* Doctor Portrait */}
            <div className="overflow-hidden bg-teal-dark/5 lg:col-span-5">
              <img
                src={clinicConfig.media.doctorImage}
                alt={t.about.doctorName}
                className="aspect-square h-full w-full object-cover object-top sm:aspect-4/3 lg:aspect-4/5"
                loading="lazy"
              />
            </div>

            {/* Doctor Details & Stats */}
            <div className="p-5 sm:p-10 lg:col-span-7 lg:p-12">
              <span className="inline-block rounded-full bg-mint-light px-4 py-1.5 text-xs font-semibold tracking-wider text-teal-primary uppercase sm:text-sm">
                {t.about.doctorEyebrow}
              </span>

              <h2 className="font-heading mt-4 text-2xl leading-snug font-bold text-teal-dark sm:text-3xl lg:text-4xl">
                {t.about.doctorName}
              </h2>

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

              {/* Stats Grid (3 side-by-side on mobile & desktop) */}
              <div className="mt-6 grid grid-cols-3 gap-2.5 sm:mt-8 sm:gap-4">
                {t.about.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-teal-primary/12 bg-mint-light/65 p-3 text-center sm:p-5 sm:text-left"
                  >
                    <p className="font-heading text-xl font-bold text-teal-dark sm:text-3xl lg:text-4xl">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-[11px] font-medium leading-snug text-ink/80 sm:mt-1.5 sm:text-sm">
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
          <div className="mb-6 flex items-center justify-between gap-3 md:mb-8 md:justify-center">
            <span className="inline-block rounded-full bg-white px-4 py-1.5 text-xs font-semibold tracking-wider text-teal-primary uppercase shadow-2xs sm:text-sm">
              {t.about.specialistHeading}
            </span>

            <div className="flex shrink-0 items-center gap-2 md:hidden">
              <button
                type="button"
                onClick={() => scrollSpecialists(-1)}
                aria-label="Previous specialist"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-teal-primary/20 bg-white text-teal-primary shadow-xs active:scale-95"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollSpecialists(1)}
                aria-label="Next specialist"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-teal-primary text-white shadow-xs active:scale-95"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={specialistsTrackRef}
            className="no-scrollbar touch-scroll-x mx-auto flex w-full min-w-0 max-w-4xl snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 md:grid md:grid-cols-2 md:gap-8 md:overflow-visible md:pb-0"
          >
            {t.about.specialists.map((doc) => {
              const isFlipped = Boolean(flippedCards[doc.id]);
              return (
                <div
                  key={doc.id}
                  className="perspective-1000 w-[82vw] shrink-0 snap-start md:w-auto"
                >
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
                        <h3 className="font-heading text-2xl font-bold text-teal-dark">
                          {doc.name}
                        </h3>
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
                        <h3 className="font-heading mt-2.5 text-2xl font-bold text-white sm:text-3xl">
                          {doc.name}
                        </h3>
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
