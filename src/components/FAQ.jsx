import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQ({ t }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      className="bg-mint-light/50 py-16 sm:py-20 lg:py-24"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center lg:mb-12">
          <span className="inline-block rounded-full bg-white px-4 py-1.5 text-xs font-semibold tracking-wider text-teal-primary uppercase shadow-2xs sm:text-sm">
            {t.faq.eyebrow}
          </span>
          <h2
            id="faq-heading"
            className="font-heading mt-3 text-3xl font-bold text-teal-dark sm:text-4xl lg:text-5xl"
          >
            {t.faq.title}
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gold-accent" />
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-ink/80 sm:text-lg">
            {t.faq.subtitle}
          </p>
        </div>

        <div className="space-y-3.5">
          {t.faq.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-3xl border border-teal-primary/12 bg-white shadow-xs transition-shadow hover:shadow-md"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-4 text-left sm:gap-4 sm:px-6 sm:py-5"
                >
                  <span className="font-heading text-base font-bold text-teal-dark sm:text-lg">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-teal-primary transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-teal-primary/8 px-5 pt-3 pb-4 text-sm leading-relaxed text-ink/80 sm:px-6 sm:pb-5 sm:text-base">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
