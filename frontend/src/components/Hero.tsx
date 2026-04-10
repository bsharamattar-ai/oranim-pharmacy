import { useState, useEffect, useRef } from 'react';
import { Phone, Shield, Heart, Pill, Star, Stethoscope, Activity } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';

/** Returns true if the pharmacy is currently open (Israel time) */
const isPharmacyOpen = (): boolean => {
  const now = new Date(
    new Date().toLocaleString('en-US', { timeZone: 'Asia/Jerusalem' })
  );
  const day = now.getDay();
  const time = now.getHours() * 60 + now.getMinutes();

  if (day === 6) return false;
  if ([0, 1, 3, 4].includes(day)) return time >= 480 && time < 1140;
  if ([2, 5].includes(day)) return time >= 480 && time < 840;
  return false;
};

/** Animated counter hook */
const useCounter = (end: number, duration = 2000, startOnView = true) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasRun = useRef(false);

  useEffect(() => {
    if (!startOnView) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasRun.current) {
          hasRun.current = true;
          const startTime = performance.now();
          const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // ease-out quad
            const eased = 1 - (1 - progress) * (1 - progress);
            setCount(Math.floor(eased * end));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );

    const el = ref.current;
    if (el) observer.observe(el);
    return () => {
      if (el) observer.unobserve(el);
    };
  }, [end, duration, startOnView]);

  return { count, ref };
};

export const Hero = () => {
  const [open, setOpen] = useState(isPharmacyOpen);

  useEffect(() => {
    const id = setInterval(() => setOpen(isPharmacyOpen()), 60_000);
    return () => clearInterval(id);
  }, []);

  const counter1 = useCounter(50, 2000);
  const counter2 = useCounter(10000, 2500);
  const counter3 = useCounter(50, 1800); // displayed as 5.0

  return (
    <section
      id="home"
      className="relative min-h-[85vh] flex items-center overflow-hidden"
    >
      {/* ─── Professional pharmacy gradient background ─── */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0d3d4d] via-[#145a5a] to-[#1a6e5c]" />

      {/* Subtle pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Decorative gradient blobs */}
      <div className="absolute top-10 right-[10%] w-80 h-80 bg-[#2DAEA8]/20 rounded-full blur-[100px]" />
      <div className="absolute bottom-10 left-[10%] w-96 h-96 bg-[#1E8EC2]/15 rounded-full blur-[120px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#118f38]/10 rounded-full blur-[150px]" />

      {/* ─── Floating medical icons decoration ─── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-[15%] right-[8%] text-white/[0.07] animate-float" style={{ animationDelay: '0s' }}>
          <Pill size={48} />
        </div>
        <div className="absolute top-[25%] left-[12%] text-white/[0.06] animate-float" style={{ animationDelay: '1s' }}>
          <Heart size={40} />
        </div>
        <div className="absolute bottom-[20%] right-[15%] text-white/[0.05] animate-float" style={{ animationDelay: '2s' }}>
          <Shield size={44} />
        </div>
        <div className="absolute top-[60%] left-[6%] text-white/[0.06] animate-float" style={{ animationDelay: '0.5s' }}>
          <Stethoscope size={36} />
        </div>
        <div className="absolute top-[10%] left-[40%] text-white/[0.04] animate-float" style={{ animationDelay: '1.5s' }}>
          <Activity size={52} />
        </div>
        {/* Cross icon (pharmacy) */}
        <div className="absolute bottom-[30%] left-[25%] text-white/[0.05] animate-bounce-subtle" style={{ animationDelay: '0.8s' }}>
          <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
            <path d="M9 2h6v7h7v6h-7v7H9v-7H2V9h7z" />
          </svg>
        </div>
      </div>

      {/* ─── Content ─── */}
      <div className="container mx-auto px-4 relative z-10 py-20 md:py-28">
        <div className="max-w-5xl mx-auto text-center">
          {/* Open Now badge */}
          <div className="inline-flex items-center gap-2 mb-8">
            <span
              className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-bold shadow-lg backdrop-blur-sm ${
                open
                  ? 'bg-green-500/20 text-green-200 border border-green-400/30'
                  : 'bg-red-500/20 text-red-200 border border-red-400/30'
              }`}
              style={{ fontFamily: 'Heebo' }}
              aria-live="polite"
            >
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  open ? 'bg-green-400 animate-pulse' : 'bg-red-400'
                }`}
              />
              {open ? 'פתוח עכשיו' : 'סגור כרגע'}
              <span className="text-xs opacity-70 mr-1">
                {open ? '| בואו לבקר' : '| א׳-ה׳ 08:00'}
              </span>
            </span>
          </div>

          {/* Main heading */}
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6 text-white animate-fade-in"
            style={{ fontFamily: 'Heebo' }}
          >
            בית מרקחת{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-l from-[#2DAEA8] to-[#5cc9c4]">
              אורנים
            </span>
          </h1>

          <p
            className="text-lg sm:text-xl md:text-2xl text-white/80 mb-4 max-w-3xl mx-auto leading-relaxed"
            style={{ fontFamily: 'Heebo' }}
          >
            קריית טבעון — חלק ממשפחת ש.ר.מ פארם
          </p>

          <p
            className="text-base md:text-lg text-white/60 mb-12 max-w-2xl mx-auto leading-relaxed"
            style={{ fontFamily: 'Heebo' }}
          >
            שירות רוקחים מקצועי, קנאביס רפואי, מוצרי בריאות ויופי —
            הכל במקום אחד, כבר למעלה מ-50 שנה.
          </p>

          {/* ─── CTA Buttons ─── */}
          <div className="flex gap-4 justify-center flex-wrap mb-16">
            {/* Primary: Call */}
            <a
              href="tel:04-9832366"
              className="group px-8 sm:px-10 py-4 bg-gradient-to-r from-[#2DAEA8] to-[#1E8EC2] text-white text-lg font-bold rounded-full transition-all duration-300 hover:shadow-[0_8px_30px_rgba(45,174,168,0.4)] hover:scale-105 shadow-lg"
              style={{ fontFamily: 'Heebo' }}
            >
              <span className="flex items-center gap-2">
                <Phone size={22} className="group-hover:animate-bounce-subtle" />
                התקשרו עכשיו
              </span>
            </a>

            {/* Secondary: WhatsApp */}
            <a
              href="https://wa.me/972526883667"
              target="_blank"
              rel="noopener noreferrer"
              className="group px-8 sm:px-10 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white text-lg font-bold rounded-full transition-all duration-300 hover:bg-green-500 hover:border-green-500 hover:shadow-[0_8px_30px_rgba(34,197,94,0.3)] hover:scale-105"
              style={{ fontFamily: 'Heebo' }}
            >
              <span className="flex items-center gap-2">
                <FaWhatsapp size={22} />
                שלחו הודעה
              </span>
            </a>

            {/* Cannabis */}
            <a
              href="https://easycannabis.co.il/pharms/oranim-kiryat-tivon"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 sm:px-10 py-4 bg-gradient-to-r from-[#118f38] to-[#0d7a2e] text-white text-lg font-bold rounded-full transition-all duration-300 hover:shadow-[0_8px_30px_rgba(17,143,56,0.4)] hover:scale-105 shadow-lg"
              style={{ fontFamily: 'Heebo' }}
            >
              <span className="flex items-center gap-2">
                🌿 מלאי קנאביס
              </span>
            </a>
          </div>

          {/* ─── Animated Counter Stats ─── */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto mb-14">
            <div
              ref={counter1.ref}
              className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/15 transition-all duration-300 hover:scale-105"
            >
              <div
                className="text-4xl md:text-5xl font-extrabold text-[#2DAEA8] mb-2"
                style={{ fontFamily: 'Heebo' }}
              >
                {counter1.count}+
              </div>
              <div
                className="text-white/70 text-sm font-medium"
                style={{ fontFamily: 'Heebo' }}
              >
                שנות ניסיון
              </div>
            </div>

            <div
              ref={counter2.ref}
              className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/15 transition-all duration-300 hover:scale-105"
            >
              <div
                className="text-4xl md:text-5xl font-extrabold text-[#2DAEA8] mb-2"
                style={{ fontFamily: 'Heebo' }}
              >
                {counter2.count.toLocaleString()}+
              </div>
              <div
                className="text-white/70 text-sm font-medium"
                style={{ fontFamily: 'Heebo' }}
              >
                לקוחות מרוצים
              </div>
            </div>

            <div
              ref={counter3.ref}
              className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/15 transition-all duration-300 hover:scale-105"
            >
              <div className="flex items-center justify-center gap-1 mb-2">
                <span
                  className="text-4xl md:text-5xl font-extrabold text-[#2DAEA8]"
                  style={{ fontFamily: 'Heebo' }}
                >
                  {(counter3.count / 10).toFixed(1)}
                </span>
                <Star size={28} className="text-yellow-400 fill-yellow-400" />
              </div>
              <div
                className="text-white/70 text-sm font-medium"
                style={{ fontFamily: 'Heebo' }}
              >
                דירוג Google
              </div>
            </div>
          </div>

          {/* ─── Trust badges: Health insurance partners ─── */}
          <div className="max-w-2xl mx-auto">
            <p
              className="text-white/40 text-xs mb-4 uppercase tracking-wider"
              style={{ fontFamily: 'Heebo' }}
            >
              עובדים עם כל קופות החולים
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                { name: 'מכבי', color: 'from-blue-500/20 to-blue-600/20 border-blue-400/20' },
                { name: 'מאוחדת', color: 'from-orange-500/20 to-orange-600/20 border-orange-400/20' },
                { name: 'כללית', color: 'from-green-500/20 to-green-600/20 border-green-400/20' },
                { name: 'לאומית', color: 'from-purple-500/20 to-purple-600/20 border-purple-400/20' },
              ].map((kupah) => (
                <span
                  key={kupah.name}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium text-white/80 bg-gradient-to-r ${kupah.color} border backdrop-blur-sm`}
                  style={{ fontFamily: 'Heebo' }}
                >
                  {kupah.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ─── Bottom wave/divider ─── */}
      <div className="absolute bottom-0 left-0 right-0" aria-hidden="true">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
          preserveAspectRatio="none"
        >
          <path
            d="M0 40C240 70 480 80 720 60C960 40 1200 10 1440 30V80H0V40Z"
            fill="#f6f6f6"
          />
        </svg>
      </div>
    </section>
  );
};
