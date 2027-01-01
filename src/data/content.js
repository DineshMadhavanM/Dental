// All bilingual website copy (en & ta) in a single file.
// Exact copy from specification is preserved verbatim, enriched with clinical dental highlights.

export const content = {
  en: {
    langLabel: 'English',
    menu: {
      home: 'Home',
      about: 'About Us',
      services: 'Services',
      whyUs: 'Why Choose Us',
      reviews: 'Reviews',
      contact: 'Contact',
      book: 'Book an Appointment',
    },
    hero: {
      headline: 'Healthy Smiles, Gentle Care.',
      subtext:
        'Complete dental care for your entire family at Hari Multi Specialty Dental Clinic. We listen, explain clearly, and treat with care.',
      primaryCta: 'Book an Appointment',
      secondaryCta: 'View Our Treatments',
      highlights: [
        'Comfort-Focused Dentistry',
        'Digital Diagnostics',
        'Autoclave Sterilization',
      ],
    },
    careByAge: {
      eyebrow: 'Care for Every Age',
      title: 'Care for every age',
      cards: [
        {
          id: 'children',
          age: 'Children',
          // DRAFT - needs doctor approval
          line: 'Gentle, playful check-ups that help little ones build fearless dental habits.',
          tags: [
            'Fluoride Therapy',
            'Pit & Fissure Sealants',
            'Pediatric Cavity Care',
          ],
        },
        {
          id: 'teens',
          age: 'Teens',
          // DRAFT - needs doctor approval
          line: 'Confident smile care including alignment guidance and cavity prevention.',
          tags: [
            'Braces & Clear Aligners',
            'Wisdom Tooth Check',
            'Enamel Protection',
          ],
        },
        {
          id: 'adults',
          age: 'Adults',
          // DRAFT - needs doctor approval
          line: 'Preventive, restorative, and pain-free treatments tailored to busy schedules.',
          tags: [
            'Root Canal (RCT)',
            'Zirconia Crowns & Implants',
            'Periodontal Gum Care',
          ],
        },
        {
          id: 'seniors',
          age: 'Seniors',
          // DRAFT - needs doctor approval
          line: 'Comfortable, patient-paced care for lasting teeth, gums, and natural function.',
          tags: [
            'Fixed Bridges & Dentures',
            'Implant Prosthesis',
            'Geriatric Oral Care',
          ],
        },
        {
          id: 'together',
          age: 'Together',
          isGroupShowcase: true,
          headlineFirst: 'Different Generations.',
          headlineAccent: 'One Caring Place.',
          // DRAFT - needs doctor approval
          line: 'Complete multi-specialty dental care for every generation of your family.',
          tags: [
            'Children & Teens Care',
            'Adults & Seniors Care',
            'All Specialists Under One Roof',
          ],
        },
      ],
    },
    about: {
      title: 'About Hari Multi Specialty Dental Clinic',
      p1: 'At Hari Multi Specialty Dental Clinic, we believe visiting the dentist should feel calm, clear, and comfortable. Whether you need a routine check-up or specialized treatment, we take the time to understand your concern.',
      p2: 'Before starting any procedure, we explain every option in simple language so you and your family can make confident decisions about your dental health.',
      p3: 'Equipped with 3 modern dental chairs, digital radiography, rotary endodontics, and strict autoclave sterilization protocols, our clinic delivers comprehensive preventive, restorative, orthodontic, prosthodontic, and pediatric dental care under one roof.',
      doctorEyebrow: 'Meet Our Doctor',
      doctorName: 'Dr. Saranya Hari, BDS, FME, MBA (Hospital Management)',
      doctorRole:
        'Founder & Chief Dental Surgeon – Hari Multi-Speciality Dental Clinic',
      doctorSpecialties: [
        'Endodontics & Restorative Care',
        'Cosmetic Smile Design',
        'Family & Pediatric Dentistry',
      ],
      stats: [
        { value: '12+', label: 'Years of Experience in Practice' },
        { value: '8,000+', label: 'Patients Served' },
        { value: '3', label: 'Dental Chairs' },
      ],
      specialistHeading: 'Our Dental Team & Specialists',
      tapHintFront: 'Tap or click card for qualifications',
      tapHintBack: 'Tap or click to flip back',
      specialists: [
        {
          id: 'raj-kumar',
          imageKey: 'specialistImage',
          name: 'Dr. Raj Kumar',
          specialty: 'MDS (Oral and Maxillofacial Surgery)',
          credentials: [
            {
              label: 'BDS',
              value: 'Karpaga Vinayaga Institute of Dental Sciences',
            },
            { label: 'MDS', value: 'Ragas Dental College' },
            {
              label: 'Special Trainee',
              value: 'Stanley Medical College, Chennai',
            },
            { label: 'Special Trainee', value: 'Adyar Cancer Institute' },
          ],
        },
        {
          id: 'nishanthiny',
          imageKey: 'nishanthinyImage',
          name: 'Dr. Nishanthiny',
          specialty: 'BDS',
          credentials: [
            {
              label: 'BDS',
              value: 'Sri Ramachandra Dental College, Chennai',
            },
          ],
        },
      ],
    },
    services: {
      title: 'Our Dental Services',
      subtitle:
        'Evidence-based dental treatments covering preventive hygiene, endodontics, orthodontics, dental implants, smile aesthetics, and pediatric care.',
      enquireLabel: 'Enquire on WhatsApp',
      enquirePrefix:
        'Hello Hari Multi Specialty Dental Clinic, I would like to enquire about:',
      items: [
        {
          id: 'checkup',
          title: 'Dental Check-up & Cleaning',
          description:
            'Regular exams, scaling, and polishing to keep your teeth and gums healthy.',
          keywords: [
            'Ultrasonic Scaling',
            'Oral Prophylaxis',
            'Periodontal Screening',
          ],
        },
        {
          id: 'rct',
          title: 'Root Canal Treatment (RCT)',
          description:
            'Gentle treatment to relieve tooth pain and save your natural tooth.',
          keywords: [
            'Rotary Endodontics',
            'Digital Apex Precision',
            'Post & Core Restoration',
          ],
        },
        {
          id: 'braces',
          title: 'Braces & Teeth Alignment',
          description:
            'Modern options to straighten teeth and improve your smile at any age.',
          keywords: [
            'Metal & Ceramic Braces',
            'Clear Aligners',
            'Bite & Jaw Alignment',
          ],
        },
        {
          id: 'crowns',
          title: 'Crowns, Bridges & Implants',
          description:
            'Strong, natural-looking replacements for missing or damaged teeth.',
          keywords: [
            'Titanium Dental Implants',
            'Zirconia & E-max Crowns',
            'Fixed Prosthodontics',
          ],
        },
        {
          id: 'whitening',
          title: 'Teeth Whitening & Smile Care',
          description:
            'Safe treatments to brighten stained teeth and refresh your smile.',
          keywords: [
            'In-Clinic Bleaching',
            'Composite Bonding',
            'Aesthetic Smile Design',
          ],
        },
        {
          id: 'pediatric',
          title: "Children's Dental Care",
          description:
            'Friendly, gentle dental care tailored to help children feel safe and relaxed.',
          keywords: [
            'Pediatric Pulpectomy',
            'Fluoride Varnish',
            'Space Maintainers',
          ],
        },
      ],
    },
    whyUs: {
      title: 'Why Choose Us?',
      subtitle:
        'Clinical precision, transparent communication, and compassionate care for every generation.',
      items: [
        {
          number: '01',
          title: 'Strict Hygiene',
          tag: 'Autoclave & Infection Control',
          description:
            'Clean clinic environment with properly sterilized instruments for your safety.',
        },
        {
          number: '02',
          title: 'Honest Advice',
          tag: 'Ethical Treatment Planning',
          description:
            'Treatments are explained clearly in English and Tamil before we begin.',
        },
        {
          number: '03',
          title: 'Patient Comfort First',
          tag: 'Gentle, Comfort-Focused Care',
          description:
            'Careful, gentle procedures designed to minimize pain and anxiety.',
        },
        {
          number: '04',
          title: 'Family-Friendly Care',
          tag: 'Multi-Specialty Dental Hub',
          description:
            'Complete multi-specialty services for children, adults, and seniors under one roof.',
        },
      ],
    },
    reviews: {
      eyebrow: 'Patient Feedback',
      title: 'Patient Reviews & Ratings',
      subtitle:
        'Share your experience at Hari Multi Specialty Dental Clinic to help other families in Periyakulam.',
      summaryLabel: 'Patient Rating',
      reviewsCountLabel: 'reviews',
      singleReviewLabel: 'review',
      noReviewsTitle: 'Be the first to share your experience',
      noReviewsBody:
        'Your honest feedback helps other patients feel confident and comfortable.',
      formTitle: 'Write a Review',
      nameLabel: 'Your Name',
      namePlaceholder: 'Enter your name',
      treatmentLabel: 'Treatment (Optional)',
      treatmentPlaceholder: 'Select treatment',
      ratingLabel: 'Your Rating',
      commentLabel: 'Your Review',
      commentPlaceholder: 'Tell us about your visit and care...',
      submitButton: 'Post Review',
      successMessage: 'Thank you! Your review has been posted.',
      validationError: 'Please enter your name, rating, and review.',
    },
    contact: {
      title: 'Visit Us or Book an Appointment',
      subtitle:
        'Walk-ins and prior appointments welcome for routine check-ups, toothache relief, and multi-specialty consultations.',
      labels: {
        doctor: 'Doctor',
        address: 'Address',
        phone: 'Phone / WhatsApp',
        email: 'Email',
        hours: 'Working Hours',
      },
      actions: {
        whatsapp: 'WhatsApp',
        call: 'Call Clinic',
        book: 'Book an Appointment',
        directions: 'View on Google Maps',
      },
    },
    faq: {
      eyebrow: 'Common Questions',
      title: 'Frequently Asked Dental Questions',
      subtitle:
        'Clear, medically accurate answers to help you plan your dental visit in Periyakulam.',
      items: [
        {
          q: 'Is Root Canal Treatment (RCT) painful?',
          a: 'With modern local anesthesia and rotary endodontic instruments, Root Canal Treatment is comfortable and designed to relieve toothache rather than cause pain.',
        },
        {
          q: 'How long do Dental Implants last?',
          a: 'With proper oral hygiene, regular dental check-ups, and healthy gums, titanium dental implants are designed to be a long-lasting replacement for missing teeth.',
        },
        {
          q: 'What is the right age for Braces or Clear Aligners?',
          a: 'An orthodontic evaluation is helpful around age 7–12, though teens and adults of any age can straighten their teeth with braces or clear aligners.',
        },
        {
          q: 'How often should I get Dental Check-up & Cleaning?',
          a: 'A routine dental exam and ultrasonic scaling every 6 months helps prevent cavities, tartar buildup, and gum disease early.',
        },
        {
          q: 'Do you treat children and senior citizens?',
          a: 'Yes. We provide complete family dental care for children, teens, adults, and senior citizens—including pediatric dentistry, crowns, bridges, dentures, and oral surgery.',
        },
        {
          q: 'How can I book an appointment at Hari Multi Specialty Dental Clinic?',
          a: 'Click any Book an Appointment button on this website to send your Name, Age, Service, and Phone Number via WhatsApp, or call +91 97917 07173 during clinic hours (Mon–Sat: 10:00 AM–1:30 PM & 5:00 PM–9:00 PM).',
        },
      ],
    },
    whatsappDrawer: {
      title: 'Book an Appointment',
      subtitle: 'Enter patient details to send on WhatsApp',
      nameLabel: 'Patient Name',
      namePlaceholder: 'Enter full name',
      ageLabel: 'Age',
      agePlaceholder: 'Age',
      serviceLabel: 'Dental Service',
      servicePlaceholder: 'Select a dental service',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '10-digit mobile number',
      defaultMessage:
        'Hello Hari Multi Specialty Dental Clinic, I would like to book an appointment.',
      openWhatsapp: 'Send on WhatsApp',
      callInstead: 'Call Clinic',
      close: 'Close',
      validationError:
        'Please fill in patient name, age, service, and phone number.',
      placeholderNotice:
        'Clinic WhatsApp number will be linked here once contact details are added.',
    },
    footer: {
      tagline: 'Caring for your smile, every step of the way.',
      clinicalNote:
        'Dental Clinic in Periyakulam • Preventive Dentistry • Root Canal (RCT) • Implants & Crowns • Braces & Aligners • Pediatric Care',
      disclaimer:
        'Medical Disclaimer: Content on this website is for general patient education and does not replace an in-person dental examination and diagnosis.',
      copyright:
        '© 2026 Hari Multi Specialty Dental Clinic. All rights reserved.',
    },
  },
  ta: {
    langLabel: 'தமிழ்',
    menu: {
      home: 'முகப்பு',
      about: 'எங்களைப் பற்றி',
      services: 'சிகிச்சைகள்',
      whyUs: 'ஏன் எங்களைத் தேர்வு செய்ய வேண்டும்',
      reviews: 'மதிப்புரைகள்',
      contact: 'தொடர்புக்கு',
      book: 'முன்பதிவு செய்ய',
    },
    hero: {
      headline: 'ஆரோக்கியமான புன்னகை, மென்மையான பராமரிப்பு.',
      subtext:
        'ஹரி மல்டி ஸ்பெஷாலிட்டி டென்டல் கிளினிக்கில் உங்கள் குடும்பம் அனைவருக்கும் முழுமையான பல் மருத்துவ சேவை. தெளிவான விளக்கம், கனிவான சிகிச்சை.',
      primaryCta: 'முன்பதிவு செய்யவும்',
      secondaryCta: 'சிகிச்சைகளைப் பார்க்க',
      highlights: [
        'மென்மையான பல் சிகிச்சை',
        'டிஜிட்டல் பரிசோதனை',
        'முழுமையான கிருமி நீக்கம்',
      ],
    },
    careByAge: {
      eyebrow: 'அனைத்து வயதினருக்கும்',
      title: 'அனைத்து வயதினருக்கும் பராமரிப்பு',
      cards: [
        {
          id: 'children',
          age: 'குழந்தைகள்',
          // DRAFT - needs doctor approval
          line: 'குழந்தைகள் பயமின்றி பல் பராமரிப்பைக் கற்றுக்கொள்ளும் கனிவான பரிசோதனைகள்.',
          tags: [
            'ஃபுளோரைடு பாதுகாப்பு',
            'பல் சொத்தை தடுப்பு',
            'குழந்தைகள் பல் சிகிச்சை',
          ],
        },
        {
          id: 'teens',
          age: 'இளையோர்',
          // DRAFT - needs doctor approval
          line: 'பல் சீரமைப்பு வழிகாட்டுதலும், சொத்தைப் பல் தடுப்பும் கொண்ட நம்பிக்கையான சிகிச்சை.',
          tags: [
            'பிரேசஸ் & அலைனர்ஸ்',
            'அறிவுப் பல் பரிசோதனை',
            'பல் எனாமல் பாதுகாப்பு',
          ],
        },
        {
          id: 'adults',
          age: 'பெரியவர்கள்',
          // DRAFT - needs doctor approval
          line: 'உங்கள் நேரத்திற்கேற்ற தடுப்பு மற்றும் வலியில்லா சிறப்பு பல் சிகிச்சைகள்.',
          tags: [
            'வேர் சிகிச்சை (RCT)',
            'செயற்கைப் பல் & கேப்',
            'ஈறு ஆரோக்கிய சிகிச்சை',
          ],
        },
        {
          id: 'seniors',
          age: 'முதியவர்கள்',
          // DRAFT - needs doctor approval
          line: 'முதியவர்களின் பற்கள் மற்றும் ஈறுகளின் ஆரோக்கியத்திற்கான பொறுமையான பராமரிப்பு.',
          tags: [
            'முழு செயற்கைப் பல்',
            'இம்ப்ளாண்ட் சிகிச்சை',
            'முதியோர் பல் பராமரிப்பு',
          ],
        },
        {
          id: 'together',
          age: 'ஒன்றாக',
          isGroupShowcase: true,
          headlineFirst: 'அனைத்து தலைமுறைக்கும்.',
          headlineAccent: 'ஒரே நம்பிக்கையான இடம்.',
          // DRAFT - needs doctor approval
          line: 'உங்கள் குடும்பத்தின் அனைத்து தலைமுறையினருக்கும் ஒரே இடத்தில் முழுமையான பல் மருத்துவம்.',
          tags: [
            'குழந்தைகள் & இளையோர் பராமரிப்பு',
            'பெரியவர்கள் & முதியோர் பராமரிப்பு',
            'அனைத்து சிறப்பு சிகிச்சைகளும் ஒரே இடத்தில்',
          ],
        },
      ],
    },
    about: {
      title: 'ஹரி மல்டி ஸ்பெஷாலிட்டி டென்டல் கிளினிக் பற்றி',
      p1: 'பல் மருத்துவமனைக்கு வருவது பயமின்றி, நிம்மதியாகவும் தெளிவாகவும் இருக்க வேண்டும் என்பதே எங்கள் நோக்கம். சாதாரண பரிசோதனையானாலும், சிறப்பு சிகிச்சையானாலும், உங்கள் பிரச்சனையைப் பொறுமையுடன் கேட்டு சிகிச்சை அளிக்கிறோம்.',
      p2: 'எந்தவொரு சிகிச்சையையும் தொடங்குவதற்கு முன், அதைப் பற்றிய விவரங்களை எளிய மொழியில் விளக்குகிறோம். இதனால் நீங்களும் உங்கள் குடும்பத்தினரும் நம்பிக்கையுடன் முடிவெடுக்க முடியும்.',
      p3: '3 நவீன பல் சிகிச்சை இருக்கைகள், டிஜிட்டல் எக்ஸ்-ரே, ரோட்டரி வேர் சிகிச்சை (Rotary Endodontics) மற்றும் கடுமையான ஆட்டோகிளேவ் கிருமி நீக்க முறைகளுடன், தடுப்பு மற்றும் சிறப்பு பல் சிகிச்சைகள் அனைத்தையும் ஒரே இடத்தில் வழங்குகிறோம்.',
      doctorEyebrow: 'எங்கள் மருத்துவரை சந்தியுங்கள்',
      doctorName: 'Dr. சரண்யா ஹரி, BDS, FME, MBA (Hospital Management)',
      doctorRole:
        'நிறுவனர் & தலைமை பல் அறுவை சிகிச்சை மருத்துவர் – ஹரி மல்டி ஸ்பெஷாலிட்டி டென்டல் கிளினிக்',
      doctorSpecialties: [
        'வேர் சிகிச்சை & பல் மறுசீரமைப்பு',
        'புன்னகை அழகுபடுத்துதல்',
        'குடும்ப & குழந்தைகள் பல் மருத்துவம்',
      ],
      stats: [
        { value: '12+', label: 'ஆண்டுகள் மருத்துவ அனுபவம்' },
        { value: '8,000+', label: 'பயனடைந்த நோயாளிகள்' },
        { value: '3', label: 'நவீன பல் சிகிச்சை இருக்கைகள்' },
      ],
      specialistHeading: 'எங்கள் மருத்துவக் குழு & சிறப்பு மருத்துவர்கள்',
      tapHintFront: 'தகுதிகளைப் பார்க்க அட்டையைத் தட்டவும்',
      tapHintBack: 'திரும்பப் பார்க்க தட்டவும்',
      specialists: [
        {
          id: 'raj-kumar',
          imageKey: 'specialistImage',
          name: 'Dr. ராஜ் குமார்',
          specialty: 'MDS (வாய் மற்றும் தாடை முக அறுவை சிகிச்சை)',
          credentials: [
            {
              label: 'BDS',
              value: 'கற்பக விநாயகா பல் மருத்துவ அறிவியல் நிறுவனம்',
            },
            { label: 'MDS', value: 'ராகாஸ் பல் மருத்துவக் கல்லூரி' },
            {
              label: 'சிறப்புப் பயிற்சி',
              value: 'ஸ்டான்லி மருத்துவக் கல்லூரி, சென்னை',
            },
            {
              label: 'சிறப்புப் பயிற்சி',
              value: 'அடையாறு புற்றுநோய் நிறுவனம்',
            },
          ],
        },
        {
          id: 'nishanthiny',
          imageKey: 'nishanthinyImage',
          name: 'Dr. நிஷாந்தினி',
          specialty: 'BDS',
          credentials: [
            {
              label: 'BDS',
              value: 'ஸ்ரீ ராமச்சந்திரா பல் மருத்துவக் கல்லூரி, சென்னை',
            },
          ],
        },
      ],
    },
    services: {
      title: 'எங்கள் பல் மருத்துவ சேவைகள்',
      subtitle:
        'பல் சுத்தம் செய்தல், வேர் சிகிச்சை, பல் சீரமைப்பு, இம்ப்ளாண்ட்ஸ், பல் வெண்மையாக்கல் மற்றும் குழந்தைகள் பல் மருத்துவம்.',
      enquireLabel: 'வாட்ஸ்அப்பில் விசாரிக்க',
      enquirePrefix:
        'வணக்கம் ஹரி மல்டி ஸ்பெஷாலிட்டி டென்டல் கிளினிக், நான் இந்த சிகிச்சையைப் பற்றி விசாரிக்க விரும்புகிறேன்:',
      items: [
        {
          id: 'checkup',
          title: 'பல் பரிசோதனை மற்றும் சுத்தம் செய்தல்',
          description:
            'பற்கள் மற்றும் ஈறுகளை ஆரோக்கியமாக வைத்திருக்க வழக்கமான பரிசோதனை மற்றும் சுத்தம் செய்தல்.',
          keywords: [
            'அல்ட்ராசோனிக் ஸ்கேலிங்',
            'பல் பாலிஷிங்',
            'ஈறு பரிசோதனை',
          ],
        },
        {
          id: 'rct',
          title: 'வேர் சிகிச்சை (Root Canal)',
          description:
            'பல் வலியைப் போக்கி, உங்கள் இயற்கை பல்லைப் பாதுகாக்கும் மென்மையான சிகிச்சை.',
          keywords: [
            'ரோட்டரி எண்டோடான்டிக்ஸ்',
            'வலியில்லா வேர் சிகிச்சை',
            'பல் மறுசீரமைப்பு',
          ],
        },
        {
          id: 'braces',
          title: 'பல் சீரமைப்பு (Braces / Aligners)',
          description:
            'வயது வித்தியாசமின்றி பற்களை நேராக்கி அழகான புன்னகையைப் பெற நவீன சிகிச்சைகள்.',
          keywords: [
            'மெட்டல் & செராமிக் பிரேசஸ்',
            'கிளியர் அலைனர்ஸ்',
            'பல் வரிசை சீரமைப்பு',
          ],
        },
        {
          id: 'crowns',
          title: 'செயற்கைப் பல் மற்றும் கேப் (Implants & Crowns)',
          description:
            'இழந்த அல்லது சேதமடைந்த பற்களுக்குப் பதிலாக இயற்கையான தோற்றமுடைய வலுவான பற்கள்.',
          keywords: [
            'டைட்டானியம் இம்ப்ளாண்ட்ஸ்',
            'சிர்கோனியா கேப்ஸ்',
            'பல் பாலம் (Bridge)',
          ],
        },
        {
          id: 'whitening',
          title: 'பல் வெண்மையாக்கல் மற்றும் அழகுபடுத்துதல்',
          description:
            'பற்களில் உள்ள கறைகளை நீக்கி, உங்கள் புன்னகையைப் பொலிவாக்கும் பாதுகாப்பான சிகிச்சைகள்.',
          keywords: [
            'பாதுகாப்பான பிளீச்சிங்',
            'கறை நீக்குதல்',
            'புன்னகை வடிவமைப்பு',
          ],
        },
        {
          id: 'pediatric',
          title: 'குழந்தைகள் பல் மருத்துவம்',
          description:
            'குழந்தைகள் பயமின்றி சிகிச்சை பெற ஏற்ற கனிவான மற்றும் மென்மையான பல் பராமரிப்பு.',
          keywords: [
            'குழந்தை பல் வேர் சிகிச்சை',
            'ஃபுளோரைடு வார்னிஷ்',
            'இட பராமரிப்பி',
          ],
        },
      ],
    },
    whyUs: {
      title: 'ஏன் எங்களைத் தேர்வு செய்ய வேண்டும்?',
      subtitle:
        'நவீன மருத்துவத் தரம், தெளிவான ஆலோசனை மற்றும் குடும்பம் முழுமைக்குமான கனிவான பராமரிப்பு.',
      items: [
        {
          number: '01',
          title: 'சுத்தம் மற்றும் பாதுகாப்பு',
          tag: 'ஆட்டோகிளேவ் கிருமி நீக்கம்',
          description:
            'உங்கள் பாதுகாப்பிற்காக நன்கு சுத்தப்படுத்தப்பட்ட கருவிகள் மற்றும் சுகாதாரமான சூழல்.',
        },
        {
          number: '02',
          title: 'தெளிவான வழிகாட்டுதல்',
          tag: 'நேர்மையான சிகிச்சை திட்டம்',
          description:
            'சிகிச்சைக்கு முன் அனைத்து விவரங்களும் தமிழ் மற்றும் ஆங்கிலத்தில் தெளிவாக விளக்கப்படும்.',
        },
        {
          number: '03',
          title: 'மென்மையான சிகிச்சை',
          tag: 'பயமில்லாத நவீன பராமரிப்பு',
          description:
            'வலி மற்றும் பயத்தைக் குறைக்கும் வகையில் பொறுமையாகவும் கனிவாகவும் அளிக்கப்படும் சிகிச்சை.',
        },
        {
          number: '04',
          title: 'குடும்பம் முழுமைக்கும்',
          tag: 'மல்டி ஸ்பெஷாலிட்டி பல் மருத்துவம்',
          description:
            'குழந்தைகள், பெரியவர்கள் மற்றும் முதியவர்கள் என அனைவருக்கும் ஒரே இடத்தில் அனைத்து பல் சிகிச்சைகள்.',
        },
      ],
    },
    reviews: {
      eyebrow: 'நோயாளி கருத்துகள்',
      title: 'நோயாளிகளின் மதிப்புரைகள் & மதிப்பீடுகள்',
      subtitle:
        'ஹரி மல்டி ஸ்பெஷாலிட்டி டென்டல் கிளினிக்கில் உங்கள் அனுபவத்தைப் பகிர்ந்து கொள்ளுங்கள்.',
      summaryLabel: 'மதிப்பீடு',
      reviewsCountLabel: 'மதிப்புரைகள்',
      singleReviewLabel: 'மதிப்புரை',
      noReviewsTitle: 'முதல் மதிப்புரையைப் பகிரவும்',
      noReviewsBody:
        'உங்கள் கருத்து மற்ற குடும்பங்களுக்கும் நம்பிக்கையுடன் வர உதவும்.',
      formTitle: 'மதிப்புரை எழுதவும்',
      nameLabel: 'உங்கள் பெயர்',
      namePlaceholder: 'பெயரை உள்ளிடவும்',
      treatmentLabel: 'சிகிச்சை (விருப்பமானால்)',
      treatmentPlaceholder: 'சிகிச்சையைத் தேர்ந்தெடுக்கவும்',
      ratingLabel: 'உங்கள் மதிப்பீடு',
      commentLabel: 'உங்கள் கருத்து',
      commentPlaceholder: 'உங்கள் சிகிச்சை அனுபவத்தைப் பற்றி எழுதுங்கள்...',
      submitButton: 'மதிப்புரையைப் பதிவிடவும்',
      successMessage: 'நன்றி! உங்கள் மதிப்புரை வெற்றிகரமாக பதிவிடப்பட்டது.',
      validationError:
        'தயவுசெய்து உங்கள் பெயர், மதிப்பீடு மற்றும் கருத்தை உள்ளிடவும்.',
    },
    contact: {
      title: 'நேரில் வர அல்லது முன்பதிவு செய்ய',
      subtitle:
        'வழக்கமான பல் பரிசோதனை, திடீர் பல் வலி மற்றும் சிறப்பு பல் ஆலோசனைகளுக்கு நேரிலும் முன்பதிவு மூலமும் அணுகலாம்.',
      labels: {
        doctor: 'மருத்துவர்',
        address: 'முகவரி',
        phone: 'தொலைபேசி / வாட்ஸ்அப்',
        email: 'மின்னஞ்சல்',
        hours: 'மருத்துவமனை நேரம்',
      },
      actions: {
        whatsapp: 'வாட்ஸ்அப்',
        call: 'அழைக்க',
        book: 'முன்பதிவு செய்யவும்',
        directions: 'கூகுள் மேப்பில் பார்க்க',
      },
    },
    faq: {
      eyebrow: 'பொதுவான கேள்விகள்',
      title: 'அடிக்கடி கேட்கப்படும் பல் மருத்துவ கேள்விகள்',
      subtitle:
        'உங்கள் பல் மருத்துவ சிகிச்சைக்கு முன் தெளிவான தகவல்களை அறிந்து கொள்ளுங்கள்.',
      items: [
        {
          q: 'வேர் சிகிச்சை (Root Canal) வலி ஏற்படுத்துமா?',
          a: 'நவீன மயக்க மருந்து மற்றும் ரோட்டரி கருவிகள் மூலம் செய்யப்படும் வேர் சிகிச்சை வலியின்றி, உங்கள் பல் வலியைக் குறைத்து இயற்கை பல்லைப் பாதுகாக்கிறது.',
        },
        {
          q: 'பல் இம்ப்ளாண்ட் (Dental Implants) எவ்வளவு காலம் நீடிக்கும்?',
          a: 'சரியான பல் சுத்தம் மற்றும் வழக்கமான பரிசோதனைகளுடன், டைட்டானியம் பல் இம்ப்ளாண்ட் நீண்ட காலத்திற்கு வலுவான இயற்கை பல் போல் செயல்படும்.',
        },
        {
          q: 'பல் சீரமைப்பு (Braces / Aligners) எந்த வயதில் செய்யலாம்?',
          a: 'குழந்தைகள் முதல் பெரியவர்கள் வரை எந்த வயதினரும் பிரேசஸ் அல்லது கிளியர் அலைனர்கள் மூலம் பற்களை நேராக்கலாம்.',
        },
        {
          q: 'எத்தனை மாதங்களுக்கு ஒருமுறை பல் பரிசோதனை செய்ய வேண்டும்?',
          a: '6 மாதங்களுக்கு ஒருமுறை பல் பரிசோதனை மற்றும் அல்ட்ராசோனிக் ஸ்கேலிங் செய்வது சொத்தைப் பல் மற்றும் ஈறு பிரச்சனைகளைத் தடுக்கும்.',
        },
        {
          q: 'குழந்தைகள் மற்றும் முதியவர்களுக்கு சிறப்பு சிகிச்சைகள் உள்ளதா?',
          a: 'ஆம். குழந்தைகள், இளையோர், பெரியவர்கள் மற்றும் முதியவர்கள் அனைவருக்கும் ஒரே இடத்தில் அனைத்து பல் சிகிச்சைகளும் வழங்கப்படுகின்றன.',
        },
        {
          q: 'எப்படி முன்பதிவு செய்வது?',
          a: 'இணையதளத்தில் உள்ள "முன்பதிவு செய்ய" பொத்தானை அழுத்தி வாட்ஸ்அப் மூலம் விவரங்களை அனுப்பலாம் அல்லது +91 97917 07173 எண்ணில் அழைக்கலாம் (திங்கள்–சனி: 10:00 AM–1:30 PM & 5:00 PM–9:00 PM).',
        },
      ],
    },
    whatsappDrawer: {
      title: 'முன்பதிவு செய்ய',
      subtitle: 'வாட்ஸ்அப்பில் அனுப்ப நோயாளியின் விவரங்களை உள்ளிடவும்',
      nameLabel: 'நோயாளியின் பெயர்',
      namePlaceholder: 'முழுப் பெயரை உள்ளிடவும்',
      ageLabel: 'வயது',
      agePlaceholder: 'வயது',
      serviceLabel: 'பல் சிகிச்சை',
      servicePlaceholder: 'சிகிச்சையைத் தேர்ந்தெடுக்கவும்',
      phoneLabel: 'தொலைபேசி எண்',
      phonePlaceholder: 'மொபைல் எண்',
      defaultMessage:
        'வணக்கம் ஹரி மல்டி ஸ்பெஷாலிட்டி டென்டல் கிளினிக், நான் மருத்துவ ஆலோசனைக்கு முன்பதிவு செய்ய விரும்புகிறேன்.',
      openWhatsapp: 'வாட்ஸ்அப்பில் அனுப்பவும்',
      callInstead: 'தொலைபேசியில் அழைக்க',
      close: 'மூடு',
      validationError:
        'தயவுசெய்து பெயர், வயது, சிகிச்சை மற்றும் தொலைபேசி எண்ணை உள்ளிடவும்.',
      placeholderNotice:
        'கிளினிக் வாட்ஸ்அப் எண் சேர்க்கப்பட்டவுடன் இங்கே நேரடியாக இணைக்கப்படும்.',
    },
    footer: {
      tagline: 'உங்கள் புன்னகையைப் பாதுகாக்கும் நம்பிக்கையான பல் மருத்துவ சேவை.',
      clinicalNote:
        'பெரியகுளம் பல் மருத்துவமனை • தடுப்பு பல் மருத்துவம் • வேர் சிகிச்சை (RCT) • இம்ப்ளாண்ட்ஸ் & கேப்ஸ் • பல் சீரமைப்பு • குழந்தைகள் பல் பராமரிப்பு',
      disclaimer:
        'மருத்துவ அறிவிப்பு: இந்த இணையதளத்தில் உள்ள தகவல்கள் பொதுவான விழிப்புணர்வுக்காக மட்டுமே; நேரில் மருத்துவர் பரிசோதனைக்கு மாற்றாகாது.',
      copyright:
        '© 2026 ஹரி மல்டி ஸ்பெஷாலிட்டி டென்டல் கிளினிக். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
    },
  },
};
