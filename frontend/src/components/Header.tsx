import { useState, useEffect, useCallback } from 'react';
import { Phone, Clock, MapPin, Menu, X } from 'lucide-react';
import { FaWhatsapp, FaTelegram } from 'react-icons/fa';

/** Returns true if the pharmacy is currently open based on Israel time */
const isPharmacyOpen = (): boolean => {
  const now = new Date(
    new Date().toLocaleString('en-US', { timeZone: 'Asia/Jerusalem' })
  );
  const day = now.getDay(); // 0=Sun,1=Mon,...6=Sat
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const time = hours * 60 + minutes;

  // Saturday (Shabbat) – closed
  if (day === 6) return false;

  // Sunday(0), Monday(1), Wednesday(3), Thursday(4): 08:00-19:00
  if ([0, 1, 3, 4].includes(day)) {
    return time >= 480 && time < 1140;
  }

  // Tuesday(2), Friday(5): 08:00-14:00
  if ([2, 5].includes(day)) {
    return time >= 480 && time < 840;
  }

  return false;
};

const NAV_ITEMS = [
  { href: '#home', label: 'בית' },
  { href: '#services', label: 'שירותים' },
  { href: '#products', label: 'מוצרים' },
  { href: '#reviews', label: 'ביקורות' },
  { href: '#contact', label: 'צור קשר' },
];

export const Header = () => {
  const whatsappNumber = '972508210340';
  const telegramNumber = '972508210340';

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');
  const [open, setOpen] = useState(isPharmacyOpen);

  // Scroll shadow detection
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Refresh open/closed status every minute
  useEffect(() => {
    const id = setInterval(() => setOpen(isPharmacyOpen()), 60_000);
    return () => clearInterval(id);
  }, []);

  // Active section observer
  useEffect(() => {
    const ids = NAV_ITEMS.map((n) => n.href.replace('#', ''));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleNavClick = useCallback(
    (href: string) => {
      setMobileMenuOpen(false);
      const el = document.querySelector(href);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    },
    []
  );

  return (
    <>
      {/* Skip‑to‑content accessibility link */}
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:right-2 focus:z-[100] focus:bg-white focus:px-4 focus:py-2 focus:rounded focus:shadow-lg focus:text-[#2DAEA8] focus:font-bold"
        style={{ fontFamily: 'Heebo' }}
      >
        דלג לתוכן
      </a>

      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg'
            : 'bg-white shadow-md'
        }`}
        role="banner"
      >
        {/* ────── Top Info Bar ────── */}
        <div className="border-b border-gray-100 bg-gradient-to-l from-[#2DAEA8]/5 to-transparent">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center py-2 text-sm">
              {/* Right side — phone, cannabis, messaging */}
              <div className="flex gap-3 items-center flex-wrap">
                {/* Phone */}
                <a
                  href="tel:04-9832366"
                  className="flex items-center gap-1 text-[#636363] hover:text-[#2DAEA8] transition-colors"
                  style={{ fontFamily: 'Heebo' }}
                  aria-label="התקשר לבית מרקחת 04-9832366"
                >
                  <Phone size={14} />
                  <span className="hidden sm:inline">04-9832366</span>
                </a>

                {/* Cannabis button */}
                <a
                  href="https://easycannabis.co.il/pharms/oranim-kiryat-tivon?utm_campaign=pharm-products-query&utm_source=%D7%91%D7%99%D7%AA-%D7%9E%D7%A8%D7%A7%D7%97%D7%AA-%D7%90%D7%95%D7%A8%D7%A0%D7%99%D7%9D-%D7%A7%D7%A8%D7%99%D7%AA-%D7%98%D7%91%D7%A2%D7%95%D7%9F&utm_medium=whatsapp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-green-600 to-green-700 text-white px-4 py-1 rounded-full hover:from-green-700 hover:to-green-800 font-semibold transition-all duration-200 text-xs sm:text-sm shadow-sm hover:shadow-md"
                  style={{ fontFamily: 'Heebo' }}
                >
                  🌿 מוצרי קנאביס
                </a>

                {/* WhatsApp & Telegram */}
                <div className="flex gap-2 items-center">
                  <a
                    href={`https://wa.me/${whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-green-600 hover:text-green-700 transition-colors hover:scale-110 transform"
                    aria-label="שלח הודעה בוואטסאפ"
                  >
                    <FaWhatsapp size={20} />
                  </a>
                  <a
                    href={`https://t.me/+${telegramNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:text-blue-600 transition-colors hover:scale-110 transform"
                    aria-label="שלח הודעה בטלגרם"
                  >
                    <FaTelegram size={20} />
                  </a>
                </div>
              </div>

              {/* Left side — hours, location, open badge */}
              <div className="hidden md:flex gap-4 items-center text-[#636363]">
                {/* Open / Closed indicator */}
                <span
                  className={`flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-bold ${
                    open
                      ? 'bg-green-100 text-green-700'
                      : 'bg-red-100 text-red-600'
                  }`}
                  style={{ fontFamily: 'Heebo' }}
                  aria-live="polite"
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      open ? 'bg-green-500 animate-pulse' : 'bg-red-500'
                    }`}
                  />
                  {open ? 'פתוח עכשיו' : 'סגור'}
                </span>

                <div
                  className="flex items-center gap-1"
                  style={{ fontFamily: 'Heebo' }}
                >
                  <Clock size={14} />
                  <span>א׳,ב׳,ד׳,ה׳: 08:00-19:00 | ג׳,ו׳: 08:00-14:00</span>
                </div>

                <a
                  href="https://waze.com/ul?q=בית+מרקחת+אורנים+קריית+טבעון"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 hover:text-[#2DAEA8] transition-colors"
                  style={{ fontFamily: 'Heebo' }}
                  aria-label="נווט עם Waze לבית מרקחת אורנים"
                >
                  <MapPin size={14} />
                  <span>קריית טבעון, מרכז מסחרי</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ────── Main Navigation ────── */}
        <div className="container mx-auto px-4">
          <nav
            className="flex justify-between items-center py-3"
            role="navigation"
            aria-label="ניווט ראשי"
          >
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#home');
              }}
              className="group flex items-center gap-3 transition-all duration-300 hover:scale-[1.03]"
              aria-label="בית מרקחת אורנים — דף הבית"
            >
              <img
                src="/images/logo.png"
                alt="לוגו בית מרקחת אורנים"
                className="h-12 md:h-14 w-auto rounded-lg shadow-md group-hover:shadow-xl transition-all duration-300"
                loading="eager"
              />
              <div>
                <h1
                  className="text-xl md:text-2xl font-bold text-[#272727] leading-tight"
                  style={{ fontFamily: 'Heebo' }}
                >
                  בית מרקחת אורנים
                </h1>
                <span
                  className="text-xs text-[#636363] hidden sm:block"
                  style={{ fontFamily: 'Heebo' }}
                >
                  חלק ממשפחת ש.ר.מ פארם
                </span>
              </div>
            </a>

            {/* Desktop nav links */}
            <ul className="hidden lg:flex gap-1 text-base font-medium items-center">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    className={`relative px-4 py-2 rounded-lg transition-all duration-200 ${
                      activeSection === item.href
                        ? 'text-[#2DAEA8] bg-[#2DAEA8]/10 font-bold'
                        : 'text-[#272727] hover:text-[#2DAEA8] hover:bg-[#2DAEA8]/5'
                    }`}
                    style={{ fontFamily: 'Heebo' }}
                    aria-current={
                      activeSection === item.href ? 'page' : undefined
                    }
                  >
                    {item.label}
                    {activeSection === item.href && (
                      <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-[#2DAEA8] rounded-full" />
                    )}
                  </a>
                </li>
              ))}
            </ul>

            {/* Desktop CTA */}
            <a
              href="tel:04-9832366"
              className="hidden lg:flex items-center gap-2 bg-gradient-to-r from-[#2DAEA8] to-[#1E8EC2] text-white px-5 py-2.5 rounded-full font-bold text-sm hover:shadow-lg hover:scale-105 transition-all duration-200"
              style={{ fontFamily: 'Heebo' }}
            >
              <Phone size={16} />
              התקשרו עכשיו
            </a>

            {/* Mobile hamburger */}
            <button
              className="lg:hidden relative w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'סגור תפריט' : 'פתח תפריט'}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </nav>
        </div>
      </header>

      {/* ────── Mobile slide‑in drawer ────── */}
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          mobileMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Drawer panel */}
      <div
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="תפריט ניווט"
        className={`fixed top-0 right-0 z-[70] h-full w-[300px] max-w-[85vw] bg-white shadow-2xl transform transition-transform duration-300 ease-out lg:hidden ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <img
              src="/images/logo.png"
              alt="לוגו"
              className="h-10 w-auto rounded-lg"
            />
            <span
              className="font-bold text-lg text-[#272727]"
              style={{ fontFamily: 'Heebo' }}
            >
              אורנים
            </span>
          </div>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="סגור תפריט"
          >
            <X size={22} />
          </button>
        </div>

        {/* Open/Closed badge (mobile) */}
        <div className="px-4 py-3 border-b border-gray-50">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
              open
                ? 'bg-green-100 text-green-700'
                : 'bg-red-100 text-red-600'
            }`}
            style={{ fontFamily: 'Heebo' }}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                open ? 'bg-green-500 animate-pulse' : 'bg-red-500'
              }`}
            />
            {open ? 'פתוח עכשיו' : 'סגור'}
          </span>
        </div>

        {/* Nav links */}
        <nav className="p-4" aria-label="תפריט נייד">
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className={`block px-4 py-3 rounded-xl text-base font-medium transition-all duration-200 ${
                    activeSection === item.href
                      ? 'text-[#2DAEA8] bg-[#2DAEA8]/10 font-bold'
                      : 'text-[#272727] hover:bg-gray-50'
                  }`}
                  style={{ fontFamily: 'Heebo' }}
                  aria-current={
                    activeSection === item.href ? 'page' : undefined
                  }
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Cannabis CTA */}
        <div className="px-4 pb-3">
          <a
            href="https://easycannabis.co.il/pharms/oranim-kiryat-tivon?utm_campaign=pharm-products-query&utm_source=%D7%91%D7%99%D7%AA-%D7%9E%D7%A8%D7%A7%D7%97%D7%AA-%D7%90%D7%95%D7%A8%D7%A0%D7%99%D7%9D-%D7%A7%D7%A8%D7%99%D7%AA-%D7%98%D7%91%D7%A2%D7%95%D7%9F&utm_medium=whatsapp"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-3 rounded-xl font-bold text-sm hover:from-green-700 hover:to-green-800 transition-all duration-200 shadow-sm"
            style={{ fontFamily: 'Heebo' }}
          >
            🌿 מוצרי קנאביס
          </a>
        </div>

        {/* Contact shortcuts */}
        <div className="px-4 space-y-2 pb-4">
          <a
            href="tel:04-9832366"
            className="flex items-center gap-3 px-4 py-3 rounded-xl bg-gradient-to-r from-[#2DAEA8] to-[#1E8EC2] text-white font-bold text-sm"
            style={{ fontFamily: 'Heebo' }}
          >
            <Phone size={18} />
            04-9832366
          </a>
          <div className="flex gap-2">
            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-green-50 text-green-700 font-bold text-sm hover:bg-green-100 transition-colors"
              style={{ fontFamily: 'Heebo' }}
            >
              <FaWhatsapp size={18} />
              וואטסאפ
            </a>
            <a
              href={`https://t.me/+${telegramNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-blue-50 text-blue-600 font-bold text-sm hover:bg-blue-100 transition-colors"
              style={{ fontFamily: 'Heebo' }}
            >
              <FaTelegram size={18} />
              טלגרם
            </a>
          </div>
        </div>

        {/* Hours & location */}
        <div className="px-4 pt-3 border-t border-gray-100 space-y-2 text-sm text-[#636363]">
          <div className="flex items-center gap-2" style={{ fontFamily: 'Heebo' }}>
            <Clock size={14} className="shrink-0" />
            <span>א׳,ב׳,ד׳,ה׳: 08:00-19:00</span>
          </div>
          <div className="flex items-center gap-2" style={{ fontFamily: 'Heebo' }}>
            <Clock size={14} className="shrink-0" />
            <span>ג׳,ו׳: 08:00-14:00</span>
          </div>
          <a
            href="https://waze.com/ul?q=בית+מרקחת+אורנים+קריית+טבעון"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-[#2DAEA8] transition-colors"
            style={{ fontFamily: 'Heebo' }}
          >
            <MapPin size={14} className="shrink-0" />
            <span>קריית טבעון, מרכז מסחרי</span>
          </a>
        </div>
      </div>

      {/* Spacer so content isn't hidden behind the fixed header */}
      <div className="h-[108px] md:h-[116px]" aria-hidden="true" />
    </>
  );
};
