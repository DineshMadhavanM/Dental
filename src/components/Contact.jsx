import {
  MapPin,
  Phone,
  Mail,
  Clock,
  UserRound,
  MessageCircle,
  CalendarCheck,
  ExternalLink,
} from 'lucide-react';
import { clinicConfig, getPhoneHref } from '../config/clinic';

export default function Contact({ lang, t, onOpenWhatsApp }) {
  const phoneHref = getPhoneHref();

  const details = [
    {
      icon: UserRound,
      label: t.contact.labels.doctor,
      value: clinicConfig.doctor,
    },
    {
      icon: MapPin,
      label: t.contact.labels.address,
      value: clinicConfig.address,
    },
    {
      icon: Phone,
      label: t.contact.labels.phone,
      value: clinicConfig.phone,
    },
    {
      icon: Mail,
      label: t.contact.labels.email,
      value: clinicConfig.email,
    },
    {
      icon: Clock,
      label: t.contact.labels.hours,
      value: clinicConfig.workingHours,
    },
  ];

  return (
    <section
      id="contact"
      className="bg-mint-light/65 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center lg:mb-12">
          <h2 className="font-heading text-3xl font-bold text-teal-dark sm:text-4xl lg:text-5xl">
            {t.contact.title}
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gold-accent" />
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-ink/80 sm:text-lg">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid gap-6 rounded-3xl border border-teal-primary/12 bg-white p-5 shadow-lg shadow-teal-primary/5 sm:gap-8 sm:p-10 lg:grid-cols-12 lg:items-center">
          {/* Doctor Portrait Card */}
          <div className="lg:col-span-4">
            <div className="mx-auto flex items-center gap-4 rounded-3xl border border-teal-primary/15 bg-linear-to-b from-mint-light to-white p-4 text-left shadow-inner sm:max-w-75 sm:flex-col sm:p-6 sm:text-center">
              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-full border-4 border-white shadow-md sm:h-36 sm:w-36">
                <img
                  src={clinicConfig.media.doctorImage}
                  alt={clinicConfig.doctor}
                  className="h-full w-full object-cover object-top"
                  loading="lazy"
                />
              </div>
              <div className="min-w-0">
                <p className="font-heading text-base font-bold text-teal-dark sm:mt-4 sm:text-lg">
                  {clinicConfig.doctor}
                </p>
                <p className="mt-1 text-xs font-medium text-teal-primary sm:mt-1.5 sm:text-sm">
                  {clinicConfig.clinicName[lang]}
                </p>
              </div>
            </div>
          </div>

          {/* Clinic Details & Actions */}
          <div className="lg:col-span-8">
            <dl className="grid grid-cols-2 gap-2.5 sm:gap-4">
              {details.map((item, idx) => {
                const Icon = item.icon;
                const spanClass =
                  idx === 0 || idx === 1
                    ? 'col-span-2 sm:col-span-1'
                    : idx === 4
                      ? 'col-span-2'
                      : '';
                return (
                  <div
                    key={item.label}
                    className={`flex items-start gap-3 rounded-2xl bg-mint-light/50 p-3.5 sm:p-4 ${spanClass}`}
                  >
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-teal-primary shadow-xs sm:h-9 sm:w-9">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-[10px] font-semibold tracking-wide text-teal-primary uppercase sm:text-xs">
                        {item.label}
                      </dt>
                      <dd className="mt-0.5 wrap-break-word text-xs font-medium text-ink sm:mt-1 sm:text-base">
                        {item.value}
                      </dd>
                    </div>
                  </div>
                );
              })}
            </dl>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={onOpenWhatsApp}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-teal-primary px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-teal-dark active:scale-95"
              >
                <CalendarCheck className="h-4 w-4 text-gold-accent" />
                <span>{t.contact.actions.book}</span>
              </button>

              <button
                type="button"
                onClick={onOpenWhatsApp}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#128c7e] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#075e54] active:scale-95"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.contact.actions.whatsapp}</span>
              </button>

              {phoneHref ? (
                <a
                  href={phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-teal-primary/25 bg-white px-6 py-3.5 text-sm font-semibold text-teal-dark transition-all hover:bg-mint-light active:scale-95"
                >
                  <Phone className="h-4 w-4 text-teal-primary" />
                  <span>{t.contact.actions.call}</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onOpenWhatsApp}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-teal-primary/25 bg-white px-6 py-3.5 text-sm font-semibold text-teal-dark transition-all hover:bg-mint-light active:scale-95"
                >
                  <Phone className="h-4 w-4 text-teal-primary" />
                  <span>{t.contact.actions.call}</span>
                </button>
              )}

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  `${clinicConfig.clinicName.en}, ${clinicConfig.address}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-teal-primary/25 bg-mint-light/60 px-6 py-3.5 text-sm font-semibold text-teal-primary transition-all hover:bg-mint-light active:scale-95"
              >
                <MapPin className="h-4 w-4" />
                <span>{t.contact.actions.directions}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
