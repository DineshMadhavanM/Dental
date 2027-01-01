// Clinic configuration — replace placeholders with verified clinic details before launch.
// Do NOT invent doctor names, phone numbers, or addresses.

export const clinicConfig = {
  clinicName: {
    en: 'Hari Multi Specialty Dental Clinic',
    ta: 'ஹரி மல்டி ஸ்பெஷாலிட்டி டென்டல் கிளினிக்',
  },
  locationShort: {
    en: 'Periyakulam, Tamil Nadu',
    ta: 'பெரியகுளம், தமிழ்நாடு',
  },
  doctor: 'Dr. Saranya Hari, BDS, FME, MBA (Hospital Management)',
  address: 'Cumbum Main Road, Thandu Palayam, Periyakulam, Tamil Nadu 625601',
  phone: '+91 97917 07173',
  whatsappNumber: '919791707173',
  email: '[Clinic Email Address]',
  workingHours: 'Mon - Sat: 10:00 AM - 1:30 PM, 5:00 PM - 9:00 PM | Sunday: Holiday',
  // Set to a real E.164 digits-only string (e.g. '919876543210') once verified.
  // While placeholder is active, WhatsApp/Call actions display a friendly notice instead of dialing a fake number.
  isPhoneConfigured: true,
  media: {
    heroImage: '/images/hero-dental.jpg',
    clinicImage: '/images/clinic-interior.jpg',
    careImage: '/images/care-aesthetic.jpg',
    doctorImage: '/images/dr-saranya-hari.jpg',
    specialistImage: '/images/dr-raj-kumar.jpg',
    nishanthinyImage: '/images/dr-nishanthiny.jpg',
    ageImages: {
      children: '/images/age-children.jpg',
      teens: '/images/age-teens.jpg',
      adults: '/images/age-adults.jpg',
      seniors: '/images/age-seniors.jpg',
      together: '/images/age-together.jpg',
    },
    serviceImages: {
      checkup: '/images/service-checkup.jpg',
      rct: '/images/service-rct.jpg',
      braces: '/images/service-braces.jpg',
      crowns: '/images/service-crowns.jpg',
      whitening: '/images/service-whitening.jpg',
      pediatric: '/images/service-pediatric.jpg',
    },
  },
  placeholders: {
    clinicPhoto: {
      labelEn: 'AI preview — replace with clinic photo later',
      labelTa: 'AI முன்னோட்டம் — கிளினிக் புகைப்படம் பின்னர் சேர்க்கப்படும்',
      aspect: '4 / 3',
    },
    doctorPhoto: {
      labelEn: 'Doctor Photo Placeholder — Add later',
      labelTa: 'மருத்துவர் புகைப்படம் — பின்னர் சேர்க்கப்படும்',
      aspect: '1 / 1',
    },
  },
};

/**
 * Formats a safe tel: href only when a real phone number is configured.
 */
export function getPhoneHref() {
  if (!clinicConfig.isPhoneConfigured) return null;
  const cleaned = clinicConfig.phone.replace(/[^\d+]/g, '');
  return cleaned ? `tel:${cleaned}` : null;
}

/**
 * Formats a safe WhatsApp wa.me URL only when a real number is configured.
 */
export function getWhatsAppHref(message = '') {
  if (!clinicConfig.isPhoneConfigured) return null;
  const digits = clinicConfig.whatsappNumber.replace(/\D/g, '');
  if (!digits) return null;
  const encoded = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${digits}${encoded}`;
}
