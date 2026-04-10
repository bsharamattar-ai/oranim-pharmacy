import { useEffect, useState, useMemo } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Navigation,
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
} from 'lucide-react';
import { FaWhatsapp, FaWaze } from 'react-icons/fa';
import { api } from '../api/client';
import type { ContactInfo } from '../types';

const iconMap: Record<string, any> = {
  Phone,
  Mail,
  MapPin,
  Clock,
};

// Opening hours: [open, close] in 24h format, null = closed
const openingHours: { day: string; hours: [number, number] | null }[] = [
  { day: 'ראשון', hours: [8, 19] },
  { day: 'שני', hours: [8, 19] },
  { day: 'שלישי', hours: [8, 14] },
  { day: 'רביעי', hours: [8, 19] },
  { day: 'חמישי', hours: [8, 19] },
  { day: 'שישי', hours: [8, 14] },
  { day: 'שבת', hours: null },
];

const healthInsuranceLogos = [
  { name: 'כללית', color: '#00A651' },
  { name: 'מכבי', color: '#0072BC' },
  { name: 'מאוחדת', color: '#E31E24' },
  { name: 'לאומית', color: '#F7941D' },
];

function getIsOpenNow(): { isOpen: boolean; message: string } {
  const now = new Date();
  // Israel is UTC+2 / UTC+3 (daylight saving)
  const israelTime = new Date(
    now.toLocaleString('en-US', { timeZone: 'Asia/Jerusalem' })
  );
  const dayOfWeek = israelTime.getDay(); // 0 = Sunday
  const currentHour = israelTime.getHours();
  const currentMinutes = israelTime.getMinutes();
  const currentTime = currentHour + currentMinutes / 60;

  const todayHours = openingHours[dayOfWeek];
  if (!todayHours || !todayHours.hours) {
    return { isOpen: false, message: 'סגור היום' };
  }

  const [open, close] = todayHours.hours;
  if (currentTime >= open && currentTime < close) {
    const closeHour = Math.floor(close);
    const closeMin = (close % 1) * 60;
    return {
      isOpen: true,
      message: `פתוח עכשיו - נסגר ב-${String(closeHour).padStart(2, '0')}:${String(closeMin).padStart(2, '0')}`,
    };
  }

  if (currentTime < open) {
    const openHour = Math.floor(open);
    return {
      isOpen: false,
      message: `סגור - נפתח היום ב-${String(openHour).padStart(2, '0')}:00`,
    };
  }

  // After closing today, find next open day
  for (let i = 1; i <= 7; i++) {
    const nextDay = (dayOfWeek + i) % 7;
    const nextHours = openingHours[nextDay];
    if (nextHours && nextHours.hours) {
      return {
        isOpen: false,
        message: `סגור - נפתח ביום ${nextHours.day} ב-${String(nextHours.hours[0]).padStart(2, '0')}:00`,
      };
    }
  }

  return { isOpen: false, message: 'סגור' };
}

export const Contact = () => {
  const [contactInfo, setContactInfo] = useState<ContactInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: '',
  });
  const [formSent, setFormSent] = useState(false);
  const [showHours, setShowHours] = useState(false);

  const openStatus = useMemo(() => getIsOpenNow(), []);

  useEffect(() => {
    const fetchContact = async () => {
      try {
        const data = await api.contact.getAll();
        setContactInfo(data);
      } catch (error) {
        console.error('Error fetching contact info:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchContact();
  }, []);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Send via WhatsApp
    const whatsappMessage = encodeURIComponent(
      `שלום, שמי ${formData.name}.\nטלפון: ${formData.phone}\n\n${formData.message}`
    );
    window.open(`https://wa.me/972526883667?text=${whatsappMessage}`, '_blank');
    setFormSent(true);
    setTimeout(() => {
      setFormSent(false);
      setFormData({ name: '', phone: '', message: '' });
    }, 3000);
  };

  if (loading) {
    return (
      <section id="contact" className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="h-10 bg-gray-200 rounded-xl w-48 mx-auto mb-4 animate-pulse" />
            <div className="h-5 bg-gray-100 rounded-lg w-72 mx-auto animate-pulse" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
            <div className="space-y-6">
              <div className="h-64 bg-gray-100 rounded-2xl animate-pulse" />
              <div className="h-48 bg-gray-100 rounded-2xl animate-pulse" />
            </div>
            <div className="h-96 bg-gray-100 rounded-2xl animate-pulse" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="contact"
      className="py-20 bg-gradient-to-b from-white via-gray-50/50 to-white relative overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute top-20 left-0 w-64 h-64 bg-[#2DAEA8]/5 rounded-full -translate-x-1/2" />
      <div className="absolute bottom-20 right-0 w-80 h-80 bg-[#1E8EC2]/5 rounded-full translate-x-1/3" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span
            className="inline-block text-sm font-bold tracking-wider text-[#2DAEA8] bg-[#2DAEA8]/10 px-4 py-1.5 rounded-full mb-4"
            style={{ fontFamily: 'Heebo' }}
          >
            צור קשר
          </span>
          <h2
            className="text-4xl md:text-5xl font-extrabold mb-4 text-[#272727]"
            style={{ fontFamily: 'Heebo' }}
          >
            אנחנו כאן בשבילכם
          </h2>
          <p
            className="text-lg text-[#636363] max-w-2xl mx-auto"
            style={{ fontFamily: 'Heebo' }}
          >
            צרו איתנו קשר בכל דרך שנוחה לכם - טלפון, וואטסאפ או בואו לבקר אותנו
          </p>
        </div>

        {/* Emergency Notice */}
        <div className="max-w-7xl mx-auto mb-10">
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex items-start gap-4">
            <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center shrink-0 mt-0.5">
              <AlertTriangle size={22} className="text-amber-600" />
            </div>
            <div>
              <h4
                className="font-bold text-amber-800 text-lg mb-1"
                style={{ fontFamily: 'Heebo' }}
              >
                בית מרקחת תורן
              </h4>
              <p className="text-amber-700 text-sm" style={{ fontFamily: 'Heebo' }}>
                לבירור בית מרקחת תורן בשבתות וחגים, ניתן להתקשר למוקד 101 של מד"א
                או לחייג *2700. במקרה חירום רפואי - חייגו 101.
              </p>
            </div>
          </div>
        </div>

        {/* Main Content: Two Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 max-w-7xl mx-auto">
          {/* Right Column: Contact Form + Info (RTL) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Contact Form */}
            <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
              <h3
                className="text-xl font-bold text-[#272727] mb-2"
                style={{ fontFamily: 'Heebo' }}
              >
                שלחו לנו הודעה
              </h3>
              <p
                className="text-sm text-[#636363] mb-6"
                style={{ fontFamily: 'Heebo' }}
              >
                מלאו את הטופס ונחזור אליכם בהקדם דרך וואטסאפ
              </p>

              {formSent ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 bg-[#118f38]/10 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle2 size={36} className="text-[#118f38]" />
                  </div>
                  <p
                    className="text-lg font-bold text-[#272727] mb-1"
                    style={{ fontFamily: 'Heebo' }}
                  >
                    ההודעה נשלחה בהצלחה!
                  </p>
                  <p
                    className="text-sm text-[#636363]"
                    style={{ fontFamily: 'Heebo' }}
                  >
                    נחזור אליכם בהקדם
                  </p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div>
                    <label
                      className="block text-sm font-medium text-[#636363] mb-1.5"
                      style={{ fontFamily: 'Heebo' }}
                    >
                      שם מלא
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-[#2DAEA8] focus:ring-2 focus:ring-[#2DAEA8]/20 outline-none transition-all duration-200"
                      style={{ fontFamily: 'Heebo' }}
                      placeholder="הזינו את שמכם"
                    />
                  </div>
                  <div>
                    <label
                      className="block text-sm font-medium text-[#636363] mb-1.5"
                      style={{ fontFamily: 'Heebo' }}
                    >
                      טלפון
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-[#2DAEA8] focus:ring-2 focus:ring-[#2DAEA8]/20 outline-none transition-all duration-200"
                      style={{ fontFamily: 'Heebo' }}
                      placeholder="050-0000000"
                      dir="ltr"
                    />
                  </div>
                  <div>
                    <label
                      className="block text-sm font-medium text-[#636363] mb-1.5"
                      style={{ fontFamily: 'Heebo' }}
                    >
                      הודעה
                    </label>
                    <textarea
                      required
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-[#2DAEA8] focus:ring-2 focus:ring-[#2DAEA8]/20 outline-none transition-all duration-200 resize-none"
                      style={{ fontFamily: 'Heebo' }}
                      placeholder="איך נוכל לעזור?"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-3 py-3.5 bg-gradient-to-l from-[#2DAEA8] to-[#1E8EC2] text-white rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-[#2DAEA8]/20 hover:-translate-y-0.5 transition-all duration-300"
                    style={{ fontFamily: 'Heebo' }}
                  >
                    <FaWhatsapp size={22} />
                    <span>שלח בוואטסאפ</span>
                  </button>
                </form>
              )}
            </div>

            {/* Quick Contact Cards */}
            <div className="grid grid-cols-2 gap-4">
              <a
                href="tel:04-9832366"
                className="group bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md hover:border-[#2DAEA8]/30 transition-all duration-300 hover:-translate-y-0.5"
              >
                <div className="w-11 h-11 bg-[#2DAEA8]/10 rounded-xl flex items-center justify-center mb-3 group-hover:bg-[#2DAEA8] transition-colors duration-300">
                  <Phone
                    size={20}
                    className="text-[#2DAEA8] group-hover:text-white transition-colors duration-300"
                  />
                </div>
                <p
                  className="text-xs text-[#636363] mb-1"
                  style={{ fontFamily: 'Heebo' }}
                >
                  טלפון
                </p>
                <p
                  className="font-bold text-[#272727] text-sm"
                  style={{ fontFamily: 'Heebo' }}
                  dir="ltr"
                >
                  04-9832366
                </p>
              </a>

              <a
                href="https://wa.me/972526883667"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md hover:border-green-300 transition-all duration-300 hover:-translate-y-0.5"
              >
                <div className="w-11 h-11 bg-green-50 rounded-xl flex items-center justify-center mb-3 group-hover:bg-[#25D366] transition-colors duration-300">
                  <FaWhatsapp
                    size={20}
                    className="text-[#25D366] group-hover:text-white transition-colors duration-300"
                  />
                </div>
                <p
                  className="text-xs text-[#636363] mb-1"
                  style={{ fontFamily: 'Heebo' }}
                >
                  וואטסאפ
                </p>
                <p
                  className="font-bold text-[#272727] text-sm"
                  style={{ fontFamily: 'Heebo' }}
                >
                  שלחו הודעה
                </p>
              </a>
            </div>

            {/* Dynamic API contact info (if any extra) */}
            {contactInfo.length > 0 && (
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                {contactInfo
                  .filter(
                    (info) =>
                      info.type !== 'phone' && info.type !== 'whatsapp'
                  )
                  .map((info) => {
                    const Icon = info.icon ? iconMap[info.icon] : Mail;
                    return (
                      <div
                        key={info.id}
                        className="flex items-center gap-3 py-3 border-b border-gray-50 last:border-0"
                      >
                        <div className="w-9 h-9 bg-[#1E8EC2]/10 rounded-lg flex items-center justify-center shrink-0">
                          <Icon size={18} className="text-[#1E8EC2]" />
                        </div>
                        <div>
                          <p
                            className="text-xs text-[#636363]"
                            style={{ fontFamily: 'Heebo' }}
                          >
                            {info.labelHe}
                          </p>
                          <p
                            className="font-medium text-[#272727] text-sm"
                            style={{ fontFamily: 'Heebo' }}
                          >
                            {info.value}
                          </p>
                        </div>
                      </div>
                    );
                  })}
              </div>
            )}

            {/* Health Insurance Logos */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <p
                className="text-sm font-medium text-[#636363] mb-4"
                style={{ fontFamily: 'Heebo' }}
              >
                עובדים עם כל קופות החולים
              </p>
              <div className="flex items-center justify-between gap-3">
                {healthInsuranceLogos.map((ins) => (
                  <div
                    key={ins.name}
                    className="flex-1 text-center py-2.5 px-2 rounded-xl border border-gray-100 bg-gray-50"
                  >
                    <span
                      className="text-sm font-bold"
                      style={{ fontFamily: 'Heebo', color: ins.color }}
                    >
                      {ins.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Left Column: Map + Hours */}
          <div className="lg:col-span-7 space-y-6">
            {/* Map */}
            <div className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden">
              <div className="relative" style={{ height: '380px' }}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3357.25!2d35.1185!3d32.7230!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151db0b00e02a5e7%3A0x4e95a4c9e88f0f33!2z15HXmdeqINee16jXp9eX16og15DXldeo16DXmdedIC0g16fXqNeZ16rXmCDXmNeR16LXldefIA!5e0!3m2!1siw!2sil!4v1710000000000!5m2!1siw!2sil"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="מיקום בית מרקחת אורנים - קריית טבעון"
                />
                {/* Map overlay with address */}
                <div className="absolute bottom-4 right-4 left-4 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                  <div className="flex items-center justify-between flex-wrap gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#2DAEA8] rounded-xl flex items-center justify-center shrink-0">
                        <MapPin size={20} className="text-white" />
                      </div>
                      <div>
                        <p
                          className="font-bold text-[#272727] text-sm"
                          style={{ fontFamily: 'Heebo' }}
                        >
                          בית מרקחת אורנים
                        </p>
                        <p
                          className="text-xs text-[#636363]"
                          style={{ fontFamily: 'Heebo' }}
                        >
                          מרכז מסחרי, קריית טבעון
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <a
                        href="https://waze.com/ul?ll=32.7230,35.1185&navigate=yes"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2.5 bg-[#33ccff]/10 text-[#05b5e6] rounded-xl text-sm font-bold hover:bg-[#33ccff]/20 transition-colors duration-200"
                        style={{ fontFamily: 'Heebo' }}
                      >
                        <FaWaze size={18} />
                        <span>Waze</span>
                      </a>
                      <a
                        href="https://www.google.com/maps/dir/?api=1&destination=32.7230,35.1185"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2.5 bg-blue-50 text-blue-600 rounded-xl text-sm font-bold hover:bg-blue-100 transition-colors duration-200"
                        style={{ fontFamily: 'Heebo' }}
                      >
                        <Navigation size={16} />
                        <span>Google Maps</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#2DAEA8] to-[#1E8EC2] rounded-2xl flex items-center justify-center shadow-md">
                    <Clock size={24} className="text-white" />
                  </div>
                  <div>
                    <h3
                      className="text-xl font-bold text-[#272727]"
                      style={{ fontFamily: 'Heebo' }}
                    >
                      שעות פתיחה
                    </h3>
                    {/* Open Now indicator */}
                    <div className="flex items-center gap-2 mt-1">
                      <span
                        className={`w-2.5 h-2.5 rounded-full ${openStatus.isOpen ? 'bg-[#118f38] animate-pulse' : 'bg-red-500'}`}
                      />
                      <span
                        className={`text-sm font-medium ${openStatus.isOpen ? 'text-[#118f38]' : 'text-red-500'}`}
                        style={{ fontFamily: 'Heebo' }}
                      >
                        {openStatus.message}
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setShowHours(!showHours)}
                  className="lg:hidden w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center"
                >
                  <ChevronDown
                    size={20}
                    className={`text-[#636363] transition-transform duration-300 ${showHours ? 'rotate-180' : ''}`}
                  />
                </button>
              </div>

              <div className={`space-y-2 ${showHours ? 'block' : 'hidden lg:block'}`}>
                {openingHours.map((item, index) => {
                  const now = new Date();
                  const israelTime = new Date(
                    now.toLocaleString('en-US', { timeZone: 'Asia/Jerusalem' })
                  );
                  const isToday = israelTime.getDay() === index;
                  const isClosed = item.hours === null;

                  return (
                    <div
                      key={item.day}
                      className={`flex justify-between items-center p-3.5 rounded-xl transition-colors duration-200 ${
                        isToday
                          ? 'bg-[#2DAEA8]/10 border border-[#2DAEA8]/20'
                          : isClosed
                            ? 'bg-red-50/50'
                            : 'bg-gray-50 hover:bg-gray-100'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {isToday && (
                          <span
                            className="text-[10px] font-bold text-[#2DAEA8] bg-[#2DAEA8]/20 px-2 py-0.5 rounded-full"
                            style={{ fontFamily: 'Heebo' }}
                          >
                            היום
                          </span>
                        )}
                        <span
                          className={`font-medium text-sm ${isToday ? 'text-[#2DAEA8] font-bold' : 'text-[#636363]'}`}
                          style={{ fontFamily: 'Heebo' }}
                        >
                          יום {item.day}
                        </span>
                      </div>
                      <span
                        className={`font-bold text-sm ${isClosed ? 'text-red-500' : isToday ? 'text-[#272727]' : 'text-[#272727]'}`}
                        style={{ fontFamily: 'Heebo' }}
                        dir="ltr"
                      >
                        {isClosed
                          ? 'סגור'
                          : `${String(item.hours![0]).padStart(2, '0')}:00 - ${String(item.hours![1]).padStart(2, '0')}:00`}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
