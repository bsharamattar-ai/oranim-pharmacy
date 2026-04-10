import { ShieldCheck, Award } from 'lucide-react';

export const Partners = () => {
  const partners = [
    { name: 'טבע', nameEn: 'Teva', logo: '/images/TEVA.png' },
    { name: 'וישי', nameEn: 'Vichy', logo: '/images/vichy.png' },
    { name: 'אלטמן', nameEn: 'Altman', logo: '/images/ALTMAN.png' },
    { name: 'רקיט בנקיזר', nameEn: 'Reckitt Benckiser', logo: '/images/רקיט בנקיזר.png' },
    { name: 'תרו', nameEn: 'Taro', logo: '/images/Taro_Logo.jpg' },
    { name: 'כמיפל', nameEn: 'Chemipal', logo: '/images/chemipal_logo.jpeg' },
    { name: 'דין דיאגנוסטיקה', nameEn: 'Din Diagnostics', logo: '/images/dyn_diagnostics_ltd_logo.jpeg' },
    { name: 'לפידות', nameEn: 'Lapidot', logo: '/images/lapidot_group_logo.jpeg' },
    { name: 'GSK', nameEn: 'GSK', logo: '/images/logo_new_en_0.jpg' },
    { name: 'נווה פארמה', nameEn: 'Naveh Pharma', logo: '/images/naveh_pharma_ltd__logo.jpeg' },
    { name: 'ניאופרם', nameEn: 'Neopharm', logo: '/images/neopharm_medical_logo.jpeg' },
    { name: 'פרומדיקו', nameEn: 'Promedico', logo: '/images/promedico1-275x145_e32ae631-670b-44a2-baed-615d9deaf703_275x145.avif' },
    { name: 'תרימה', nameEn: 'Trima', logo: '/images/trima_pharmaceutical_products_logo.jpeg' },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50/80 via-white to-gray-50/50 relative overflow-hidden">
      {/* Subtle gradient background accents */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#2DAEA8]/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#2DAEA8]/20 to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-10 animate-fade-in">
          <div className="inline-flex items-center gap-2 mb-3 px-4 py-1.5 bg-[#2DAEA8]/10 rounded-full">
            <Award size={16} className="text-[#2DAEA8]" />
            <span className="text-sm font-semibold text-[#2DAEA8]" style={{ fontFamily: 'Heebo' }}>משווק מורשה</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-3 text-[#272727]" style={{ fontFamily: 'Heebo' }}>
            השותפים שלנו
          </h2>
          <p className="text-base text-[#636363] max-w-xl mx-auto" style={{ fontFamily: 'Heebo' }}>
            אנו גאים לשתף פעולה עם מובילות התעשייה הפרמצבטית והקוסמטית
          </p>
        </div>

        {/* Infinite Scroll Carousel */}
        <div className="relative mb-12 group/carousel">
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-gray-50/80 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-gray-50/80 to-transparent z-10 pointer-events-none" />

          <div className="overflow-hidden">
            <div className="flex animate-scroll-infinite group-hover/carousel:[animation-play-state:paused]">
              {/* First set of logos */}
              {partners.map((partner) => (
                <div
                  key={`${partner.nameEn}-1`}
                  className="group/card relative flex-shrink-0 mx-3 w-44 h-28 bg-white rounded-2xl shadow-sm flex items-center justify-center p-5 border border-gray-100 hover:border-[#2DAEA8]/40 hover:shadow-md transition-all duration-300 cursor-default"
                >
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="max-w-full max-h-full object-contain transition-all duration-500 hover:scale-110"
                  />
                  {/* Tooltip on hover */}
                  <div className="absolute -bottom-9 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-[#272727] text-white text-xs font-medium rounded-lg opacity-0 group-hover/card:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none z-20" style={{ fontFamily: 'Heebo' }}>
                    {partner.name}
                    <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#272727] rotate-45" />
                  </div>
                </div>
              ))}
              {/* Duplicate set for seamless infinite scroll */}
              {partners.map((partner) => (
                <div
                  key={`${partner.nameEn}-2`}
                  className="group/card relative flex-shrink-0 mx-3 w-44 h-28 bg-white rounded-2xl shadow-sm flex items-center justify-center p-5 border border-gray-100 hover:border-[#2DAEA8]/40 hover:shadow-md transition-all duration-300 cursor-default"
                >
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="max-w-full max-h-full object-contain transition-all duration-500 hover:scale-110"
                  />
                  {/* Tooltip on hover */}
                  <div className="absolute -bottom-9 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-[#272727] text-white text-xs font-medium rounded-lg opacity-0 group-hover/card:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none z-20" style={{ fontFamily: 'Heebo' }}>
                    {partner.name}
                    <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#272727] rotate-45" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Trust Badge Section */}
        <div className="max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <div className="bg-gradient-to-r from-[#2DAEA8]/5 via-white to-[#1E8EC2]/5 rounded-2xl border border-[#2DAEA8]/15 p-6 text-center">
            <div className="flex items-center justify-center gap-3 mb-3">
              <ShieldCheck size={22} className="text-[#2DAEA8]" />
              <p className="text-base font-bold text-[#2DAEA8]" style={{ fontFamily: 'Heebo' }}>
                שותפויות מוסמכות
              </p>
              <ShieldCheck size={22} className="text-[#2DAEA8]" />
            </div>
            <p className="text-sm text-[#636363] leading-relaxed max-w-lg mx-auto" style={{ fontFamily: 'Heebo' }}>
              עובדים עם המותגים המובילים בתעשייה כדי להבטיח לכם את האיכות הטובה ביותר.
              בית מרקחת אורנים הוא משווק מורשה של כל השותפים המוצגים.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
