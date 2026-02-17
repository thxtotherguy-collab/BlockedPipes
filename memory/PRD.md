# Blocked Pipes - Product Requirements Document

## Original Problem Statement
Build a multi-page SEO-optimized website for Blocked Pipes plumbing company to improve local SEO rankings in Johannesburg, South Africa. The website structure must align with Google Business Profile optimization.

**Key Requirements:**
- Multi-page SEO website targeting "Plumbing Johannesburg" keywords
- 10-section homepage layout (Hero, Service Highlights, Why Choose Us, Service Areas, etc.)
- 11 individual SEO-optimized service pages
- Support pages: About, Contact, Reviews
- Blog section with 5 SEO-focused starter articles
- Local Business schema implementation
- Consistent NAP (Name, Address, Phone) formatting
- Mobile-first design with sticky Call and WhatsApp CTAs
- Contact: +27 68 377 3507, info@blockedpipes.co.za, 47 Outspan Rd, Morningside, Sandton, 2057

## User Personas
1. **Emergency Customer**: Homeowner with urgent plumbing issue needing immediate service
2. **Preventive Maintenance Customer**: Property manager scheduling regular drain maintenance
3. **New Construction Client**: Builder requiring complete drain/water system installation

## Core Requirements (Static)

### Design Elements
- Color Scheme: Vibrant Red (#dc2626) and Black (#000000)
- Typography: Bold, modern, professional
- Style: Minimalist with strong visual hierarchy
- Responsive design for all devices

### Page Sections
1. **Header** (Fixed/Sticky)
   - Custom Blocked Pipes logo
   - Company name and slogan
   - Phone number with click-to-call
   - Book Now CTA button

2. **Hero Section**
   - Professional plumbing background image
   - Bold headline: "Expert Drain & Plumbing Solutions"
   - Compelling subheadline
   - 24/7 Emergency Service badge
   - Dual CTAs: "Get Instant Quote" and "Call Now"
   - Stats bar (24/7 Available, Certified Experts, 5000+ Jobs)

3. **Quick Contact Bar**
   - Emergency service message
   - Phone and WhatsApp buttons

4. **Services Section**
   - 6 service cards: Drain Jetting, Drain Maintenance, System Installation, Emergency Repairs, CCTV Inspections, Pipe Repairs
   - Icons and descriptions
   - Hover effects

5. **Why Choose Us Section**
   - Key benefits list with checkmarks
   - Professional service image

6. **Testimonials**
   - 3 customer testimonials with ratings

7. **Service Areas Map**
   - List of 8 service areas with map pin icons
   - Grid layout

8. **Booking Form**
   - Name, Phone, Email, Address
   - Service dropdown
   - Additional details textarea
   - Submit button
   - "We'll call you back within 15 minutes" message

9. **Footer**
   - Logo with company info
   - Quick links
   - Contact details

## What's Been Implemented

### ✅ Phase 1: Multi-Page SEO Website (Completed - December 12, 2024)

**Core Pages:**
- SEO-optimized homepage with 10-section layout
- 11 individual service pages with unique content
- About, Contact, Reviews pages
- Complete blog section with 5 SEO articles

**Service Pages (All 11):**
1. `/services/blocked-drains` - Blocked Drains
2. `/services/drain-jetting` - Drain Jetting
3. `/services/emergency-plumbing` - Emergency Plumbing
4. `/services/leak-repairs` - Leak Repairs
5. `/services/burst-pipes` - Burst Pipes
6. `/services/geyser-repairs` - Geyser Repairs
7. `/services/toilet-repairs` - Toilet Repairs
8. `/services/tap-repairs` - Tap Repairs
9. `/services/bathroom-plumbing` - Bathroom Plumbing
10. `/services/kitchen-plumbing` - Kitchen Plumbing
11. `/services/commercial-plumbing` - Commercial Plumbing

**Blog Section (5 Articles):**
1. `/blog/unblock-drain-johannesburg` - How to Unblock a Drain (DIY Tips)
2. `/blog/burst-pipe-signs` - 5 Warning Signs of a Burst Pipe
3. `/blog/causes-of-blocked-drains-johannesburg` - Top 7 Causes of Blocked Drains
4. `/blog/drain-jetting-vs-snaking` - Drain Jetting vs Snaking Comparison
5. `/blog/plumber-cost-johannesburg` - Plumber Cost Guide 2024

**Components:**
- `Navigation.jsx` - Header with services dropdown, blog link
- `Footer.jsx` - SEO-friendly footer with internal links
- `StickyCTA.jsx` - Mobile-friendly call/WhatsApp buttons

**Features:**
- Auto-playing image carousels (Hero, Why Choose Us)
- Responsive mobile-first design
- Click-to-call and WhatsApp integration
- Internal linking structure for SEO
- data-testid attributes for testing

### ✅ Phase 2: Technical SEO (Completed - December 12, 2024)

**Implemented in index.html:**
- Local Business Schema (JSON-LD) with:
  - Business type: Plumber
  - NAP (Name, Address, Phone)
  - Service areas (12 Johannesburg suburbs)
  - Opening hours (24/7)
  - Service catalog
- Open Graph meta tags for social sharing
- Twitter Card meta tags
- Geo tags for local SEO
- Keyword-optimized meta description
- SEO-friendly page title

---

## Prioritized Backlog

### ✅ P0 Features - COMPLETED
1. **Backend Contact Form** ✅
   - FastAPI endpoint: POST `/api/bookings`
   - MongoDB storage for form submissions
   - Full CRUD API (GET, POST, PATCH, DELETE)
   - Form validation (name, phone required)
   - Success/error handling with toast notifications

### P1 Features (Medium Priority)
1. **Admin Dashboard**
   - View all booking submissions
   - Mark bookings as pending/confirmed/completed
   - Filter by date, service type

2. **Email Notifications**
   - Send email to admin on new booking
   - Send confirmation email to customer

3. **Google Reviews Integration**
   - Display real customer testimonials dynamically
   - Google Places API integration

4. **Interactive Service Areas Map**
   - Google Maps integration
   - Service area checker by suburb

### P2 Features (Nice to Have - Future)
1. Real-time booking system with calendar
2. Before/After photo gallery
3. Live chat integration
4. SMS notifications
5. Multi-language support (Afrikaans)

---

## Technical Stack
- **Frontend**: React 19, TailwindCSS, Shadcn UI
- **UI Components**: embla-carousel-react, embla-carousel-autoplay
- **Routing**: react-router-dom
- **Icons**: Lucide React
- **Backend**: FastAPI (Python)
- **Database**: MongoDB

## API Endpoints
- `GET /api/` - API health check
- `POST /api/bookings` - Create new booking
- `GET /api/bookings` - List all bookings (filter by status)
- `GET /api/bookings/{id}` - Get specific booking
- `PATCH /api/bookings/{id}` - Update booking status
- `DELETE /api/bookings/{id}` - Delete booking

## File Structure
```
/app/frontend/src/
├── App.js              # Routes for all pages
├── components/
│   ├── Navigation.jsx
│   ├── Footer.jsx
│   └── StickyCTA.jsx
├── pages/
│   ├── HomePage.jsx
│   ├── AboutPage.jsx
│   ├── ContactPage.jsx
│   ├── ReviewsPage.jsx
│   ├── BlogPage.jsx
│   ├── services/ (11 pages)
│   └── blog/ (5 articles)
```

---

#### POST /api/bookings
**Request:**
```json
{
  "name": "string (required)",
  "phone": "string (required)",
  "email": "string (optional)",
  "address": "string (optional)",
  "service": "string (required)",
  "message": "string (optional)"
}
```

**Response:**
```json
{
  "id": "string",
  "name": "string",
  "phone": "string",
  "email": "string",
  "address": "string",
  "service": "string",
  "message": "string",
  "timestamp": "ISO datetime",
  "status": "pending"
}
```

#### GET /api/bookings
**Response:**
```json
{
  "bookings": [
    {
      "id": "string",
      "name": "string",
      "phone": "string",
      "email": "string",
      "address": "string",
      "service": "string",
      "message": "string",
      "timestamp": "ISO datetime",
      "status": "string"
    }
  ]
}
```

---

## Technical Stack
- **Frontend**: React 19, TailwindCSS, Shadcn UI Components
- **Backend**: FastAPI (Python)
- **Database**: MongoDB
- **State Management**: React Hooks
- **Routing**: React Router DOM
- **Notifications**: Sonner (Toast)
- **Icons**: Lucide React

## Success Metrics
- Page load time < 3 seconds
- Mobile responsive on all devices
- Form submission success rate > 95%
- 15-minute response time commitment met
- Conversion rate tracking (visitors to bookings)
