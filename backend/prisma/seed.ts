import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

// Load environment variables
import * as dotenv from 'dotenv';
dotenv.config();

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  // Clean existing data
  await prisma.testimonial.deleteMany();
  await prisma.team.deleteMany();
  await prisma.contactInfo.deleteMany();
  await prisma.product.deleteMany();
  await prisma.service.deleteMany();

  // Seed Services
  await prisma.service.createMany({
    data: [
      {
        titleHe: 'ניפוק מרשמים קופות חולים',
        titleEn: 'Health Fund Prescription Dispensing',
        descriptionHe: 'ניפוק מרשמים מכל קופות החולים במהירות ובמקצועיות',
        descriptionEn: 'Dispensing prescriptions from all health funds quickly and professionally',
        icon: 'Pill',
        order: 1,
      },
      {
        titleHe: 'ייעוץ רוקחי מקצועי',
        titleEn: 'Professional Pharmaceutical Consultation',
        descriptionHe: 'צוות הרוקחים המנוסה שלנו מעניק ייעוץ אישי ומקצועי לכל לקוח',
        descriptionEn: 'Our experienced pharmacy team provides personal and professional consultation',
        icon: 'Users',
        order: 2,
      },
      {
        titleHe: 'הומאופתיה',
        titleEn: 'Homeopathy',
        descriptionHe: 'מגוון רחב של תרופות הומאופתיות ומוצרי טבע איכותיים',
        descriptionEn: 'Wide range of quality homeopathic remedies and natural products',
        icon: 'Leaf',
        order: 3,
      },
      {
        titleHe: 'ניפוק קנאביס',
        titleEn: 'Cannabis Dispensing',
        descriptionHe: 'ניפוק קנאביס רפואי על פי היתר משרד הבריאות',
        descriptionEn: 'Medical cannabis dispensing according to Ministry of Health permit',
        icon: 'Flower',
        order: 4,
      },
    ],
  });

  // Seed Products
  await prisma.product.createMany({
    data: [
      {
        nameHe: 'ויטמין D3',
        nameEn: 'Vitamin D3',
        descriptionHe: 'תוסף תזונה לחיזוק העצמות ומערכת החיסון. 1000 יחידות בינלאומיות',
        descriptionEn: 'Dietary supplement for bone strengthening and immune system. 1000 IU',
        category: 'תוספי תזונה',
        price: 45.90,
        inStock: true,
        featured: true,
        order: 1,
      },
      {
        nameHe: 'אומגה 3',
        nameEn: 'Omega 3',
        descriptionHe: 'שמן דגים עשיר באומגה 3 לבריאות הלב והמוח',
        descriptionEn: 'Fish oil rich in Omega 3 for heart and brain health',
        category: 'תוספי תזונה',
        price: 89.90,
        inStock: true,
        featured: true,
        order: 2,
      },
      {
        nameHe: 'פרוביוטיקה',
        nameEn: 'Probiotics',
        descriptionHe: 'תרביות חיות של חיידקים מועילים לבריאות מערכת העיכול',
        descriptionEn: 'Live cultures of beneficial bacteria for digestive health',
        category: 'תוספי תזונה',
        price: 129.90,
        inStock: true,
        featured: false,
        order: 3,
      },
      {
        nameHe: 'קרם לחות פנים',
        nameEn: 'Facial Moisturizer',
        descriptionHe: 'קרם לחות עשיר לעור הפנים, מתאים לכל סוגי העור',
        descriptionEn: 'Rich moisturizer for facial skin, suitable for all skin types',
        category: 'קוסמטיקה',
        price: 79.90,
        inStock: true,
        featured: false,
        order: 4,
      },
      {
        nameHe: 'תמיסה להרדמה מקומית',
        nameEn: 'Local Anesthetic Solution',
        descriptionHe: 'תמיסה טבעית להקלה מקומית בכאב',
        descriptionEn: 'Natural solution for local pain relief',
        category: 'הומאופתיה',
        price: 35.90,
        inStock: true,
        featured: false,
        order: 5,
      },
      {
        nameHe: 'סירופ לשיעול',
        nameEn: 'Cough Syrup',
        descriptionHe: 'סירופ טבעי להקלה על שיעול ודלקת גרון',
        descriptionEn: 'Natural syrup for cough and sore throat relief',
        category: 'הומאופתיה',
        price: 42.90,
        inStock: true,
        featured: true,
        order: 6,
      },
    ],
  });

  // Seed Contact Info
  await prisma.contactInfo.createMany({
    data: [
      {
        type: 'phone',
        labelHe: 'טלפון',
        labelEn: 'Phone',
        value: '04-9832366',
        icon: 'Phone',
        order: 1,
      },
      {
        type: 'address',
        labelHe: 'כתובת',
        labelEn: 'Address',
        value: 'מרכז מסחרי אלכסנדר זייד',
        icon: 'MapPin',
        order: 2,
      },
      {
        type: 'hours',
        labelHe: 'שעות פתיחה',
        labelEn: 'Opening Hours',
        value: 'א׳-ה׳: 08:00-19:00, ו׳: 08:00-14:00',
        icon: 'Clock',
        order: 3,
      },
      {
        type: 'email',
        labelHe: 'דוא״ל',
        labelEn: 'Email',
        value: 'zahy_or_pharm@hotmail.com',
        icon: 'Mail',
        order: 4,
      },
    ],
  });

  // Seed Team
  await prisma.team.createMany({
    data: [
      {
        nameHe: 'ד"ר מרים כהן',
        nameEn: 'Dr. Miriam Cohen',
        titleHe: 'רוקחת ראשית',
        titleEn: 'Chief Pharmacist',
        bioHe: 'בעלת ניסיון של 25 שנה בתחום הרוקחות. מתמחה בייעוץ תרופתי ומוצרי טבע',
        bioEn: '25 years of experience in pharmacy. Specializes in pharmaceutical consultation and natural products',
        order: 1,
      },
      {
        nameHe: 'יוסי לוי',
        nameEn: 'Yossi Levy',
        titleHe: 'רוקח',
        titleEn: 'Pharmacist',
        bioHe: 'מתמחה בהומאופתיה ורפואה משלימה',
        bioEn: 'Specializes in homeopathy and complementary medicine',
        order: 2,
      },
    ],
  });

  // Seed Testimonials
  await prisma.testimonial.createMany({
    data: [
      {
        nameHe: 'שרה אברהם',
        nameEn: 'Sarah Abraham',
        contentHe: 'שירות מצוין! הרוקחים תמיד מוכנים לעזור ולייעץ. ממליצה בחום!',
        contentEn: 'Excellent service! The pharmacists are always ready to help and advise. Highly recommend!',
        rating: 5,
        featured: true,
      },
      {
        nameHe: 'דוד משה',
        nameEn: 'David Moshe',
        contentHe: 'בית מרקחת אמין ומקצועי. יש להם מגוון גדול של מוצרי טבע',
        contentEn: 'Reliable and professional pharmacy. They have a wide variety of natural products',
        rating: 5,
        featured: true,
      },
      {
        nameHe: 'רחל גולן',
        nameEn: 'Rachel Golan',
        contentHe: 'משלוח מהיר ושירות אדיב. כבר שנים שאני לקוחה קבועה',
        contentEn: 'Fast delivery and courteous service. I have been a regular customer for years',
        rating: 5,
        featured: false,
      },
    ],
  });

  console.log('✅ Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
