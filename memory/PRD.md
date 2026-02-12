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
- Contact: +27 82 412 0035, info@blockedpipes.co.za, 47 Outspan Rd, Morningside, Sandton, 2057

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

## What's Been Implemented (December 11, 2024)

### ✅ Phase 1: Frontend with Mock Data (Completed)

**Files Created:**
- `/app/frontend/src/pages/Home.jsx` - Main landing page component
- `/app/frontend/src/utils/mock.js` - Mock booking data storage using localStorage
- Updated `/app/frontend/src/App.js` - Routing and Toaster integration
- Updated `/app/frontend/src/App.css` - Custom animations and interactions

**Features Implemented:**
1. **Complete Landing Page UI**
   - All sections designed and implemented
   - Custom Blocked Pipes logo integrated in header and footer
   - Red and black color scheme throughout
   - Professional plumbing images from Unsplash
   - Smooth scroll behavior
   - Hover animations and transitions

2. **Interactive Booking Form (Frontend Only)**
   - Form validation
   - Mock data saved to localStorage
   - Toast notifications on submission
   - Form reset after submission
   - Service dropdown with 6 options

3. **Click-to-Call Functionality**
   - Phone: +1 (234) 567-890 (tel: link)
   - WhatsApp button (opens WhatsApp)

4. **Responsive Design**
   - Mobile-first approach
   - Breakpoints for tablet and desktop
   - Optimized layout for all screen sizes

**Current State:**
- Frontend is fully functional with mock data
- Forms work and save to browser localStorage
- All interactions and animations working
- Professional, conversion-optimized design

**Mock Data Note:**
Currently, booking submissions are stored in browser localStorage. No backend integration yet.

---

## Prioritized Backlog

### P0 Features (Must Have - Next Phase)

#### Backend Development
1. **MongoDB Models**
   - Booking model with fields: name, phone, email, address, service, message, timestamp, status
   - Service areas model (optional)

2. **FastAPI Endpoints**
   - POST `/api/bookings` - Create new booking
   - GET `/api/bookings` - List all bookings (admin)
   - GET `/api/bookings/:id` - Get booking by ID
   - PATCH `/api/bookings/:id` - Update booking status

3. **Frontend-Backend Integration**
   - Replace mock.js with actual API calls
   - Error handling for API failures
   - Loading states during submission
   - Success/error notifications

4. **Email Notifications (Optional Enhancement)**
   - Send confirmation email to customer
   - Notify admin of new booking

### P1 Features (Should Have)

1. **Admin Dashboard**
   - View all bookings
   - Update booking status (pending/confirmed/completed)
   - Filter by date, service type
   - Contact customer

2. **Enhanced Service Areas**
   - Interactive map integration (Google Maps)
   - Service area checker by address/zip code

3. **Pricing Information**
   - Service pricing table
   - Quote calculator

### P2 Features (Nice to Have)

1. **Multi-language Support**
2. **Live Chat Integration**
3. **Blog/Resources Section**
4. **Before/After Photo Gallery**
5. **Customer Reviews Management System**
6. **SMS Notifications**
7. **Calendar Integration for Scheduling**

---

## Next Tasks

### Immediate (Current Session)
✅ Frontend with mock data completed
✅ Custom logo integrated
✅ Screenshots verified
- Create backend API
- Integrate frontend with backend
- Test end-to-end booking flow

### API Contracts (To Be Implemented)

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
