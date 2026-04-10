import { useEffect, useState } from 'react';
import {
  Users,
  Leaf,
  Pill,
  Flower,
  Heart,
  Truck,
  Stethoscope,
  ShieldCheck,
  Sparkles,
  Cannabis,
  ArrowLeft,
  CheckCircle2,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { api } from '../api/client';
import type { Service } from '../types';

const iconMap: Record<string, any> = {
  Users,
  Leaf,
  Pill,
  Flower,
  Heart,
  Truck,
  Stethoscope,
  ShieldCheck,
  Sparkles,
  Cannabis,
};

const fallbackServices: Service[] = [
  {
    id: 'fallback-1',
    titleHe: 'ייעוץ רוקחי מקצועי',
    descriptionHe:
      'ייעוץ אישי ומקצועי על ידי רוקחים מוסמכים בנושאי תרופות, תוספי מזון ואינטראקציות בין תרופות.',
    icon: 'Stethoscope',
    order: 1,
  },
  {
    id: 'fallback-2',
    titleHe: 'קנאביס רפואי',
    descriptionHe:
      'הנפקת מרשמים וייעוץ מקצועי בנושא קנאביס רפואי, כולל ליווי אישי וסיוע בבחירת הזן המתאים.',
    icon: 'Cannabis',
    order: 2,
  },
  {
    id: 'fallback-3',
    titleHe: 'מוצרי טבע והומאופתיה',
    descriptionHe:
      'מגוון רחב של תוספי מזון, ויטמינים, מוצרי טבע והומאופתיה ממותגים מובילים.',
    icon: 'Leaf',
    order: 3,
  },
  {
    id: 'fallback-4',
    titleHe: 'בדיקות בריאות',
    descriptionHe:
      'מדידת לחץ דם, רמת סוכר, ובדיקות מניעתיות נוספות. שירותי בריאות מונעת ללא צורך בתור.',
    icon: 'Heart',
    order: 4,
  },
  {
    id: 'fallback-5',
    titleHe: 'ויטמינים ותוספי מזון',
    descriptionHe:
      'מגוון רחב של ויטמינים, מינרלים ותוספי תזונה מהמותגים המובילים בליווי ייעוץ מקצועי.',
    icon: 'Leaf',
    order: 5,
  },
  {
    id: 'fallback-6',
    titleHe: 'דרמוקוסמטיקה',
    descriptionHe:
      'מוצרי טיפוח רפואיים ודרמוקוסמטיקה מהמותגים המובילים, עם ייעוץ אישי לבחירת המוצר הנכון.',
    icon: 'Sparkles',
    order: 6,
  },
];

const colorPalette = [
  { bg: 'bg-[#2DAEA8]/10', iconBg: 'bg-[#2DAEA8]', hover: 'group-hover:bg-[#2DAEA8]/20' },
  { bg: 'bg-[#1E8EC2]/10', iconBg: 'bg-[#1E8EC2]', hover: 'group-hover:bg-[#1E8EC2]/20' },
  { bg: 'bg-[#118f38]/10', iconBg: 'bg-[#118f38]', hover: 'group-hover:bg-[#118f38]/20' },
  { bg: 'bg-amber-50', iconBg: 'bg-amber-500', hover: 'group-hover:bg-amber-100' },
  { bg: 'bg-purple-50', iconBg: 'bg-purple-500', hover: 'group-hover:bg-purple-100' },
  { bg: 'bg-rose-50', iconBg: 'bg-rose-500', hover: 'group-hover:bg-rose-100' },
];

const SkeletonCard = () => (
  <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 animate-pulse">
    <div className="flex items-start gap-4">
      <div className="w-14 h-14 rounded-2xl bg-gray-200 shrink-0" />
      <div className="flex-1 space-y-3">
        <div className="h-5 bg-gray-200 rounded-lg w-3/4" />
        <div className="h-4 bg-gray-100 rounded-lg w-full" />
        <div className="h-4 bg-gray-100 rounded-lg w-2/3" />
      </div>
    </div>
  </div>
);

export const Services = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const data = await api.services.getAll();
        if (data && data.length > 0) {
          setServices(data);
        } else {
          setServices(fallbackServices);
        }
      } catch (error) {
        console.error('Error fetching services:', error);
        setServices(fallbackServices);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  if (loading) {
    return (
      <section id="services" className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="h-10 bg-gray-200 rounded-xl w-64 mx-auto mb-4 animate-pulse" />
            <div className="h-5 bg-gray-100 rounded-lg w-96 mx-auto animate-pulse" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
            <div className="space-y-4 animate-pulse">
              <div className="h-8 bg-gray-200 rounded-lg w-3/4" />
              <div className="h-4 bg-gray-100 rounded-lg w-full" />
              <div className="h-4 bg-gray-100 rounded-lg w-full" />
              <div className="h-4 bg-gray-100 rounded-lg w-2/3" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[...Array(6)].map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  const displayServices = services.length > 0 ? services : fallbackServices;

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-[#2DAEA8]/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#1E8EC2]/5 rounded-full translate-x-1/3 translate-y-1/3" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span
            className="inline-block text-sm font-bold tracking-wider text-[#2DAEA8] bg-[#2DAEA8]/10 px-4 py-1.5 rounded-full mb-4"
            style={{ fontFamily: 'Heebo' }}
          >
            השירותים שלנו
          </span>
          <h2
            className="text-4xl md:text-5xl font-extrabold mb-4 text-[#272727]"
            style={{ fontFamily: 'Heebo' }}
          >
            הכל במקום אחד
          </h2>
          <p
            className="text-lg text-[#636363] max-w-2xl mx-auto"
            style={{ fontFamily: 'Heebo' }}
          >
            בית מרקחת אורנים מציע מגוון שירותי בריאות ורוקחות מקצועיים לכל המשפחה
          </p>
        </div>

        {/* Two-Column Layout: Description + Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-7xl mx-auto items-start">
          {/* Right side - Pharmacy Description (RTL so this is the "right" visually) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-br from-[#2DAEA8] to-[#1E8EC2] rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-[#2DAEA8]/20">
                <ShieldCheck className="text-white" size={32} />
              </div>
              <h3
                className="text-2xl font-bold text-[#272727] mb-4"
                style={{ fontFamily: 'Heebo' }}
              >
                בית מרקחת אורנים - קריית טבעון
              </h3>
              <p
                className="text-[#636363] leading-relaxed mb-6"
                style={{ fontFamily: 'Heebo' }}
              >
                כבר למעלה מ-20 שנה, בית מרקחת אורנים משרת את תושבי קריית טבעון
                והאזור ברמה המקצועית הגבוהה ביותר. אנו מאמינים בשירות אישי, מקצועי
                וחם, עם דגש על בריאות המטופל.
              </p>

              <div className="space-y-3 mb-8">
                {[
                  'צוות רוקחים מוסמכים ומנוסים',
                  'שירות אישי ומותאם לכל מטופל',
                  'מגוון רחב של תרופות ומוצרי בריאות',
                  'ליווי מקצועי לאורך כל הדרך',
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 size={20} className="text-[#118f38] shrink-0" />
                    <span
                      className="text-[#636363] text-sm"
                      style={{ fontFamily: 'Heebo' }}
                    >
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/972526883667?text=%D7%A9%D7%9C%D7%95%D7%9D%2C%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%A7%D7%91%D7%9C%20%D7%9E%D7%99%D7%93%D7%A2%20%D7%A2%D7%9C%20%D7%94%D7%A9%D7%99%D7%A8%D7%95%D7%AA%D7%99%D7%9D"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full py-3.5 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-xl font-bold transition-all duration-300 hover:shadow-lg hover:shadow-green-200 hover:-translate-y-0.5"
                style={{ fontFamily: 'Heebo' }}
              >
                <FaWhatsapp size={22} />
                <span>שלחו לנו הודעה בוואטסאפ</span>
              </a>
            </div>
          </div>

          {/* Left side - Service Cards Grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {displayServices
                .sort((a, b) => a.order - b.order)
                .map((service, index) => {
                  const Icon = iconMap[service.icon] || Users;
                  const palette = colorPalette[index % colorPalette.length];
                  return (
                    <div
                      key={service.id}
                      className={`
                        group relative p-6 rounded-2xl border border-gray-100
                        bg-white hover:bg-gray-50/50
                        shadow-sm hover:shadow-xl
                        transition-all duration-500 ease-out
                        hover:-translate-y-1
                        cursor-default
                      `}
                      style={{
                        animationDelay: `${index * 80}ms`,
                        animation: 'fadeInUp 0.5s ease-out forwards',
                        opacity: 0,
                      }}
                    >
                      {/* Top colored accent bar */}
                      <div
                        className={`absolute top-0 right-6 left-6 h-1 rounded-b-full ${palette.iconBg} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                      />

                      {/* Icon */}
                      <div
                        className={`
                          w-14 h-14 ${palette.iconBg} rounded-2xl
                          flex items-center justify-center mb-5
                          shadow-md group-hover:scale-110 group-hover:rotate-3
                          transition-all duration-300
                        `}
                      >
                        <Icon className="text-white" size={26} strokeWidth={2} />
                      </div>

                      {/* Content */}
                      <h3
                        className="text-lg font-bold mb-2 text-[#272727] group-hover:text-[#2DAEA8] transition-colors duration-300"
                        style={{ fontFamily: 'Heebo' }}
                      >
                        {service.titleHe}
                      </h3>
                      <p
                        className="text-sm text-[#636363] leading-relaxed mb-4"
                        style={{ fontFamily: 'Heebo' }}
                      >
                        {service.descriptionHe}
                      </p>

                      {/* Subtle CTA */}
                      <a
                        href="https://wa.me/972526883667"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium text-[#2DAEA8] opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300"
                        style={{ fontFamily: 'Heebo' }}
                      >
                        <span>לפרטים נוספים</span>
                        <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
                      </a>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      </div>

      {/* Inline keyframes */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
};
