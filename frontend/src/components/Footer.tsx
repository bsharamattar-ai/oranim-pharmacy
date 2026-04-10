import { useState, useEffect } from 'react';
import {
  Phone,
  Clock,
  MapPin,
  Mail,
  ChevronUp,
  ArrowUpRight,
  Shield,
  Send,
} from 'lucide-react';
import { FaWhatsapp, FaTelegram, FaFacebookF, FaWaze } from 'react-icons/fa';

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      // In production, wire this to an API endpoint
      setSubmitted(true);
      setEmail('');
      setTimeout(() => setSubmitted(false), 4000);
    }
  };

  const quickLinks = [
    { href: '#home', label: 'בית' },
    { href: '#services', label: 'שירותים' },
    { href: '#products', label: 'מוצרים' },
    { href: '#reviews', label: 'ביקורות' },
    { href: '#contact', label: 'צור קשר' },
  ];

  const services = [
    'מרשמים ותרופות',
    'ייעוץ רוקח מקצועי',
    'קנאביס רפואי',
    'מוצרי קוסמטיקה',
    'ויטמינים ותוספים',
    'מוצרי תינוקות',
  ];

  const insurancePartners = [
    { name: 'מכבי', url: 'https://www.maccabi4u.co.il' },
    { name: 'מאוחדת', url: 'https://www.meuhedet.co.il' },
    { name: 'כללית', url: 'https://www.clalit.co.il' },
    { name: 'לאומית', url: 'https://www.leumit.co.il' },
  ];

  return (
    <>
      <footer
        className="relative bg-gradient-to-br from-[#0d2f3b] via-[#122e35] to-[#0a1e25] text-white overflow-hidden"
        role="contentinfo"
      >
        {/* Decorative top border */}
        <div className="h-1 bg-gradient-to-r from-[#2DAEA8] via-[#1E8EC2] to-[#118f38]" />

        {/* Subtle background pattern */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          aria-hidden="true"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
            backgroundSize: '50px 50px',
          }}
        />

        {/* ─── Main Footer Content ─── */}
        <div className="container mx-auto px-4 py-16 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {/* ── Column 1: About ── */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <img
                  src="/images/logo.png"
                  alt="לוגו בית מרקחת אורנים"
                  className="h-12 w-auto rounded-lg"
                  loading="lazy"
                />
                <h3
                  className="text-xl font-bold"
                  style={{ fontFamily: 'Heebo' }}
                >
                  בית מרקחת אורנים
                </h3>
              </div>
              <p
                className="text-gray-400 text-sm leading-relaxed mb-6"
                style={{ fontFamily: 'Heebo' }}
              >
                בית המרקחת הוותיק ביותר בקריית טבעון, חלק ממשפחת ש.ר.מ פארם.
                אנחנו כאן כדי לדאוג לבריאותכם למעלה מ-50 שנה עם שירות אישי,
                מקצועי וחם.
              </p>

              {/* Social links */}
              <div className="flex gap-3">
                <a
                  href="https://wa.me/972526883667"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-green-600/20 text-green-400 hover:bg-green-600 hover:text-white transition-all duration-200"
                  aria-label="וואטסאפ"
                >
                  <FaWhatsapp size={18} />
                </a>
                <a
                  href="https://t.me/+972526883667"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-500/20 text-blue-400 hover:bg-blue-500 hover:text-white transition-all duration-200"
                  aria-label="טלגרם"
                >
                  <FaTelegram size={18} />
                </a>
                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-700/20 text-blue-300 hover:bg-blue-700 hover:text-white transition-all duration-200"
                  aria-label="פייסבוק"
                >
                  <FaFacebookF size={16} />
                </a>
                <a
                  href="https://waze.com/ul?q=בית+מרקחת+אורנים+קריית+טבעון"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500 hover:text-white transition-all duration-200"
                  aria-label="נווט עם Waze"
                >
                  <FaWaze size={18} />
                </a>
              </div>
            </div>

            {/* ── Column 2: Quick Links ── */}
            <div>
              <h3
                className="text-lg font-bold mb-5 flex items-center gap-2"
                style={{ fontFamily: 'Heebo' }}
              >
                <span className="w-8 h-0.5 bg-[#2DAEA8] rounded-full" />
                קישורים מהירים
              </h3>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="group flex items-center gap-2 text-gray-400 hover:text-[#2DAEA8] transition-colors text-sm"
                      style={{ fontFamily: 'Heebo' }}
                    >
                      <ArrowUpRight
                        size={14}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="https://easycannabis.co.il/pharms/oranim-kiryat-tivon"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2 text-green-400 hover:text-green-300 transition-colors text-sm font-medium"
                    style={{ fontFamily: 'Heebo' }}
                  >
                    <ArrowUpRight
                      size={14}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                    🌿 מוצרי קנאביס
                  </a>
                </li>
              </ul>
            </div>

            {/* ── Column 3: Services ── */}
            <div>
              <h3
                className="text-lg font-bold mb-5 flex items-center gap-2"
                style={{ fontFamily: 'Heebo' }}
              >
                <span className="w-8 h-0.5 bg-[#1E8EC2] rounded-full" />
                שירותים
              </h3>
              <ul className="space-y-3">
                {services.map((service) => (
                  <li
                    key={service}
                    className="text-gray-400 text-sm flex items-center gap-2"
                    style={{ fontFamily: 'Heebo' }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2DAEA8]/50 shrink-0" />
                    {service}
                  </li>
                ))}
              </ul>
            </div>

            {/* ── Column 4: Contact Info ── */}
            <div>
              <h3
                className="text-lg font-bold mb-5 flex items-center gap-2"
                style={{ fontFamily: 'Heebo' }}
              >
                <span className="w-8 h-0.5 bg-[#118f38] rounded-full" />
                צרו קשר
              </h3>

              <div className="space-y-4 mb-6">
                <a
                  href="tel:04-9832366"
                  className="flex items-center gap-3 text-gray-400 hover:text-[#2DAEA8] transition-colors group"
                  style={{ fontFamily: 'Heebo' }}
                >
                  <span className="w-9 h-9 flex items-center justify-center rounded-lg bg-[#2DAEA8]/10 text-[#2DAEA8] group-hover:bg-[#2DAEA8] group-hover:text-white transition-all duration-200">
                    <Phone size={16} />
                  </span>
                  <span className="text-sm">04-9832366</span>
                </a>

                <a
                  href="https://waze.com/ul?q=בית+מרקחת+אורנים+קריית+טבעון"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-400 hover:text-[#2DAEA8] transition-colors group"
                  style={{ fontFamily: 'Heebo' }}
                >
                  <span className="w-9 h-9 flex items-center justify-center rounded-lg bg-[#2DAEA8]/10 text-[#2DAEA8] group-hover:bg-[#2DAEA8] group-hover:text-white transition-all duration-200">
                    <MapPin size={16} />
                  </span>
                  <span className="text-sm">
                    קריית טבעון, מרכז מסחרי
                    <span className="block text-xs text-gray-500">
                      לחצו לניווט ב-Waze
                    </span>
                  </span>
                </a>

                <div
                  className="flex items-center gap-3 text-gray-400"
                  style={{ fontFamily: 'Heebo' }}
                >
                  <span className="w-9 h-9 flex items-center justify-center rounded-lg bg-[#2DAEA8]/10 text-[#2DAEA8]">
                    <Clock size={16} />
                  </span>
                  <div className="text-sm">
                    <div>א׳,ב׳,ד׳,ה׳: 08:00-19:00</div>
                    <div>ג׳,ו׳: 08:00-14:00</div>
                    <div className="text-xs text-gray-500">שבת: סגור</div>
                  </div>
                </div>
              </div>

              {/* Newsletter mini-form */}
              <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                <p
                  className="text-sm text-gray-300 mb-3 font-medium"
                  style={{ fontFamily: 'Heebo' }}
                >
                  <Mail size={14} className="inline ml-1" />
                  הישארו מעודכנים
                </p>
                <form
                  onSubmit={handleNewsletterSubmit}
                  className="flex gap-2"
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="כתובת אימייל"
                    required
                    dir="ltr"
                    className="flex-1 bg-white/10 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#2DAEA8]/50 focus:border-[#2DAEA8]/50 transition-all"
                    style={{ fontFamily: 'Heebo' }}
                  />
                  <button
                    type="submit"
                    className="px-3 py-2 bg-[#2DAEA8] hover:bg-[#259e98] text-white rounded-lg transition-colors"
                    aria-label="הרשמה לניוזלטר"
                  >
                    <Send size={16} />
                  </button>
                </form>
                {submitted && (
                  <p
                    className="text-xs text-green-400 mt-2"
                    style={{ fontFamily: 'Heebo' }}
                    role="status"
                  >
                    תודה! נרשמת בהצלחה.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* ─── Health Insurance Partners ─── */}
          <div className="mt-14 pt-8 border-t border-white/10">
            <p
              className="text-center text-xs text-gray-500 mb-4 uppercase tracking-wider"
              style={{ fontFamily: 'Heebo' }}
            >
              קופות חולים בשיתוף פעולה
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {insurancePartners.map((partner) => (
                <a
                  key={partner.name}
                  href={partner.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2 rounded-full bg-white/5 border border-white/10 text-gray-400 text-sm font-medium hover:bg-white/10 hover:text-white hover:border-white/20 transition-all duration-200"
                  style={{ fontFamily: 'Heebo' }}
                >
                  {partner.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ─── Bottom Bar ─── */}
        <div className="border-t border-white/10 bg-black/20">
          <div className="container mx-auto px-4 py-5">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-gray-500">
              <p style={{ fontFamily: 'Heebo' }}>
                &copy; {currentYear} בית מרקחת אורנים — כל הזכויות שמורות.
              </p>

              <div
                className="flex items-center gap-4"
                style={{ fontFamily: 'Heebo' }}
              >
                <a
                  href="#accessibility"
                  className="flex items-center gap-1 hover:text-[#2DAEA8] transition-colors"
                >
                  <Shield size={12} />
                  הצהרת נגישות
                </a>
                <span className="text-gray-700">|</span>
                <span>
                  פותח ע״י{' '}
                  <a
                    href="https://sharam.co.il"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#2DAEA8] hover:text-[#5cc9c4] transition-colors font-medium"
                  >
                    שר.מ טכנולוגיות
                  </a>
                </span>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* ─── Back to Top button ─── */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 left-6 z-50 w-12 h-12 rounded-full bg-gradient-to-r from-[#2DAEA8] to-[#1E8EC2] text-white shadow-lg flex items-center justify-center hover:scale-110 transition-all duration-300 ${
          showBackToTop
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
        aria-label="חזרה למעלה"
      >
        <ChevronUp size={22} />
      </button>
    </>
  );
};
