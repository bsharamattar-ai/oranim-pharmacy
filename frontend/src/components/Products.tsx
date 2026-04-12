import { useState } from 'react';
import { ExternalLink, Sparkles, Gift, Heart, Leaf, Smile, Pipette, ShoppingBag, BadgePercent } from 'lucide-react';
import { FaCapsules } from 'react-icons/fa';

type CategoryFilter = 'all' | 'pharmacy' | 'supplements' | 'oral' | 'derma' | 'skincare';

const categories: { key: CategoryFilter; label: string; icon: React.ReactNode; color: string; description: string }[] = [
  { key: 'pharmacy', label: 'מוצרי בית מרקחת', icon: <FaCapsules size={20} />, color: 'text-[#2DAEA8]', description: 'מגוון רחב של מוצרי טיפוח ובריאות במחירים מיוחדים' },
  { key: 'supplements', label: 'תוספי תזונה וטבע', icon: <Leaf size={20} />, color: 'text-[#118f38]', description: 'מוצרי Altman ומותגים מובילים נוספים' },
  { key: 'oral', label: 'בריאות הפה', icon: <Smile size={20} />, color: 'text-[#1E8EC2]', description: 'מוצרי טיפוח לשיניים וחלל הפה' },
  { key: 'derma', label: 'דרמוקוסמטיקה', icon: <Pipette size={20} />, color: 'text-purple-600', description: 'מוצרי Avene, Doctor Skin, Lavido ועוד' },
  { key: 'skincare', label: 'טיפוח העור', icon: <Heart size={20} />, color: 'text-pink-500', description: 'שמני טיפול Amoil וקווי טיפוח Saboqlem' },
];

export const Products = () => {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');

  return (
    <section id="products" className="py-20 bg-gradient-to-b from-blue-50/30 to-white relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-10 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 text-[#272727]" style={{ fontFamily: 'Heebo' }}>
            המותג שלנו
          </h2>
          <p className="text-base text-[#636363] max-w-2xl mx-auto" style={{ fontFamily: 'Heebo' }}>
            בית מרקחת אורנים <span className="font-bold text-[#2DAEA8]">חלק ממשפחת ש.ר.מ פארם</span>
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Main Sharam Card */}
          <div className="bg-white shadow-md rounded-2xl overflow-hidden animate-fade-in mb-8" style={{ animationDelay: '0.1s' }}>
            {/* Header with Sharam branding */}
            <div className="relative bg-gradient-to-l from-[#2DAEA8]/5 to-[#1E8EC2]/5 border-b border-gray-100 px-8 py-10 text-center">
              <div className="relative z-10">
                <div className="inline-block mb-4 px-5 py-1.5 bg-[#2DAEA8]/10 rounded-full">
                  <p className="text-sm text-[#2DAEA8] font-semibold" style={{ fontFamily: 'Heebo' }}>חלק ממשפחת</p>
                </div>

                {/* Sharam Logo */}
                <div className="mb-4 flex justify-center">
                  <h3 className="text-4xl md:text-5xl font-bold text-[#272727]" style={{ fontFamily: 'Heebo', letterSpacing: '0.02em' }}>ש.ר.מ פארם</h3>
                </div>

                <p className="text-sm text-[#636363] font-medium" style={{ fontFamily: 'Heebo' }}>רשת בתי מרקחת מובילה בישראל</p>

                {/* Badges row */}
                <div className="flex items-center justify-center gap-3 mt-4 flex-wrap">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-[#1E8EC2] rounded-full text-xs font-semibold border border-blue-200" style={{ fontFamily: 'Heebo' }}>
                    <BadgePercent size={13} />
                    הנחת חבר מועדון
                  </span>
                </div>
              </div>
            </div>

            {/* Promotions Section */}
            <div className="p-6 md:p-8 bg-gradient-to-b from-white to-gray-50/50">
              {/* Promotion Header */}
              <div className="text-center mb-6">
                <div className="inline-flex items-center gap-2 mb-3 px-6 py-2 bg-gradient-to-r from-red-500 to-red-600 rounded-full shadow-sm">
                  <Sparkles className="text-white" size={18} />
                  <h4 className="text-lg font-bold text-white" style={{ fontFamily: 'Heebo' }}>
                    מבצעי הרשת
                  </h4>
                  <Gift className="text-white" size={18} />
                </div>
                <div className="flex items-center justify-center gap-2 text-sm text-[#636363]" style={{ fontFamily: 'Heebo' }}>
                  <span className="inline-block w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span>בתוקף: 1 במרץ 2026 - 14 באפריל 2026</span>
                </div>
                <p className="text-xs text-[#636363] mt-1 italic" style={{ fontFamily: 'Heebo' }}>
                  *המחירים הקודמים משתנים בין הסניפים השונים
                </p>
              </div>

              {/* Category Quick-Filter Tabs */}
              <div className="flex justify-center gap-2 mb-6 flex-wrap">
                <button
                  onClick={() => setActiveCategory('all')}
                  className={`px-4 py-2 text-xs font-semibold rounded-full transition-all duration-300 ${
                    activeCategory === 'all'
                      ? 'bg-[#2DAEA8] text-white shadow-sm'
                      : 'bg-white text-[#636363] border border-gray-200 hover:border-[#2DAEA8]'
                  }`}
                  style={{ fontFamily: 'Heebo' }}
                >
                  <span className="flex items-center gap-1.5">
                    <ShoppingBag size={13} />
                    כל הקטגוריות
                  </span>
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.key}
                    onClick={() => setActiveCategory(cat.key)}
                    className={`px-4 py-2 text-xs font-semibold rounded-full transition-all duration-300 ${
                      activeCategory === cat.key
                        ? 'bg-[#2DAEA8] text-white shadow-sm'
                        : 'bg-white text-[#636363] border border-gray-200 hover:border-[#2DAEA8]'
                    }`}
                    style={{ fontFamily: 'Heebo' }}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Category Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                {categories
                  .filter(cat => activeCategory === 'all' || activeCategory === cat.key)
                  .map((cat, index) => (
                  <div
                    key={cat.key}
                    className="group p-5 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-[#2DAEA8]/30 transition-all duration-300 animate-fade-in"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`p-2 rounded-xl bg-gray-50 group-hover:bg-[#2DAEA8]/10 transition-colors ${cat.color}`}>
                        {cat.icon}
                      </div>
                      <h5 className="text-base font-bold text-[#272727]" style={{ fontFamily: 'Heebo' }}>{cat.label}</h5>
                    </div>
                    <p className="text-sm text-[#636363] pr-11" style={{ fontFamily: 'Heebo' }}>{cat.description}</p>
                  </div>
                ))}

                {/* Monthly Deal Card */}
                {(activeCategory === 'all') && (
                  <div className="group p-5 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl border border-amber-100 shadow-sm hover:shadow-md transition-all duration-300">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 rounded-xl bg-amber-100 text-amber-600">
                        <Gift size={20} />
                      </div>
                      <h5 className="text-base font-bold text-amber-800" style={{ fontFamily: 'Heebo' }}>מבצע החודש</h5>
                    </div>
                    <p className="text-sm text-amber-700 font-semibold pr-11" style={{ fontFamily: 'Heebo' }}>הצעות מיוחדות ומוגבלות בזמן</p>
                  </div>
                )}
              </div>

              {/* Important Notice */}
              <div className="bg-blue-50 border-r-4 border-[#2DAEA8] p-4 rounded-xl mb-6">
                <p className="text-xs text-[#636363] font-medium" style={{ fontFamily: 'Heebo' }}>
                  חשוב לדעת: המבצעים חלים על מוצרים ללא מרשם בלבד. יש להתייעץ עם הרוקח לפני השימוש.
                </p>
              </div>

              {/* CTA Button */}
              <div className="text-center">
                <a
                  href="https://www.sharampharm.co.il/מבצעי-הרשת"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    group inline-flex items-center gap-3
                    bg-gradient-to-r from-[#2DAEA8] to-[#1E8EC2]
                    text-white px-8 py-3.5 text-base font-bold
                    rounded-full shadow-md
                    hover:shadow-lg hover:scale-105
                    transition-all duration-300
                  "
                  style={{ fontFamily: 'Heebo' }}
                >
                  <ExternalLink size={18} className="group-hover:rotate-12 transition-transform" />
                  <span>צפה בכל המבצעים באתר ש.ר.מ פארם</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
