# Photo & Video Production Platform - Implementation Guide

## 🎯 Project Overview

A comprehensive platform combining professional photography and video production services, merging the strengths of two established services into one unified creative studio.

---

## 📋 Table of Contents

1. [Platform Features](#platform-features)
2. [Technical Architecture](#technical-architecture)
3. [Service Offerings](#service-offerings)
4. [Content Structure](#content-structure)
5. [Design System](#design-system)
6. [Development Roadmap](#development-roadmap)
7. [SEO & Marketing](#seo--marketing)
8. [Contact & CTA Strategy](#contact--cta-strategy)

---

## 🎨 Platform Features

### Core Services Integration

**Photography Services**
- Wedding Photography
- Events & Celebrations (Birthdays, Baptisms)
- Portrait Photography (Studio & Outdoor)
- Interior Photography (Residential & Commercial)
- Fashion & Editorial Photography

**Video Production Services**
- Commercial Video Production
- Music Videos
- Documentary Films
- Promotional & Event Videos
- Corporate Videos
- TV Program Direction

### Key Differentiators

1. **Full-Service Creative Studio** - One-stop-shop for all visual content needs
2. **Award-Winning Team** - "Zlatni Vitez" award-winning director
3. **Professional Post-Production** - Before/After showcases for photography
4. **High-Profile Portfolio** - Work with Exit Festival, Banca Intesa, Avon, etc.
5. **Bilingual Services** - Serbian & English capabilities

---

## 🏗️ Technical Architecture

### Recommended Tech Stack

```
Frontend:
├── Framework: Next.js 14+ (React)
├── Styling: Tailwind CSS + Custom CSS
├── Animations: Framer Motion
├── Image Optimization: Next/Image
└── Video Player: Video.js / Plyr

Backend:
├── API: Next.js API Routes
├── Database: PostgreSQL / MongoDB
├── File Storage: AWS S3 / Cloudflare R2
├── CMS: Sanity.io / Strapi
└── Email: SendGrid / AWS SES

Infrastructure:
├── Hosting: Vercel / AWS Amplify
├── CDN: CloudFront / Cloudflare
├── Analytics: Google Analytics 4
└── Monitoring: Sentry
```

### Folder Structure

```
project-root/
├── public/
│   ├── images/
│   │   ├── photography/
│   │   │   ├── weddings/
│   │   │   ├── portraits/
│   │   │   ├── events/
│   │   │   ├── interiors/
│   │   │   └── fashion/
│   │   ├── videography/
│   │   │   ├── commercials/
│   │   │   ├── music-videos/
│   │   │   ├── documentaries/
│   │   │   └── corporate/
│   │   └── before-after/
│   └── videos/
│       ├── showreel/
│       ├── testimonials/
│       └── behind-the-scenes/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Navigation.tsx
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── Services.tsx
│   │   │   ├── Portfolio.tsx
│   │   │   ├── Team.tsx
│   │   │   ├── Pricing.tsx
│   │   │   ├── Testimonials.tsx
│   │   │   └── Contact.tsx
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Gallery.tsx
│   │   │   └── VideoPlayer.tsx
│   │   └── features/
│   │       ├── BeforeAfterSlider.tsx
│   │       ├── PortfolioFilter.tsx
│   │       └── BookingForm.tsx
│   ├── pages/
│   │   ├── index.tsx
│   │   ├── services/
│   │   │   ├── photography.tsx
│   │   │   └── videography.tsx
│   │   ├── portfolio/
│   │   │   ├── index.tsx
│   │   │   └── [category].tsx
│   │   ├── about.tsx
│   │   ├── pricing.tsx
│   │   └── contact.tsx
│   ├── styles/
│   │   ├── globals.css
│   │   └── variables.css
│   ├── lib/
│   │   ├── api.ts
│   │   ├── utils.ts
│   │   └── constants.ts
│   └── types/
│       └── index.ts
├── .env.local
├── next.config.js
├── tailwind.config.js
└── package.json
```

---

## 💼 Service Offerings

### Photography Packages

#### Wedding Photography Package
```
Basic Package (80€+)
├── 4 hours coverage
├── 200+ edited photos
├── Professional editing
├── Online gallery
└── Basic album (optional)

Premium Package (150€+)
├── Full day coverage (8-10 hours)
├── 500+ edited photos
├── Advanced retouching
├── Online gallery + USB
├── Premium album
├── Engagement shoot included
└── Second photographer option

Luxury Package (300€+)
├── Full coverage (12+ hours)
├── 800+ edited photos
├── Cinema-quality editing
├── Multiple albums
├── Drone photography
├── Same-day preview
└── Team of photographers
```

#### Portrait & Events Package
```
Portrait Session (50€+)
├── 1 hour studio/outdoor session
├── 30+ edited photos
├── Professional lighting
└── Digital delivery

Events & Celebrations (100€+)
├── Baptisms, birthdays, celebrations
├── 2-4 hours coverage
├── 150+ edited photos
├── Fast turnaround (48 hours)
└── Online sharing gallery
```

#### Interior Photography Package
```
Real Estate Package (120€+)
├── Professional HDR photography
├── 15-25 edited photos per property
├── Virtual staging (optional)
├── Drone exterior shots (optional)
└── Fast 24h delivery
```

### Video Production Packages

#### Commercial Video Package
```
Startup Package (500€+)
├── Concept development
├── 1 day shoot
├── 30-second commercial
├── Professional editing
└── 2 revision rounds

Business Package (1,500€+)
├── Full script development
├── 2 day shoot
├── 60-90 second commercial
├── Cinema-grade equipment
├── Professional actors (optional)
├── Color grading
└── Multiple format exports

Premium Package (5,000€+)
├── Full production crew
├── Multiple location shoots
├── Multiple video deliverables
├── Motion graphics/VFX
├── Music composition
└── Campaign strategy consultation
```

#### Event Video Package
```
Event Coverage (300€+)
├── Full event coverage
├── 3-5 minute highlight reel
├── Raw footage delivery
└── Social media cuts

Documentary Package (2,000€+)
├── Story development
├── Multiple shoot days
├── 10-30 minute final cut
├── Professional narration
└── Festival-ready quality
```

#### Music Video Package
```
Standard Music Video (1,000€+)
├── Creative concept
├── 1 day shoot
├── Professional editing
├── Color grading
└── 3-5 minute final cut

Premium Music Video (3,000€+)
├── Full storyboard
├── Multiple locations
├── Special effects
├── Cinema cameras
└── Multiple revision rounds
```

---

## 📄 Content Structure

### Homepage Sections

1. **Hero Section**
   - Dual showcase: Split-screen or alternating hero images/videos
   - Headline: "Capturing Life's Moments in Every Frame & Scene"
   - Subheadline: "Professional Photography & Video Production in Belgrade"
   - Dual CTAs: "Photography Services" | "Video Production"

2. **Services Overview**
   - Interactive cards for each service category
   - Hover effects showing sample work
   - Quick facts: experience, awards, satisfied clients

3. **Portfolio Gallery**
   - Filterable by: Photography/Video, Category, Industry
   - Masonry layout for photos
   - Video thumbnails with play overlay
   - Before/After slider integration

4. **About the Team**
   - Photography lead profile
   - Video director profile (Miloš Popović)
   - Awards and recognition
   - Years of experience badges

5. **Featured Work**
   - Client logos: Exit Festival, Banca Intesa, Avon, MK Grupa, etc.
   - Case studies with results
   - Testimonials

6. **Process & Workflow**
   - Step-by-step visualization
   - Timeline expectations
   - Behind-the-scenes content

7. **Pricing Preview**
   - Starting from prices
   - Package comparison table
   - Custom quote CTA

8. **Contact Section**
   - Multi-channel contact options
   - Booking form with calendar integration
   - Location map
   - Social proof (reviews, ratings)

### Service Pages Structure

Each service page includes:
- Hero with service-specific imagery
- Detailed description
- Sub-service breakdown
- Portfolio samples (6-12 items)
- Pricing tiers
- FAQ section
- Related services
- Booking CTA

---

## 🎨 Design System

### Color Palette

```css
/* Primary Colors */
--primary-photography: #1a1a1a;      /* Deep Black */
--primary-video: #c9a961;            /* Gold Accent */
--secondary: #ffffff;                /* White */

/* Accent Colors */
--accent-blue: #4a90e2;              /* Trust & Professional */
--accent-purple: #8b5cf6;            /* Creative & Artistic */
--accent-gold: #fbbf24;              /* Premium & Luxury */

/* Neutral Colors */
--gray-50: #f9fafb;
--gray-100: #f3f4f6;
--gray-200: #e5e7eb;
--gray-300: #d1d5db;
--gray-500: #6b7280;
--gray-700: #374151;
--gray-900: #111827;

/* Gradients */
--gradient-dark: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
--gradient-gold: linear-gradient(135deg, #c9a961 0%, #fbbf24 100%);
--gradient-overlay: linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.7) 100%);
```

### Typography

```css
/* Font Families */
--font-heading: 'Playfair Display', serif;
--font-body: 'Inter', sans-serif;
--font-accent: 'Montserrat', sans-serif;

/* Font Sizes */
--text-xs: 0.75rem;      /* 12px */
--text-sm: 0.875rem;     /* 14px */
--text-base: 1rem;       /* 16px */
--text-lg: 1.125rem;     /* 18px */
--text-xl: 1.25rem;      /* 20px */
--text-2xl: 1.5rem;      /* 24px */
--text-3xl: 1.875rem;    /* 30px */
--text-4xl: 2.25rem;     /* 36px */
--text-5xl: 3rem;        /* 48px */
--text-6xl: 3.75rem;     /* 60px */

/* Line Heights */
--leading-tight: 1.25;
--leading-normal: 1.5;
--leading-relaxed: 1.75;
```

### Spacing System

```css
/* Base unit: 4px */
--space-1: 0.25rem;   /* 4px */
--space-2: 0.5rem;    /* 8px */
--space-3: 0.75rem;   /* 12px */
--space-4: 1rem;      /* 16px */
--space-6: 1.5rem;    /* 24px */
--space-8: 2rem;      /* 32px */
--space-12: 3rem;     /* 48px */
--space-16: 4rem;     /* 64px */
--space-24: 6rem;     /* 96px */
--space-32: 8rem;     /* 128px */
```

### Component Styles

#### Buttons
```css
/* Primary Button */
.btn-primary {
  background: var(--gradient-gold);
  color: white;
  padding: 12px 32px;
  border-radius: 8px;
  font-weight: 600;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(201, 169, 97, 0.3);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(201, 169, 97, 0.4);
}

/* Secondary Button */
.btn-secondary {
  background: transparent;
  color: var(--primary-photography);
  border: 2px solid var(--primary-photography);
  padding: 10px 30px;
  border-radius: 8px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.btn-secondary:hover {
  background: var(--primary-photography);
  color: white;
}
```

#### Cards
```css
.card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
}

.card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
}

.card-image {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}

.card-content {
  padding: var(--space-6);
}
```

---

## 🚀 Development Roadmap

### Phase 1: Foundation (Weeks 1-2)
- [ ] Set up Next.js project with TypeScript
- [ ] Configure Tailwind CSS and design tokens
- [ ] Set up folder structure
- [ ] Create basic layout components (Header, Footer, Navigation)
- [ ] Set up image and video optimization pipeline
- [ ] Configure CDN and hosting

### Phase 2: Core Pages (Weeks 3-4)
- [ ] Build homepage with all sections
- [ ] Create service pages (Photography & Video)
- [ ] Develop portfolio gallery with filtering
- [ ] Implement before/after slider component
- [ ] Build about/team pages
- [ ] Create pricing pages

### Phase 3: Interactive Features (Weeks 5-6)
- [ ] Implement video player with custom controls
- [ ] Build contact form with validation
- [ ] Add booking/calendar integration
- [ ] Create lightbox for image galleries
- [ ] Implement smooth scroll and animations
- [ ] Add loading states and transitions

### Phase 4: Backend Integration (Weeks 7-8)
- [ ] Set up database schema
- [ ] Create API endpoints for contact forms
- [ ] Implement file upload system
- [ ] Set up email notification system
- [ ] Create admin panel for content management
- [ ] Integrate payment gateway (optional)

### Phase 5: Optimization & Launch (Weeks 9-10)
- [ ] Performance optimization (Lighthouse score 90+)
- [ ] SEO optimization (meta tags, structured data)
- [ ] Accessibility audit (WCAG 2.1 AA)
- [ ] Cross-browser testing
- [ ] Mobile responsiveness final check
- [ ] Set up analytics and monitoring
- [ ] Deploy to production
- [ ] Create documentation

### Phase 6: Post-Launch (Ongoing)
- [ ] A/B testing for CTAs
- [ ] Content updates and new portfolio items
- [ ] Blog integration for SEO
- [ ] Client portal development
- [ ] Social media integration
- [ ] Performance monitoring and improvements

---

## 🔍 SEO & Marketing Strategy

### On-Page SEO

#### Target Keywords
**Photography:**
- fotografija Beograd
- venčano fotografisanje
- fotografisanje događaja
- profesionalna fotografija
- portretna fotografija Beograd
- fotografija enterijera

**Video Production:**
- video produkcija Beograd
- snimanje reklama
- muzički spotovi
- dokumentarni filmovi
- korporativni video
- eventska videografija

#### Meta Tags Template
```html
<!-- Homepage -->
<title>Profesionalna Fotografija i Video Produkcija Beograd | [Company Name]</title>
<meta name="description" content="Profesionalne usluge fotografije i video produkcije u Beogradu. Venčanja, eventi, reklame, muzički spotovi. Dobitnici nagrade Zlatni Vitez. Od 80€.">

<!-- Photography Page -->
<title>Profesionalna Fotografija Beograd - Venčanja, Eventi, Portreti | [Company Name]</title>
<meta name="description" content="Profesionalno fotografisanje venčanja, događaja i portreta u Beogradu. Iskusni fotografi, moderna oprema, cene od 80€. Zakažite termin danas!">

<!-- Video Production Page -->
<title>Video Produkcija Beograd - Reklame, Spotovi, Dokumentarci | [Company Name]</title>
<meta name="description" content="Profesionalna video produkcija u Beogradu. Reklamni i muzički spotovi, dokumentarni filmovi. Nagrađivani reditelj. Portfolio sa Exit, Banca Intesa, Avon.">
```

#### Structured Data (JSON-LD)
```json
{
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "[Company Name]",
  "image": "[Logo URL]",
  "description": "Professional photography and video production services in Belgrade",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Jurija Gagarina 257",
    "addressLocality": "Belgrade",
    "postalCode": "11000",
    "addressCountry": "RS"
  },
  "telephone": "+381-65-301-0101",
  "email": "info@[domain].com",
  "priceRange": "€€",
  "openingHours": "Mo-Su 09:00-21:00",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "127"
  },
  "areaServed": {
    "@type": "City",
    "name": "Belgrade"
  }
}
```

### Content Marketing

1. **Blog Topics**
   - "10 Tips for Perfect Wedding Photos"
   - "How to Prepare for a Professional Photoshoot"
   - "Behind the Scenes: Creating a Commercial Video"
   - "Interior Photography: Showcasing Your Space"
   - "Choosing the Right Video Production Company"

2. **Social Media Strategy**
   - **Instagram**: Daily posts of work, behind-the-scenes, before/after
   - **Facebook**: Event coverage, client testimonials, longer posts
   - **YouTube**: Video portfolio, tutorials, client interviews
   - **LinkedIn**: Corporate video case studies, B2B content

3. **Email Marketing**
   - Welcome series for new subscribers
   - Monthly newsletter with latest work
   - Seasonal promotions (wedding season, holidays)
   - Educational content

---

## 📞 Contact & CTA Strategy

### Contact Information

**Primary Contacts:**
```
Photography Inquiries:
Email: uslugafotografa@gmail.com
Phone: +381 69 545 3366

Video Production Inquiries:
Email: videoproductionzahar@gmail.com
Phone: +381 65 301 0101

General Office:
Address: Jurija Gagarina 257, Belgrade, 11000, Serbia
```

### Call-to-Action Hierarchy

#### Primary CTAs
1. **Get a Quote** - Most prominent, appears in header
2. **Book a Consultation** - Secondary, appears in service sections
3. **View Portfolio** - Tertiary, for browsing visitors

#### Secondary CTAs
1. "Download Price List"
2. "Schedule a Call"
3. "Message on WhatsApp"
4. "Follow on Instagram"

### Contact Form Fields

**Quick Inquiry Form:**
```
- Name (required)
- Email (required)
- Phone (required)
- Service Type (dropdown: Photography/Video/Both)
- Event Date (date picker)
- Message (textarea)
- Budget Range (optional dropdown)
- How did you hear about us? (optional)
- [Submit Button: "Get Your Free Quote"]
```

**Detailed Booking Form:**
```
Personal Information:
- Full Name
- Email
- Phone
- Alternative Contact

Project Details:
- Service Needed (multi-select)
- Event/Project Date
- Location
- Duration/Hours Needed
- Number of People/Locations
- Special Requirements

Budget & Timeline:
- Budget Range
- Delivery Timeline
- Additional Services Needed

Attachments:
- Upload inspiration photos/videos
- Upload location photos

[Submit Button: "Submit Detailed Request"]
```

---

## 💻 Key Features Implementation

### 1. Before/After Image Slider

```typescript
// components/BeforeAfterSlider.tsx
import { useState } from 'react';

interface BeforeAfterProps {
  beforeImage: string;
  afterImage: string;
  category: string;
}

export default function BeforeAfterSlider({ beforeImage, afterImage, category }: BeforeAfterProps) {
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setSliderPosition(percent);
  };

  return (
    <div className="relative w-full h-96 overflow-hidden cursor-ew-resize" onMouseMove={handleMove}>
      {/* After Image (Background) */}
      <img src={afterImage} alt="After" className="absolute inset-0 w-full h-full object-cover" />
      
      {/* Before Image (Overlay) */}
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}>
        <img src={beforeImage} alt="Before" className="w-full h-full object-cover" />
      </div>
      
      {/* Slider Handle */}
      <div className="absolute top-0 bottom-0 w-1 bg-white" style={{ left: `${sliderPosition}%` }}>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
          </svg>
        </div>
      </div>
      
      {/* Labels */}
      <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-1 rounded text-sm">Before</div>
      <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1 rounded text-sm">After</div>
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/70 text-white px-3 py-1 rounded text-sm">
        {category}
      </div>
    </div>
  );
}
```

### 2. Portfolio Filter System

```typescript
// components/PortfolioFilter.tsx
import { useState } from 'react';

interface FilterProps {
  items: PortfolioItem[];
}

export default function PortfolioFilter({ items }: FilterProps) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeMediaType, setActiveMediaType] = useState('all');

  const categories = ['all', 'weddings', 'events', 'portraits', 'interiors', 'commercials', 'music-videos'];
  const mediaTypes = ['all', 'photo', 'video'];

  const filteredItems = items.filter(item => {
    const categoryMatch = activeFilter === 'all' || item.category === activeFilter;
    const mediaMatch = activeMediaType === 'all' || item.mediaType === activeMediaType;
    return categoryMatch && mediaMatch;
  });

  return (
    <div className="space-y-8">
      {/* Media Type Filter */}
      <div className="flex justify-center gap-4">
        {mediaTypes.map(type => (
          <button
            key={type}
            onClick={() => setActiveMediaType(type)}
            className={`px-6 py-3 rounded-full font-semibold transition ${
              activeMediaType === type
                ? 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {type === 'all' ? 'All Media' : type === 'photo' ? 'Photography' : 'Video Production'}
          </button>
        ))}
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-3">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setActiveFilter(category)}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              activeFilter === category
                ? 'bg-black text-white'
                : 'bg-white border border-gray-300 text-gray-700 hover:border-black'
            }`}
          >
            {category.charAt(0).toUpperCase() + category.slice(1).replace('-', ' ')}
          </button>
        ))}
      </div>

      {/* Portfolio Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map(item => (
          <PortfolioCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
```

### 3. Video Showreel Component

```typescript
// components/VideoShowreel.tsx
import { useState, useRef } from 'react';

export default function VideoShowreel() {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <section className="relative w-full h-screen bg-black">
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        poster="/images/video-poster.jpg"
        loop
        playsInline
      >
        <source src="/videos/showreel.mp4" type="video/mp4" />
      </video>
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/50" />
      
      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
        <h2 className="text-5xl md:text-7xl font-bold mb-4 text-center">Award-Winning Production</h2>
        <p className="text-xl md:text-2xl mb-8 text-center max-w-2xl">
          Creating visual stories that captivate and inspire
        </p>
        
        {/* Play Button */}
        <button
          onClick={togglePlay}
          className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm border-2 border-white flex items-center justify-center hover:bg-white/30 transition group"
        >
          {isPlaying ? (
            <svg className="w-10 h-10" fill="white" viewBox="0 0 24 24">
              <rect x="6" y="4" width="4" height="16" />
              <rect x="14" y="4" width="4" height="16" />
            </svg>
          ) : (
            <svg className="w-10 h-10 ml-1" fill="white" viewBox="0 0 24 24">
              <polygon points="5,3 19,12 5,21" />
            </svg>
          )}
        </button>
      </div>
    </section>
  );
}
```

### 4. Booking Calendar Integration

```typescript
// components/BookingCalendar.tsx
import { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

export default function BookingCalendar() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string>('');
  
  const availableTimes = [
    '09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00'
  ];

  // Mock booked dates - replace with actual API call
  const bookedDates = [
    new Date(2025, 10, 25),
    new Date(2025, 10, 28),
  ];

  const isDateBooked = (date: Date) => {
    return bookedDates.some(bookedDate => 
      bookedDate.toDateString() === date.toDateString()
    );
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h3 className="text-2xl font-bold mb-6">Select Your Date & Time</h3>
      
      <div className="grid md:grid-cols-2 gap-8">
        {/* Calendar */}
        <div>
          <Calendar
            onChange={setSelectedDate}
            value={selectedDate}
            minDate={new Date()}
            tileDisabled={({ date }) => isDateBooked(date)}
            className="rounded-lg shadow-lg border-0"
          />
          <p className="text-sm text-gray-600 mt-4">
            * Red dates are already booked
          </p>
        </div>
        
        {/* Time Slots */}
        <div>
          {selectedDate && (
            <>
              <h4 className="font-semibold mb-4">
                Available Times for {selectedDate.toLocaleDateString()}
              </h4>
              <div className="grid grid-cols-3 gap-3">
                {availableTimes.map(time => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`py-3 px-4 rounded-lg font-medium transition ${
                      selectedTime === time
                        ? 'bg-yellow-500 text-white'
                        : 'bg-gray-100 hover:bg-gray-200'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
              
              {selectedTime && (
                <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="font-semibold text-green-800">
                    Selected: {selectedDate.toLocaleDateString()} at {selectedTime}
                  </p>
                  <button className="mt-4 w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition">
                    Confirm Booking
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
```

---

## 📱 Mobile Optimization

### Responsive Breakpoints

```css
/* Tailwind default breakpoints */
sm: 640px   /* Mobile landscape */
md: 768px   /* Tablet portrait */
lg: 1024px  /* Tablet landscape / Small desktop */
xl: 1280px  /* Desktop */
2xl: 1536px /* Large desktop */
```

### Mobile-First Considerations

1. **Navigation**: Hamburger menu with smooth slide-in drawer
2. **Images**: Progressive loading, WebP with fallbacks
3. **Videos**: Autoplay disabled on mobile, show play button
4. **Forms**: Large touch targets (min 44x44px)
5. **Gallery**: Swipeable on touch devices
6. **Contact**: Click-to-call and click-to-email buttons
7. **Loading**: Skeleton screens for better perceived performance

---

## 🔒 Performance Optimization

### Image Optimization Strategy

```javascript
// next.config.js
module.exports = {
  images: {
    domains: ['d1yi5a1fqtvlm5.cloudfront.net', 'd21g1a8iu2rq9p.cloudfront.net'],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
  },
}
```

### Performance Targets

- **First Contentful Paint (FCP)**: < 1.8s
- **Largest Contentful Paint (LCP)**: < 2.5s
- **Time to Interactive (TTI)**: < 3.8s
- **Cumulative Layout Shift (CLS)**: < 0.1
- **First Input Delay (FID)**: < 100ms
- **Lighthouse Score**: 90+ (all categories)

### Optimization Techniques

1. **Code Splitting**: Dynamic imports for heavy components
2. **Lazy Loading**: Images and videos below the fold
3. **Prefetching**: Critical pages and assets
4. **Caching**: Aggressive CDN caching for static assets
5. **Minification**: CSS, JS, and HTML
6. **Compression**: Gzip/Brotli for text assets
7. **Font Optimization**: Font subsetting and preloading
8. **Third-party Scripts**: Async/defer loading

---

## 📊 Analytics & Tracking

### Events to Track

**User Journey:**
- Page views
- Service page visits
- Portfolio item views
- Video plays
- Before/after slider interactions

**Conversions:**
- Contact form submissions
- Phone number clicks
- Email clicks
- Quote requests
- Booking calendar interactions

**Engagement:**
- Time on page
- Scroll depth
- Social media clicks
- Portfolio filter usage

### Implementation

```javascript
// lib/analytics.ts
export const trackEvent = (eventName: string, eventData?: object) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, eventData);
  }
};

// Usage examples:
trackEvent('contact_form_submit', { service_type: 'photography' });
trackEvent('video_play', { video_title: 'Commercial Showreel' });
trackEvent('portfolio_filter', { category: 'weddings', media_type: 'photo' });
```

---

## 🚢 Deployment Checklist

### Pre-Launch

- [ ] All pages responsive and tested on devices
- [ ] All forms tested and working
- [ ] Email notifications configured
- [ ] All images optimized (WebP/AVIF)
- [ ] Videos compressed and hosted on CDN
- [ ] SSL certificate installed
- [ ] 404 and error pages created
- [ ] Favicon and social share images added
- [ ] robots.txt and sitemap.xml configured
- [ ] Google Analytics installed
- [ ] Google Search Console verified
- [ ] Privacy policy and terms of service added
- [ ] Cookie consent banner (if needed)
- [ ] Performance testing completed
- [ ] Security headers configured
- [ ] Backup system in place

### Post-Launch

- [ ] Submit sitemap to search engines
- [ ] Set up Google My Business
- [ ] Create social media accounts
- [ ] Monitor error logs
- [ ] Track conversion rates
- [ ] Gather initial user feedback
- [ ] Schedule regular content updates
- [ ] Set up automated backups
- [ ] Plan A/B tests for optimization

---

## 📞 Support & Maintenance

### Regular Maintenance Tasks

**Daily:**
- Monitor contact form submissions
- Check website uptime
- Review error logs

**Weekly:**
- Update portfolio with new work
- Check and respond to reviews
- Social media content posting
- Performance monitoring

**Monthly:**
- Content updates and blog posts
- SEO ranking analysis
- Analytics review and reporting
- Security updates and patches
- Backup verification

**Quarterly:**
- A/B testing review and implementation
- User experience improvements
- Feature additions based on feedback
- Competitor analysis
- Marketing strategy review

---

## 🎯 Success Metrics

### Key Performance Indicators (KPIs)

**Traffic Metrics:**
- Monthly unique visitors
- Page views per session
- Average session duration
- Bounce rate (target: < 50%)

**Conversion Metrics:**
- Contact form conversion rate (target: > 2%)
- Phone call click-through rate
- Quote request rate
- Booking calendar usage

**Business Metrics:**
- Leads generated per month
- Lead-to-customer conversion rate
- Average project value
- Customer lifetime value

**SEO Metrics:**
- Organic search traffic growth
- Keyword rankings
- Domain authority
- Backlinks acquired

---

## 📝 Content Update Guidelines

### Adding New Portfolio Items

**Photography:**
```markdown
1. Prepare images (min 2000px wide, WebP format)
2. Create before/after pairs if applicable
3. Write compelling description (50-100 words)
4. Tag with appropriate categories
5. Add client testimonial if available
6. Update relevant service page
```

**Video:**
```markdown
1. Upload video to hosting platform (Vimeo Pro recommended)
2. Create thumbnail image (1920x1080)
3. Add project details (client, duration, deliverables)
4. Write case study or behind-the-scenes content
5. Link related projects
6. Update showreel if exceptional work
```

---

## 🤝 Client Onboarding Process

### Photography Clients

1. **Initial Inquiry** → Response within 2 hours
2. **Consultation Call** → Discuss needs, show portfolio
3. **Custom Quote** → Detailed breakdown of services
4. **Contract & Deposit** → 30% deposit to secure date
5. **Pre-Shoot Planning** → Location scout, timeline, shot list
6. **Photo Session** → Professional execution
7. **Editing & Selection** → Client selects favorites
8. **Final Delivery** → Online gallery + USB drive
9. **Follow-up** → Request review, referral bonus offer

### Video Production Clients

1. **Initial Meeting** → Understand goals and vision
2. **Concept Development** → Creative brief and mood boards
3. **Proposal & Quote** → Detailed production plan
4. **Contract & Schedule** → 40% deposit, shooting dates
5. **Pre-Production** → Scripting, storyboarding, casting
6. **Production** → Filming with professional crew
7. **Post-Production** → Editing, color grading, sound
8. **Review & Revisions** → Up to 2 revision rounds
9. **Final Delivery** → Multiple formats, raw footage
10. **Project Wrap** → Testimonial request, future projects

---

## 💡 Future Enhancements

### Phase 2 Features (6-12 months)

- [ ] Client portal for viewing/downloading files
- [ ] Online payment integration
- [ ] Live chat support
- [ ] Blog with SEO-optimized articles
- [ ] Client testimonial video gallery
- [ ] Interactive 360° virtual tours for interiors
- [ ] AI-powered image tagging and search
- [ ] Mobile app for faster communication
- [ ] Automated booking and calendar sync
- [ ] CRM integration for lead management

### Phase 3 Features (12-24 months)

- [ ] E-commerce for print sales
- [ ] Subscription service for businesses
- [ ] Virtual consultation via video call
- [ ] AR preview for interior photography placement
- [ ] Affiliate/referral program
- [ ] Multi-language support (English, German)
- [ ] Advanced analytics dashboard
- [ ] White-label service for agencies
- [ ] Integration with wedding planning platforms
- [ ] Real-time project tracking for clients

---

## 📚 Resources & Documentation

### Development Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion API](https://www.framer.com/motion/)
- [React Best Practices](https://react.dev/learn)

### Design Resources

- [Unsplash](https://unsplash.com/) - Stock photos
- [Pexels](https://www.pexels.com/) - Free videos
- [Figma Community](https://www.figma.com/community) - Design templates
- [Google Fonts](https://fonts.google.com/) - Web fonts

### Marketing Resources

- [Google Analytics Academy](https://analytics.google.com/analytics/academy/)
- [SEMrush Academy](https://www.semrush.com/academy/)
- [HubSpot Marketing](https://academy.hubspot.com/)

---

## 📄 License & Credits

### Image & Video Rights

All portfolio images and videos remain the intellectual property of the respective photographers/videographers. Client work may only be used in portfolio with explicit written permission.

### Third-Party Assets

- Icons: [Lucide Icons](https://lucide.dev/) (ISC License)
- Fonts: Google Fonts (Open Font License)
- UI Components: [shadcn/ui](https://ui.shadcn.com/) (MIT License)

---

## ✅ Final Notes

This implementation guide provides a comprehensive roadmap for building a professional photo and video production platform. The combined strengths of both services create a powerful offering:

**From Photography Service:**
- Strong local SEO presence
- Wedding and event expertise
- Before/after presentation
- Accessible pricing structure

**From Video Production:**
- Award-winning credibility
- High-profile client portfolio
- Professional director profile
- Diverse service offerings

**Combined Value Proposition:**
"Complete visual storytelling solutions - from capturing your moment to producing your message. One team, one vision, exceptional results."

Remember to:
- Maintain consistent branding across all touchpoints
- Keep portfolio updated with best recent work
- Respond to inquiries within 2 hours during business hours
- Collect and showcase client testimonials
- Monitor and optimize based on analytics data
- Stay current with photography and videography trends

**Success is built on**: Quality work + Professional service + Effective marketing + Continuous improvement

---

**Document Version:** 1.0  
**Last Updated:** November 22, 2025  
**Contact for Questions:** [Your Email]

---

*This guide should be treated as a living document and updated as the platform evolves and new features are added.*