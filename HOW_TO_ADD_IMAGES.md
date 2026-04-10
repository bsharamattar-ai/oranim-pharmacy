# 📸 How to Add Images to Your Pharmacy Website

## 🎯 Quick Answer

**Add images to**: `/Users/bsharamattar/oranim-pharmacy/frontend/public/images/`

**Use in code**: `<img src="/images/your-photo.jpg" alt="Description" />`

---

## 📁 Directory Structure

```
oranim-pharmacy/frontend/
├── public/
│   └── images/              ← PUT YOUR IMAGES HERE
│       └── logo.png         (already exists)
└── src/
    └── assets/              (alternative location)
```

---

## ✅ Step-by-Step: Adding Photos

### **Option 1: Using Finder (Easy)**

1. Open Finder
2. Navigate to: `/Users/bsharamattar/oranim-pharmacy/frontend/public/images/`
3. Drag and drop your photos into this folder
4. Use them in code (see examples below)

### **Option 2: Using Terminal**

```bash
# Copy a single image
cp ~/Downloads/pharmacy-photo.jpg /Users/bsharamattar/oranim-pharmacy/frontend/public/images/

# Copy multiple images
cp ~/Downloads/*.jpg /Users/bsharamattar/oranim-pharmacy/frontend/public/images/

# Create subdirectories (optional)
mkdir -p /Users/bsharamattar/oranim-pharmacy/frontend/public/images/products
mkdir -p /Users/bsharamattar/oranim-pharmacy/frontend/public/images/team
```

---

## 💻 How to Display Images in Your Website

### **1. Logo (Already Working)**

The logo is already displayed in the header:

```tsx
// File: src/components/Header.tsx
<img
  src="/images/logo.png"
  alt="לוגו בית מרקחת אורנים"
  className="h-16 w-auto"
/>
```

### **2. Hero Section Background**

Add a pharmacy background image:

```tsx
// File: src/components/Hero.tsx
<section
  className="relative min-h-[90vh]"
  style={{
    backgroundImage: 'url(/images/pharmacy-background.jpg)',
    backgroundSize: 'cover',
    backgroundPosition: 'center'
  }}
>
  {/* Content */}
</section>
```

### **3. Product Images**

Display product photos:

```tsx
// In Products component
<div className="product-card">
  <img
    src="/images/products/vitamin-d.jpg"
    alt="ויטמין D3"
    className="w-full h-48 object-cover rounded-lg"
  />
  <h3>ויטמין D3</h3>
</div>
```

### **4. Team Photos**

Add pharmacist photos:

```tsx
// New Team component
<div className="team-member">
  <img
    src="/images/team/pharmacist-1.jpg"
    alt="צילה שררה - רוקחת"
    className="w-32 h-32 rounded-full object-cover"
  />
  <h4>צילה שררה</h4>
  <p>רוקחת ראשית</p>
</div>
```

### **5. Gallery Section**

Create a photo gallery:

```tsx
const photos = [
  '/images/gallery/interior-1.jpg',
  '/images/gallery/interior-2.jpg',
  '/images/gallery/products-1.jpg',
  '/images/gallery/team-1.jpg'
];

{photos.map((photo, index) => (
  <img
    key={index}
    src={photo}
    alt={`תמונה ${index + 1}`}
    className="w-full h-64 object-cover rounded-lg hover-lift"
  />
))}
```

---

## 🎨 Recommended Image Sizes

### **Logo**
- Format: PNG (with transparency) or SVG
- Size: 200x200px to 400x400px
- Current: Already exists at `/public/images/logo.png`

### **Hero Background**
- Format: JPG
- Size: 1920x1080px (Full HD)
- File name: `hero-background.jpg`

### **Product Photos**
- Format: JPG or PNG
- Size: 800x800px (square) or 800x600px
- File names: `product-vitamin-d.jpg`, `product-omega-3.jpg`, etc.

### **Team Photos**
- Format: JPG
- Size: 400x400px (square for circular display)
- File names: `team-pharmacist-1.jpg`, etc.

### **Gallery/Interior Photos**
- Format: JPG
- Size: 1200x800px
- File names: `interior-1.jpg`, `interior-2.jpg`, etc.

---

## 📂 Suggested Folder Organization

```
public/images/
├── logo.png                    (main logo)
├── hero-background.jpg         (hero section)
├── products/
│   ├── vitamin-d.jpg
│   ├── omega-3.jpg
│   ├── magnesium.jpg
│   └── cosmetics-1.jpg
├── team/
│   ├── pharmacist-1.jpg
│   └── pharmacist-2.jpg
├── gallery/
│   ├── interior-1.jpg
│   ├── interior-2.jpg
│   └── products-shelf.jpg
└── partners/
    ├── partner-logo-1.png
    └── partner-logo-2.png
```

---

## 🚀 Adding Images Right Now

### **Quick Commands to Create Folders**

```bash
cd /Users/bsharamattar/oranim-pharmacy/frontend/public/images

# Create organized folders
mkdir -p products team gallery partners

# Check structure
ls -la
```

### **Example: Add a Product Image**

```bash
# 1. Copy your image
cp ~/Downloads/vitamin-d-photo.jpg /Users/bsharamattar/oranim-pharmacy/frontend/public/images/products/vitamin-d.jpg

# 2. Use in Products.tsx:
<img src="/images/products/vitamin-d.jpg" alt="ויטמין D3" />
```

---

## 🎨 Modern Image Display Examples

### **With Hover Effect**

```tsx
<img
  src="/images/products/omega-3.jpg"
  alt="אומגה 3"
  className="
    w-full h-64 object-cover rounded-2xl
    transition-all-smooth hover-lift
    shadow-lg hover:shadow-2xl
  "
/>
```

### **Circular Team Photo**

```tsx
<img
  src="/images/team/pharmacist-1.jpg"
  alt="רוקח"
  className="
    w-32 h-32 rounded-full object-cover
    border-4 border-blue-200
    shadow-xl hover:scale-110 transition-all-smooth
  "
/>
```

### **Product Card with Image**

```tsx
<div className="bg-white rounded-2xl overflow-hidden shadow-lg hover-lift">
  <img
    src="/images/products/magnesium.jpg"
    alt="מגנזיום"
    className="w-full h-48 object-cover"
  />
  <div className="p-6">
    <h3 className="text-xl font-bold mb-2">מגנזיום</h3>
    <p className="text-gray-600">תוסף מגנזיום איכותי</p>
    <span className="text-blue-600 font-bold mt-4 block">₪89.90</span>
  </div>
</div>
```

---

## ✅ Current Status

- ✅ Logo is already displayed in header
- ✅ Images folder exists at `/public/images/`
- ✅ Ready to add more photos
- ✅ Modern hover effects implemented

---

## 🔧 Troubleshooting

### **Image not showing?**

1. **Check file path**: Images in `/public/images/` use `/images/` in code (not `/public/images/`)
2. **Check file name**: Make sure spelling and case match exactly
3. **Refresh browser**: Hard refresh with `Cmd + Shift + R`
4. **Check file format**: Use JPG, PNG, or SVG only

### **Image too large/small?**

Use CSS classes:
```tsx
className="h-16 w-auto"      // Fixed height, auto width
className="w-full h-64"      // Full width, fixed height
className="max-w-sm"         // Maximum width
className="object-cover"     // Fill container, crop if needed
className="object-contain"   // Fit in container, show all
```

---

## 📞 Need Help?

Your website is running at: **http://localhost:5173/**

All changes to images will show immediately when you refresh the browser!
