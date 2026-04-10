import { useState } from 'react';
import { ExternalLink, Info, Droplets, Flower2, FlaskConical, ShieldCheck } from 'lucide-react';
import { FaCannabis } from 'react-icons/fa';

interface CannabisProduct {
  id: string;
  name: string;
  hebrewName: string;
  type: 'flower' | 'oil' | 'other';
  thc: string;
  cbd: string;
  strain: 'sativa' | 'indica' | 'hybrid';
  price?: number;
  inStock: boolean;
  description?: string;
}

// Sample cannabis products - replace with actual data from backend
const sampleProducts: CannabisProduct[] = [
  {
    id: '1',
    name: 'Blue Dream',
    hebrewName: 'חלום כחול',
    type: 'flower',
    thc: '22%',
    cbd: '<1%',
    strain: 'hybrid',
    inStock: true,
  },
  {
    id: '2',
    name: 'OG Kush',
    hebrewName: 'או.ג\'י קוש',
    type: 'flower',
    thc: '24%',
    cbd: '<1%',
    strain: 'indica',
    inStock: true,
  },
  {
    id: '3',
    name: 'Sour Diesel',
    hebrewName: 'דיזל חמוץ',
    type: 'flower',
    thc: '20%',
    cbd: '<1%',
    strain: 'sativa',
    inStock: true,
  },
  {
    id: '4',
    name: 'CBD Oil 10%',
    hebrewName: 'שמן CBD 10%',
    type: 'oil',
    thc: '<1%',
    cbd: '10%',
    strain: 'hybrid',
    inStock: true,
  },
];

export const Cannabis = () => {
  const [filter, setFilter] = useState<'all' | 'flower' | 'oil' | 'other'>('all');

  const filteredProducts = filter === 'all'
    ? sampleProducts
    : sampleProducts.filter(p => p.type === filter);

  const getStrainColor = (strain: string) => {
    switch (strain) {
      case 'sativa': return 'bg-green-50 text-[#118f38] border border-green-200';
      case 'indica': return 'bg-purple-50 text-purple-700 border border-purple-200';
      case 'hybrid': return 'bg-sky-50 text-[#1E8EC2] border border-sky-200';
      default: return 'bg-gray-50 text-gray-600 border border-gray-200';
    }
  };

  const getStrainLabel = (strain: string) => {
    switch (strain) {
      case 'sativa': return 'סאטיבה';
      case 'indica': return 'אינדיקה';
      case 'hybrid': return 'היברידי';
      default: return strain;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'flower': return <Flower2 size={40} strokeWidth={1.2} />;
      case 'oil': return <Droplets size={40} strokeWidth={1.2} />;
      default: return <FlaskConical size={40} strokeWidth={1.2} />;
    }
  };

  return (
    <section id="cannabis" className="py-20 bg-gradient-to-b from-white via-green-50/10 to-white relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-green-100 rounded-full filter blur-3xl opacity-10 -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-100 rounded-full filter blur-3xl opacity-10 translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 text-[#272727]" style={{ fontFamily: 'Heebo' }}>
            קנאביס רפואי
          </h2>
          <p className="text-base md:text-lg text-[#636363] max-w-2xl mx-auto leading-relaxed" style={{ fontFamily: 'Heebo' }}>
            בית מרקחת אורנים מציע שירות <span className="font-semibold text-[#118f38]">קנאביס רפואי מקצועי</span> למטופלים בעלי רישיון בתוקף.
            צוות הרוקחים שלנו מלווה אתכם בבחירת הזן המתאים, מינון מדויק וייעוץ אישי לאורך כל הדרך.
          </p>

          {/* Important Notice */}
          <div className="mt-6 max-w-xl mx-auto bg-green-50 border-r-4 border-[#118f38] p-4 rounded-xl animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-start gap-3">
              <Info className="text-[#118f38] flex-shrink-0 mt-0.5" size={18} />
              <p className="text-sm text-[#636363] text-right" style={{ fontFamily: 'Heebo' }}>
                מוצרי קנאביס רפואי זמינים רק עם רישיון תקף ממשרד הבריאות. יש להתייעץ עם רוקח לפני השימוש.
              </p>
            </div>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center gap-3 mb-10 flex-wrap animate-fade-in" style={{ animationDelay: '0.3s' }}>
          {[
            { key: 'all' as const, label: 'הכל', icon: null },
            { key: 'flower' as const, label: 'תפרחות', icon: <Flower2 size={16} /> },
            { key: 'oil' as const, label: 'שמנים', icon: <Droplets size={16} /> },
          ].map((btn) => (
            <button
              key={btn.key}
              onClick={() => setFilter(btn.key)}
              className={`px-6 py-2.5 text-sm font-semibold rounded-full transition-all duration-300 ${
                filter === btn.key
                  ? 'bg-[#118f38] text-white shadow-md'
                  : 'bg-white text-[#636363] border border-gray-200 hover:border-[#118f38] hover:text-[#118f38]'
              }`}
              style={{ fontFamily: 'Heebo' }}
            >
              <span className="flex items-center gap-2">
                {btn.icon}
                {btn.label}
              </span>
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {filteredProducts.map((product, index) => (
            <div
              key={product.id}
              className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden animate-fade-in"
              style={{ animationDelay: `${0.4 + index * 0.1}s` }}
            >
              {/* Product Visual Area */}
              <div className="relative bg-gradient-to-br from-green-50/80 to-emerald-50/50 h-44 flex items-center justify-center">
                <div className="text-[#118f38]/20">
                  {getTypeIcon(product.type)}
                </div>

                {/* Strain Badge */}
                <div className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold ${getStrainColor(product.strain)}`} style={{ fontFamily: 'Heebo' }}>
                  {getStrainLabel(product.strain)}
                </div>

                {/* Prescription Required Badge */}
                <div className="absolute top-3 left-3 flex items-center gap-1 px-2.5 py-1 bg-amber-50 border border-amber-200 rounded-full">
                  <ShieldCheck size={12} className="text-amber-600" />
                  <span className="text-[10px] font-semibold text-amber-700" style={{ fontFamily: 'Heebo' }}>מרשם נדרש</span>
                </div>

                {/* Stock Badge */}
                {product.inStock && (
                  <div className="absolute bottom-3 left-3 px-2.5 py-1 bg-[#118f38] text-white rounded-full text-[10px] font-semibold" style={{ fontFamily: 'Heebo' }}>
                    במלאי
                  </div>
                )}
              </div>

              {/* Product Info */}
              <div className="p-5">
                <h3 className="text-lg font-bold text-[#272727] mb-1 group-hover:text-[#118f38] transition-colors" style={{ fontFamily: 'Heebo' }}>
                  {product.hebrewName}
                </h3>
                <p className="text-xs text-[#636363] mb-4" style={{ fontFamily: 'Heebo' }}>
                  {product.name}
                </p>

                {/* THC/CBD Info */}
                <div className="flex gap-3 mb-4">
                  <div className="flex-1 bg-green-50 rounded-xl p-2.5 text-center">
                    <p className="text-[10px] text-[#636363] font-medium mb-0.5" style={{ fontFamily: 'Heebo' }}>THC</p>
                    <p className="text-base font-bold text-[#118f38]" style={{ fontFamily: 'Heebo' }}>{product.thc}</p>
                  </div>
                  <div className="flex-1 bg-sky-50 rounded-xl p-2.5 text-center">
                    <p className="text-[10px] text-[#636363] font-medium mb-0.5" style={{ fontFamily: 'Heebo' }}>CBD</p>
                    <p className="text-base font-bold text-[#1E8EC2]" style={{ fontFamily: 'Heebo' }}>{product.cbd}</p>
                  </div>
                </div>

                {/* Card CTA */}
                <a
                  href="https://easycannabis.co.il/pharms/oranim-kiryat-tivon"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-[#118f38] hover:bg-[#0e7a30] text-white py-2.5 text-center font-semibold text-sm rounded-xl transition-colors duration-300"
                  style={{ fontFamily: 'Heebo' }}
                >
                  <span className="flex items-center justify-center gap-2">
                    לפרטים נוספים
                    <ExternalLink size={14} />
                  </span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* View All Products CTA */}
        <div className="text-center mt-12 animate-fade-in" style={{ animationDelay: '0.8s' }}>
          <a
            href="https://easycannabis.co.il/pharms/oranim-kiryat-tivon"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-[#118f38] to-[#0e7a30] text-white px-10 py-4 text-base font-bold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            style={{ fontFamily: 'Heebo' }}
          >
            <FaCannabis size={20} />
            <span>צפה בכל המוצרים ב-Easy Cannabis</span>
            <ExternalLink size={18} />
          </a>
        </div>
      </div>
    </section>
  );
};
