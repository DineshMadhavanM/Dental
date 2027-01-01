import { clinicConfig } from '../config/clinic';

export default function Footer({ lang, t }) {
  return (
    <footer className="border-t border-teal-primary/10 bg-teal-dark pt-12 pb-24 text-white sm:pb-12">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <p className="font-heading text-xl font-semibold text-white sm:text-2xl">
          {clinicConfig.clinicName[lang]}
        </p>
        <p className="mt-2.5 text-base text-mint-light/85 sm:text-lg">
          {t.footer.tagline}
        </p>
        <p className="mt-3 text-xs font-medium tracking-wide text-gold-accent/90 sm:text-sm">
          {t.footer.clinicalNote}
        </p>
        {t.footer.disclaimer && (
          <p className="mx-auto mt-4 max-w-2xl text-xs leading-relaxed text-white/60">
            {t.footer.disclaimer}
          </p>
        )}
        <p className="mt-4 text-sm text-white/65">
          {t.footer.copyright}
        </p>
      </div>
    </footer>
  );
}
