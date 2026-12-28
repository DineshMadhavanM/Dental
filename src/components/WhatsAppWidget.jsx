import { useEffect, useState } from 'react';
import { MessageCircle, Phone, X, ExternalLink } from 'lucide-react';
import {
  clinicConfig,
  getPhoneHref,
  getWhatsAppHref,
} from '../config/clinic';

export default function WhatsAppWidget({
  isOpen,
  onToggle,
  onClose,
  t,
  presetService,
}) {
  const [patientName, setPatientName] = useState('');
  const [age, setAge] = useState('');
  const [service, setService] = useState(presetService || '');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (presetService) {
      setService(presetService);
    }
  }, [presetService]);

  const phoneHref = getPhoneHref();

  const buildBookingMessage = () => {
    return [
      t.whatsappDrawer.defaultMessage,
      `${t.whatsappDrawer.nameLabel}: ${patientName.trim()}`,
      `${t.whatsappDrawer.ageLabel}: ${age.trim()}`,
      `${t.whatsappDrawer.serviceLabel}: ${service}`,
      `${t.whatsappDrawer.phoneLabel}: ${phone.trim()}`,
    ].join('\n');
  };

  const handleBookSubmit = (event) => {
    event.preventDefault();
    if (!patientName.trim() || !age.trim() || !service || !phone.trim()) {
      setError(t.whatsappDrawer.validationError);
      return;
    }

    setError('');
    const waHref = getWhatsAppHref(buildBookingMessage());
    if (waHref) {
      window.open(waHref, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {/* Toggleable WhatsApp Booking Form */}
      {isOpen && (
        <div
          role="dialog"
          aria-label={t.whatsappDrawer.title}
          className="w-[calc(100vw-2rem)] max-w-sm rounded-3xl border border-teal-primary/15 bg-white p-5 shadow-2xl shadow-teal-dark/20"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-heading text-lg font-bold text-teal-dark">
                {t.whatsappDrawer.title}
              </h3>
              <p className="mt-0.5 text-xs text-ink/70">
                {t.whatsappDrawer.subtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.whatsappDrawer.close}
              className="cursor-pointer rounded-full p-1.5 text-ink/60 transition-colors hover:bg-mint-light hover:text-teal-dark"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <form onSubmit={handleBookSubmit} className="mt-4 space-y-3">
            <div className="grid grid-cols-3 gap-2.5">
              <div className="col-span-2">
                <label
                  htmlFor="booking-name"
                  className="block text-xs font-semibold text-teal-primary"
                >
                  {t.whatsappDrawer.nameLabel}
                </label>
                <input
                  id="booking-name"
                  type="text"
                  value={patientName}
                  onChange={(e) => {
                    setPatientName(e.target.value);
                    setError('');
                  }}
                  placeholder={t.whatsappDrawer.namePlaceholder}
                  className="mt-1 w-full rounded-xl border border-teal-primary/20 bg-mint-light/40 px-3 py-2 text-sm text-ink focus:border-teal-primary focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-age"
                  className="block text-xs font-semibold text-teal-primary"
                >
                  {t.whatsappDrawer.ageLabel}
                </label>
                <input
                  id="booking-age"
                  type="number"
                  min="1"
                  max="120"
                  value={age}
                  onChange={(e) => {
                    setAge(e.target.value);
                    setError('');
                  }}
                  placeholder={t.whatsappDrawer.agePlaceholder}
                  className="mt-1 w-full rounded-xl border border-teal-primary/20 bg-mint-light/40 px-3 py-2 text-sm text-ink focus:border-teal-primary focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="booking-service"
                className="block text-xs font-semibold text-teal-primary"
              >
                {t.whatsappDrawer.serviceLabel}
              </label>
              <select
                id="booking-service"
                value={service}
                onChange={(e) => {
                  setService(e.target.value);
                  setError('');
                }}
                className="mt-1 w-full rounded-xl border border-teal-primary/20 bg-mint-light/40 px-3 py-2 text-sm text-ink focus:border-teal-primary focus:outline-none"
              >
                <option value="">{t.whatsappDrawer.servicePlaceholder}</option>
                {t.services.items.map((item) => (
                  <option key={item.id} value={item.title}>
                    {item.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="booking-phone"
                className="block text-xs font-semibold text-teal-primary"
              >
                {t.whatsappDrawer.phoneLabel}
              </label>
              <input
                id="booking-phone"
                type="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setError('');
                }}
                placeholder={t.whatsappDrawer.phonePlaceholder}
                className="mt-1 w-full rounded-xl border border-teal-primary/20 bg-mint-light/40 px-3 py-2 text-sm text-ink focus:border-teal-primary focus:outline-none"
              />
            </div>

            {error && (
              <p className="rounded-xl bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                {error}
              </p>
            )}

            {!clinicConfig.isPhoneConfigured && (
              <p className="rounded-xl bg-mint-light px-3 py-2 text-xs leading-relaxed text-teal-dark">
                {t.whatsappDrawer.placeholderNotice} ({clinicConfig.whatsappNumber})
              </p>
            )}

            <div className="flex flex-col gap-2 pt-1">
              <button
                type="submit"
                disabled={!clinicConfig.isPhoneConfigured}
                className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all active:scale-95 ${
                  clinicConfig.isPhoneConfigured
                    ? 'cursor-pointer bg-[#128c7e] hover:bg-[#075e54]'
                    : 'cursor-not-allowed bg-[#128c7e]/50'
                }`}
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.whatsappDrawer.openWhatsapp}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </button>

              {phoneHref && (
                <a
                  href={phoneHref}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-teal-primary/20 bg-white px-4 py-2 text-sm font-semibold text-teal-dark transition-colors hover:bg-mint-light"
                >
                  <Phone className="h-4 w-4 text-teal-primary" />
                  <span>{t.whatsappDrawer.callInstead}</span>
                </a>
              )}
            </div>
          </form>
        </div>
      )}

      {/* Floating WhatsApp Button on all screens */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-label={t.whatsappDrawer.title}
        className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-[#128c7e] text-white shadow-lg shadow-teal-dark/25 transition-transform hover:scale-105 hover:bg-[#075e54] active:scale-95 focus:outline-none focus:ring-2 focus:ring-teal-primary focus:ring-offset-2"
      >
        {isOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <MessageCircle className="h-6 w-6" />
        )}
      </button>
    </div>
  );
}
