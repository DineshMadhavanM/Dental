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
  presetMessage,
}) {
  const [message, setMessage] = useState(
    presetMessage || t.whatsappDrawer.defaultMessage
  );

  useEffect(() => {
    setMessage(presetMessage || t.whatsappDrawer.defaultMessage);
  }, [presetMessage, t.whatsappDrawer.defaultMessage]);

  const waHref = getWhatsAppHref(message);
  const phoneHref = getPhoneHref();

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {/* Toggleable WhatsApp Booking Panel */}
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
              className="rounded-full p-1.5 text-ink/60 transition-colors hover:bg-mint-light hover:text-teal-dark"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-4">
            <label
              htmlFor="wa-message-input"
              className="block text-xs font-semibold text-teal-primary"
            >
              {t.whatsappDrawer.messageLabel}
            </label>
            <textarea
              id="wa-message-input"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="mt-1.5 w-full rounded-2xl border border-teal-primary/20 bg-mint-light/40 p-3 text-sm text-ink focus:border-teal-primary focus:outline-none"
            />
          </div>

          {!clinicConfig.isPhoneConfigured && (
            <p className="mt-3 rounded-xl bg-mint-light px-3 py-2 text-xs leading-relaxed text-teal-dark">
              {t.whatsappDrawer.placeholderNotice} ({clinicConfig.whatsappNumber})
            </p>
          )}

          <div className="mt-4 flex flex-col gap-2">
            {waHref ? (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#128c7e] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#075e54]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.whatsappDrawer.openWhatsapp}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : (
              <button
                type="button"
                disabled
                className="inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-full bg-[#128c7e]/50 px-4 py-2.5 text-sm font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.whatsappDrawer.openWhatsapp}</span>
              </button>
            )}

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
        </div>
      )}

      {/* Floating WhatsApp Button on all screens */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-label={t.whatsappDrawer.title}
        className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-[#128c7e] text-white shadow-lg shadow-teal-dark/25 transition-transform hover:scale-105 hover:bg-[#075e54] focus:outline-none focus:ring-2 focus:ring-teal-primary focus:ring-offset-2"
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
