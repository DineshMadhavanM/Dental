import { useState } from 'react';
import { Menu, X, CalendarCheck } from 'lucide-react';
import { clinicConfig } from '../config/clinic';

export default function Header({ lang, onToggleLang, t, onOpenWhatsApp }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: '#home', label: t.menu.home },
    { href: '#about', label: t.menu.about },
    { href: '#services', label: t.menu.services },
    { href: '#why-us', label: t.menu.whyUs },
    { href: '#reviews', label: t.menu.reviews },
    { href: '#contact', label: t.menu.contact },
  ];

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-5 lg:px-6">
      <div className="mx-auto max-w-360 rounded-full border border-teal-primary/12 bg-white/95 px-3.5 py-2.5 shadow-xl shadow-teal-dark/8 backdrop-blur-md sm:px-6 sm:py-3">
        <div className="flex items-center justify-between gap-2 sm:gap-3">
          {/* Brand */}
          <a
            href="#home"
            className="flex min-w-0 items-center gap-2 text-teal-dark focus:outline-none sm:gap-2.5"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-mint-light text-teal-primary shadow-xs sm:h-10 sm:w-10">
              <svg
                viewBox="0 0 32 32"
                className="h-5 w-5"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M7 18c2.5 4.2 5.6 6 9 6s6.5-1.8 9-6"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <circle cx="11.5" cy="11.5" r="1.5" fill="#e5834b" />
                <circle cx="20.5" cy="11.5" r="1.5" fill="#e5834b" />
              </svg>
            </span>
            <span className="font-heading truncate text-sm font-bold tracking-tight sm:text-base 2xl:text-lg">
              <span className="sm:hidden">
                {lang === 'ta' ? 'ஹரி டென்டல்' : 'Hari Dental'}
              </span>
              <span className="hidden sm:inline">
                {clinicConfig.clinicName[lang]}
              </span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-3 2xl:gap-5 xl:flex"
          >
            {navItems.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap py-1 text-[13px] font-semibold transition-colors 2xl:text-sm ${
                  idx === 0
                    ? 'border-b-2 border-teal-primary text-teal-primary'
                    : 'text-ink/80 hover:text-teal-primary'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {/* Language Toggle */}
            <div
              role="group"
              aria-label="Language switch"
              className="inline-flex items-center rounded-full border border-teal-primary/20 bg-mint-light p-0.5 text-[11px] font-semibold sm:text-xs"
            >
              <button
                type="button"
                onClick={() => onToggleLang('en')}
                className={`cursor-pointer rounded-full px-2 py-1 transition-all active:scale-95 sm:px-2.5 ${
                  lang === 'en'
                    ? 'bg-teal-primary text-white shadow-xs'
                    : 'text-teal-dark hover:text-teal-primary'
                }`}
              >
                <span className="sm:hidden">EN</span>
                <span className="hidden sm:inline">English</span>
              </button>
              <span className="px-0.5 text-teal-primary/40" aria-hidden="true">
                |
              </span>
              <button
                type="button"
                onClick={() => onToggleLang('ta')}
                className={`cursor-pointer rounded-full px-2 py-1 transition-all active:scale-95 sm:px-2.5 ${
                  lang === 'ta'
                    ? 'bg-teal-primary text-white shadow-xs'
                    : 'text-teal-dark hover:text-teal-primary'
                }`}
              >
                தமிழ்
              </button>
            </div>

            {/* Desktop Book Button */}
            <button
              type="button"
              onClick={onOpenWhatsApp}
              className="hidden cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full bg-teal-primary px-3.5 py-2 text-xs font-semibold text-white shadow-md shadow-teal-primary/20 transition-all hover:bg-teal-dark lg:inline-flex 2xl:px-4 2xl:text-sm"
            >
              <CalendarCheck className="h-4 w-4 text-gold-accent" />
              <span>{t.menu.book}</span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-teal-primary/15 bg-white text-teal-dark xl:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Dropdown Menu */}
      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-7xl rounded-3xl border border-teal-primary/10 bg-white/98 p-4 shadow-xl backdrop-blur-md xl:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1.5">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-mint-light hover:text-teal-primary"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenWhatsApp();
              }}
              className="mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-teal-primary px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-dark"
            >
              <CalendarCheck className="h-4 w-4 text-gold-accent" />
              <span>{t.menu.book}</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
