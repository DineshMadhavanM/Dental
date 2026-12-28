Build a one-page website for "Hari Multi Specialty Dental Clinic", Periyakulam, Tamil Nadu.

## Tech
- React + Vite, Tailwind CSS, GSAP with ScrollTrigger for scroll animations
- Mobile first. No horizontal page scroll. Fast on low-end phones.
- Keep all text in one content file (en and ta) and all clinic details in one config file.

## Style
- Calm, premium, plenty of white space, rounded cards, soft shadows
- Colours: teal #0f766e, dark teal #083f3c, light mint #eef8f6, white #ffffff, text #1e293b, gold accent #c9a45c
- Fonts: Playfair Display (English headings), Manrope (English body), Noto Serif Tamil and Noto Sans Tamil (Tamil)
- Take inspiration for layout and motion from https://www.drgandhidental.com/ . Do not copy its text, images, logo or code.
- Language toggle "English | தமிழ்" at top right. It switches all text and remembers the choice.

## Sections and animations
1. Sticky header: clinic name, menu, language toggle, Book button. Collapses to a menu icon on phones.
2. Hero: heading fades up, a smile curve draws itself, two buttons.
3. Care for every age: cards for Children, Teens, Adults, Seniors. The section pins and each card slides over the previous one while scrolling. On phones, stack normally with fade up.
4. About: two paragraphs beside a clinic photo, sliding in from opposite sides.
5. Services: six cards with icons. On desktop, vertical scroll moves them sideways. On phones, swipe with the next card peeking in.
6. Why choose us: four numbered points that appear one by one.
7. Contact: details, WhatsApp and call buttons.
8. Footer: tagline and copyright.
- Floating WhatsApp button on all screens.
- Respect prefers-reduced-motion. All content stays readable without animation.

## Content (use exactly)

### Menu (en / ta)
Home / முகப்பு
About Us / எங்களைப் பற்றி
Services / சிகிச்சைகள்
Why Choose Us / ஏன் எங்களைத் தேர்வு செய்ய வேண்டும்
Contact / தொடர்புக்கு
Book an Appointment / முன்பதிவு செய்ய

### Hero
Healthy Smiles, Gentle Care. / ஆரோக்கியமான புன்னகை, மென்மையான பராமரிப்பு.
Complete dental care for your entire family at Hari Multi Specialty Dental Clinic. We listen, explain clearly, and treat with care. / ஹரி மல்டி ஸ்பெஷாலிட்டி டென்டல் கிளினிக்கில் உங்கள் குடும்பம் அனைவருக்கும் முழுமையான பல் மருத்துவ சேவை. தெளிவான விளக்கம், கனிவான சிகிச்சை.
Buttons: Book an Appointment / முன்பதிவு செய்யவும் ; View Our Treatments / சிகிச்சைகளைப் பார்க்க

### About
Title: About Hari Multi Specialty Dental Clinic / ஹரி மல்டி ஸ்பெஷாலிட்டி டென்டல் கிளினிக் பற்றி
P1 en: At Hari Multi Specialty Dental Clinic, we believe visiting the dentist should feel calm, clear, and comfortable. Whether you need a routine check-up or specialized treatment, we take the time to understand your concern.
P1 ta: பல் மருத்துவமனைக்கு வருவது பயமின்றி, நிம்மதியாகவும் தெளிவாகவும் இருக்க வேண்டும் என்பதே எங்கள் நோக்கம். சாதாரண பரிசோதனையானாலும், சிறப்பு சிகிச்சையானாலும், உங்கள் பிரச்சனையைப் பொறுமையுடன் கேட்டு சிகிச்சை அளிக்கிறோம்.
P2 en: Before starting any procedure, we explain every option in simple language so you and your family can make confident decisions about your dental health.
P2 ta: எந்தவொரு சிகிச்சையையும் தொடங்குவதற்கு முன், அதைப் பற்றிய விவரங்களை எளிய மொழியில் விளக்குகிறோம். இதனால் நீங்களும் உங்கள் குடும்பத்தினரும் நம்பிக்கையுடன் முடிவெடுக்க முடியும்.

### Services: Our Dental Services / எங்கள் பல் மருத்துவ சேவைகள்
1. Dental Check-up & Cleaning: Regular exams, scaling, and polishing to keep your teeth and gums healthy.
   பல் பரிசோதனை மற்றும் சுத்தம் செய்தல்: பற்கள் மற்றும் ஈறுகளை ஆரோக்கியமாக வைத்திருக்க வழக்கமான பரிசோதனை மற்றும் சுத்தம் செய்தல்.
2. Root Canal Treatment (RCT): Gentle treatment to relieve tooth pain and save your natural tooth.
   வேர் சிகிச்சை (Root Canal): பல் வலியைப் போக்கி, உங்கள் இயற்கை பல்லைப் பாதுகாக்கும் மென்மையான சிகிச்சை.
3. Braces & Teeth Alignment: Modern options to straighten teeth and improve your smile at any age.
   பல் சீரமைப்பு (Braces / Aligners): வயது வித்தியாசமின்றி பற்களை நேராக்கி அழகான புன்னகையைப் பெற நவீன சிகிச்சைகள்.
4. Crowns, Bridges & Implants: Strong, natural-looking replacements for missing or damaged teeth.
   செயற்கைப் பல் மற்றும் கேப் (Implants & Crowns): இழந்த அல்லது சேதமடைந்த பற்களுக்குப் பதிலாக இயற்கையான தோற்றமுடைய வலுவான பற்கள்.
5. Teeth Whitening & Smile Care: Safe treatments to brighten stained teeth and refresh your smile.
   பல் வெண்மையாக்கல் மற்றும் அழகுபடுத்துதல்: பற்களில் உள்ள கறைகளை நீக்கி, உங்கள் புன்னகையைப் பொலிவாக்கும் பாதுகாப்பான சிகிச்சைகள்.
6. Children's Dental Care: Friendly, gentle dental care tailored to help children feel safe and relaxed.
   குழந்தைகள் பல் மருத்துவம்: குழந்தைகள் பயமின்றி சிகிச்சை பெற ஏற்ற கனிவான மற்றும் மென்மையான பல் பராமரிப்பு.

### Why Choose Us / ஏன் எங்களைத் தேர்வு செய்ய வேண்டும்?
1. Strict Hygiene: Clean clinic environment with properly sterilized instruments for your safety.
   சுத்தம் மற்றும் பாதுகாப்பு: உங்கள் பாதுகாப்பிற்காக நன்கு சுத்தப்படுத்தப்பட்ட கருவிகள் மற்றும் சுகாதாரமான சூழல்.
2. Honest Advice: Treatments are explained clearly in English and Tamil before we begin.
   தெளிவான வழிகாட்டுதல்: சிகிச்சைக்கு முன் அனைத்து விவரங்களும் தமிழ் மற்றும் ஆங்கிலத்தில் தெளிவாக விளக்கப்படும்.
3. Patient Comfort First: Careful, gentle procedures designed to minimize pain and anxiety.
   மென்மையான சிகிச்சை: வலி மற்றும் பயத்தைக் குறைக்கும் வகையில் பொறுமையாகவும் கனிவாகவும் அளிக்கப்படும் சிகிச்சை.
4. Family-Friendly Care: Complete multi-specialty services for children, adults, and seniors under one roof.
   குடும்பம் முழுமைக்கும்: குழந்தைகள், பெரியவர்கள் மற்றும் முதியவர்கள் என அனைவருக்கும் ஒரே இடத்தில் அனைத்து பல் சிகிச்சைகள்.

### Contact: Visit Us or Book an Appointment / நேரில் வர அல்லது முன்பதிவு செய்ய
Doctor / மருத்துவர்: [Doctor Name & Qualification]
Address / முகவரி: [Full Clinic Address, Landmark, City, PIN]
Phone / WhatsApp / தொலைபேசி / வாட்ஸ்அப்: [Phone Number]
Email / மின்னஞ்சல்: [Clinic Email Address]
Working Hours / மருத்துவமனை நேரம்: [Days & Timings]

### Footer
Caring for your smile, every step of the way. / உங்கள் புன்னகையைப் பாதுகாக்கும் நம்பிக்கையான பல் மருத்துவ சேவை.
© 2026 Hari Multi Specialty Dental Clinic. All rights reserved. / © 2026 ஹரி மல்டி ஸ்பெஷாலிட்டி டென்டல் கிளினிக். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.

## Rules
- Do not invent doctor names, phone numbers, reviews, patient counts, years of experience or awards. Keep the placeholders.
- Age cards: write one short line each in both languages and mark them "DRAFT - needs doctor approval" in code comments.
- Use clearly marked placeholders for photos.
- First show me your plan. Then build, run it, and check it at 390px and 1440px widths in both languages.
