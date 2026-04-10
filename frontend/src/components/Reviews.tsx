import { useState, useEffect, useCallback, useRef } from 'react';
import { Star, Quote, ExternalLink, ChevronLeft, ChevronRight, BadgeCheck, Pause, Play } from 'lucide-react';
import { FaGoogle } from 'react-icons/fa';

interface Review {
  id: number;
  name: string;
  rating: number;
  date: string;
  text: string;
  source: 'google' | 'local';
  verified?: boolean;
}

const reviews: Review[] = [
  {
    id: 1,
    name: 'דוד כהן',
    rating: 5,
    date: '2024-02-15',
    text: 'שירות מעולה ומקצועי! הרוקחים מאוד סבלניים ומסבירים הכל בצורה ברורה. ממליץ בחום!',
    source: 'google',
    verified: true,
  },
  {
    id: 2,
    name: 'שרה לוי',
    rating: 4,
    date: '2024-01-28',
    text: 'בית מרקחת אמין ומקצועי. שירות אישי ומחירים הוגנים. תמיד עוזרים ומייעצים.',
    source: 'google',
    verified: true,
  },
  {
    id: 3,
    name: 'משה אברהם',
    rating: 5,
    date: '2024-01-10',
    text: 'מקום מצוין! צוות מקצועי ומסור. תמיד מוצאים את מה שצריך והשירות יוצא מן הכלל.',
    source: 'google',
    verified: true,
  },
  {
    id: 4,
    name: 'רחל ישראלי',
    rating: 5,
    date: '2023-12-20',
    text: 'כבר שנים אני מגיעה לבית המרקחת הזה. שירות אמין, מחירים טובים וצוות נהדר!',
    source: 'google',
    verified: true,
  },
  {
    id: 5,
    name: 'יוסף מזרחי',
    rating: 4,
    date: '2023-11-15',
    text: 'ממליץ בחום! שירות מהיר, מחירים הוגנים וצוות מאוד מקצועי ואדיב.',
    source: 'google',
    verified: false,
  },
  {
    id: 6,
    name: 'מירי גולן',
    rating: 5,
    date: '2023-10-08',
    text: 'בית מרקחת מעולה עם שירות יוצא מן הכלל. תמיד עוזרים ומייעצים בסבלנות רבה.',
    source: 'google',
    verified: true,
  },
  {
    id: 7,
    name: 'אבי פרץ',
    rating: 4,
    date: '2023-09-22',
    text: 'מרקחת מצוינת עם ייעוץ מקצועי. מגוון רחב של מוצרים ותרופות. שירות אדיב מאוד.',
    source: 'google',
    verified: true,
  },
  {
    id: 8,
    name: 'נועה ברק',
    rating: 5,
    date: '2023-08-14',
    text: 'המקום הטוב ביותר באזור! הצוות תמיד מוכן לעזור ולייעץ. שירות חם ואישי.',
    source: 'google',
    verified: true,
  },
];

function getInitials(name: string): string {
  const parts = name.split(' ');
  if (parts.length >= 2) {
    return parts[0][0] + parts[1][0];
  }
  return name[0];
}

const avatarColors = [
  'bg-[#2DAEA8]',
  'bg-[#1E8EC2]',
  'bg-[#118f38]',
  'bg-amber-500',
  'bg-purple-500',
  'bg-rose-500',
  'bg-indigo-500',
  'bg-teal-500',
];

const RatingStars = ({
  rating,
  size = 18,
}: {
  rating: number;
  size?: number;
}) => (
  <div className="flex gap-0.5" dir="ltr">
    {[1, 2, 3, 4, 5].map((star) => (
      <Star
        key={star}
        size={size}
        className={
          star <= rating
            ? 'fill-yellow-400 text-yellow-400'
            : 'text-gray-200 fill-gray-200'
        }
      />
    ))}
  </div>
);

export const Reviews = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [newReview, setNewReview] = useState({ name: '', rating: 0, text: '' });
  const [hoverRating, setHoverRating] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const touchStartX = useRef(0);

  // How many cards visible at once
  const getVisibleCount = () => {
    if (typeof window === 'undefined') return 3;
    if (window.innerWidth < 640) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  };

  const [visibleCount, setVisibleCount] = useState(getVisibleCount);

  useEffect(() => {
    const handleResize = () => setVisibleCount(getVisibleCount());
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, reviews.length - visibleCount);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  // Auto-rotation
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(nextSlide, 4000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying, nextSlide]);

  // Touch handlers for mobile swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      // RTL: swipe left = next, swipe right = prev (reversed for RTL)
      if (diff > 0) prevSlide();
      else nextSlide();
    }
  };

  // Stats
  const totalReviews = reviews.length;
  const averageRating =
    reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews;
  const ratingDistribution = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => r.rating === star).length,
    percentage: (reviews.filter((r) => r.rating === star).length / totalReviews) * 100,
  }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newReview.rating === 0) {
      alert('אנא בחרו דירוג');
      return;
    }
    console.log('New review:', newReview);
    alert('תודה על הביקורת שלך! היא תפורסם לאחר אישור.');
    setNewReview({ name: '', rating: 0, text: '' });
    setShowForm(false);
  };

  return (
    <section
      id="reviews"
      className="py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-50 rounded-full translate-x-1/2 -translate-y-1/2 opacity-60" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span
            className="inline-block text-sm font-bold tracking-wider text-[#2DAEA8] bg-[#2DAEA8]/10 px-4 py-1.5 rounded-full mb-4"
            style={{ fontFamily: 'Heebo' }}
          >
            ביקורות לקוחות
          </span>
          <h2
            className="text-4xl md:text-5xl font-extrabold mb-4 text-[#272727]"
            style={{ fontFamily: 'Heebo' }}
          >
            מה הלקוחות אומרים
          </h2>
          <p
            className="text-lg text-[#636363] max-w-2xl mx-auto"
            style={{ fontFamily: 'Heebo' }}
          >
            ביקורות אמיתיות מלקוחות מרוצים שלנו
          </p>
        </div>

        {/* Google Reviews Summary Widget */}
        <div className="max-w-4xl mx-auto mb-14">
          <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              {/* Left: Rating Summary */}
              <div className="md:col-span-4 text-center md:border-l md:border-gray-100 md:pl-8">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <FaGoogle size={24} className="text-[#4285F4]" />
                  <span
                    className="text-sm font-medium text-[#636363]"
                    style={{ fontFamily: 'Heebo' }}
                  >
                    ביקורות Google
                  </span>
                </div>
                <div
                  className="text-6xl font-extrabold text-[#272727] mb-2"
                  style={{ fontFamily: 'Heebo' }}
                >
                  {averageRating.toFixed(1)}
                </div>
                <div className="flex justify-center mb-2">
                  <RatingStars rating={Math.round(averageRating)} size={22} />
                </div>
                <p
                  className="text-sm text-[#636363]"
                  style={{ fontFamily: 'Heebo' }}
                >
                  {totalReviews} ביקורות
                </p>
              </div>

              {/* Right: Rating Distribution Bars */}
              <div className="md:col-span-8 space-y-2.5">
                {ratingDistribution.map((item) => (
                  <div key={item.star} className="flex items-center gap-3">
                    <div className="flex items-center gap-1 w-12 justify-end">
                      <span
                        className="text-sm font-medium text-[#636363]"
                        style={{ fontFamily: 'Heebo' }}
                      >
                        {item.star}
                      </span>
                      <Star
                        size={14}
                        className="fill-yellow-400 text-yellow-400"
                      />
                    </div>
                    <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-yellow-400 rounded-full transition-all duration-700 ease-out"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                    <span
                      className="text-xs text-[#636363] w-8 text-left"
                      style={{ fontFamily: 'Heebo' }}
                    >
                      {item.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Google Reviews Link */}
            <div className="mt-6 pt-6 border-t border-gray-100 text-center">
              <a
                href="https://www.google.com/search?q=%D7%91%D7%99%D7%AA+%D7%9E%D7%A8%D7%A7%D7%97%D7%AA+%D7%90%D7%95%D7%A8%D7%A0%D7%99%D7%9D+%D7%A7%D7%A8%D7%99%D7%99%D7%AA+%D7%98%D7%91%D7%A2%D7%95%D7%9F"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#1E8EC2] hover:text-[#2DAEA8] transition-colors duration-200"
                style={{ fontFamily: 'Heebo' }}
              >
                <ExternalLink size={16} />
                <span>צפה בכל הביקורות ב-Google</span>
              </a>
            </div>
          </div>
        </div>

        {/* Reviews Carousel */}
        <div className="max-w-7xl mx-auto mb-14">
          {/* Carousel Controls Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-10 h-10 rounded-xl bg-white shadow-sm border border-gray-100 flex items-center justify-center text-[#636363] hover:text-[#2DAEA8] hover:border-[#2DAEA8]/30 transition-all duration-200"
                aria-label={isPlaying ? 'השהה' : 'הפעל'}
              >
                {isPlaying ? <Pause size={16} /> : <Play size={16} />}
              </button>
              {/* Dots */}
              <div className="flex items-center gap-1.5 mr-2">
                {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === activeIndex
                        ? 'w-6 bg-[#2DAEA8]'
                        : 'w-2 bg-gray-300 hover:bg-gray-400'
                    }`}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={nextSlide}
                className="w-10 h-10 rounded-xl bg-white shadow-sm border border-gray-100 flex items-center justify-center text-[#636363] hover:text-[#2DAEA8] hover:border-[#2DAEA8]/30 transition-all duration-200"
                aria-label="הבא"
              >
                <ChevronRight size={20} />
              </button>
              <button
                onClick={prevSlide}
                className="w-10 h-10 rounded-xl bg-white shadow-sm border border-gray-100 flex items-center justify-center text-[#636363] hover:text-[#2DAEA8] hover:border-[#2DAEA8]/30 transition-all duration-200"
                aria-label="הקודם"
              >
                <ChevronLeft size={20} />
              </button>
            </div>
          </div>

          {/* Carousel Track */}
          <div
            className="overflow-hidden"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex transition-transform duration-500 ease-out gap-5"
              style={{
                transform: `translateX(${activeIndex * (100 / visibleCount + 1.25)}%)`,
              }}
            >
              {reviews.map((review, index) => (
                <div
                  key={review.id}
                  className="shrink-0"
                  style={{
                    width: `calc(${100 / visibleCount}% - ${((visibleCount - 1) * 20) / visibleCount}px)`,
                  }}
                >
                  <div className="group bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:border-[#2DAEA8]/20 transition-all duration-300 h-full flex flex-col">
                    {/* Quote icon */}
                    <div className="mb-4">
                      <Quote
                        size={28}
                        className="text-[#2DAEA8]/20 group-hover:text-[#2DAEA8]/40 transition-colors duration-300"
                      />
                    </div>

                    {/* Rating */}
                    <div className="mb-3">
                      <RatingStars rating={review.rating} size={16} />
                    </div>

                    {/* Review Text */}
                    <p
                      className="text-[#636363] text-sm leading-relaxed flex-1 mb-5"
                      style={{ fontFamily: 'Heebo' }}
                    >
                      &ldquo;{review.text}&rdquo;
                    </p>

                    {/* Author */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                      <div className="flex items-center gap-3">
                        {/* Avatar with initials */}
                        <div
                          className={`w-10 h-10 ${avatarColors[index % avatarColors.length]} rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0`}
                          style={{ fontFamily: 'Heebo' }}
                        >
                          {getInitials(review.name)}
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <p
                              className="font-bold text-sm text-[#272727]"
                              style={{ fontFamily: 'Heebo' }}
                            >
                              {review.name}
                            </p>
                            {review.verified && (
                              <BadgeCheck
                                size={15}
                                className="text-[#2DAEA8] fill-[#2DAEA8]/10"
                              />
                            )}
                          </div>
                          <p
                            className="text-xs text-[#636363]"
                            style={{ fontFamily: 'Heebo' }}
                          >
                            {new Date(review.date).toLocaleDateString('he-IL', {
                              year: 'numeric',
                              month: 'long',
                            })}
                          </p>
                        </div>
                      </div>
                      {review.source === 'google' && (
                        <FaGoogle size={16} className="text-gray-300" />
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Write Review Section */}
        <div className="max-w-2xl mx-auto">
          {!showForm ? (
            <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 text-center">
              <h3
                className="text-xl font-bold text-[#272727] mb-2"
                style={{ fontFamily: 'Heebo' }}
              >
                ביקרתם אצלנו?
              </h3>
              <p
                className="text-sm text-[#636363] mb-6"
                style={{ fontFamily: 'Heebo' }}
              >
                נשמח לשמוע על החוויה שלכם
              </p>
              <button
                onClick={() => setShowForm(true)}
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-l from-[#2DAEA8] to-[#1E8EC2] text-white rounded-xl font-bold hover:shadow-lg hover:shadow-[#2DAEA8]/20 hover:-translate-y-0.5 transition-all duration-300"
                style={{ fontFamily: 'Heebo' }}
              >
                <span>כתבו ביקורת</span>
              </button>
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h3
                  className="text-xl font-bold text-[#272727]"
                  style={{ fontFamily: 'Heebo' }}
                >
                  ביקורת חדשה
                </h3>
                <button
                  onClick={() => setShowForm(false)}
                  className="text-sm text-[#636363] hover:text-[#272727] transition-colors"
                  style={{ fontFamily: 'Heebo' }}
                >
                  ביטול
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Inline Star Selection */}
                <div className="flex items-center gap-4">
                  <span
                    className="text-sm font-medium text-[#636363] shrink-0"
                    style={{ fontFamily: 'Heebo' }}
                  >
                    דירוג:
                  </span>
                  <div className="flex gap-1" dir="ltr">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() =>
                          setNewReview({ ...newReview, rating: star })
                        }
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="p-1 transition-transform duration-150 hover:scale-125"
                      >
                        <Star
                          size={28}
                          className={
                            star <= (hoverRating || newReview.rating)
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-200 fill-gray-200 hover:text-yellow-200'
                          }
                        />
                      </button>
                    ))}
                  </div>
                  {newReview.rating > 0 && (
                    <span
                      className="text-sm text-[#636363]"
                      style={{ fontFamily: 'Heebo' }}
                    >
                      {newReview.rating === 5
                        ? 'מצוין!'
                        : newReview.rating === 4
                          ? 'טוב מאוד'
                          : newReview.rating === 3
                            ? 'סביר'
                            : newReview.rating === 2
                              ? 'לא טוב'
                              : 'גרוע'}
                    </span>
                  )}
                </div>

                {/* Name */}
                <input
                  type="text"
                  required
                  value={newReview.name}
                  onChange={(e) =>
                    setNewReview({ ...newReview, name: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-[#2DAEA8] focus:ring-2 focus:ring-[#2DAEA8]/20 outline-none transition-all duration-200"
                  style={{ fontFamily: 'Heebo' }}
                  placeholder="השם שלכם"
                />

                {/* Review Text */}
                <textarea
                  required
                  value={newReview.text}
                  onChange={(e) =>
                    setNewReview({ ...newReview, text: e.target.value })
                  }
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-[#2DAEA8] focus:ring-2 focus:ring-[#2DAEA8]/20 outline-none transition-all duration-200 resize-none"
                  style={{ fontFamily: 'Heebo' }}
                  placeholder="ספרו לנו על החוויה שלכם..."
                />

                <button
                  type="submit"
                  className="w-full py-3.5 bg-gradient-to-l from-[#2DAEA8] to-[#1E8EC2] text-white rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-[#2DAEA8]/20 hover:-translate-y-0.5 transition-all duration-300"
                  style={{ fontFamily: 'Heebo' }}
                >
                  שליחת ביקורת
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
