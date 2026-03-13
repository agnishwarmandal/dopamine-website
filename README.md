# Dopamine Tutorials Website

A highly advanced, visually appealing website for "Dopamine Tutorials" - a PCMB coaching center for Classes 9th & 10th and foundation courses for JEE & NEET exams.

## 🚀 Features

- **3D Scroll-Based Animations** - Interactive Three.js/React Three Fiber components
- **GSAP ScrollTrigger** - Smooth scroll-based animations
- **Framer Motion** - Page transitions and micro-interactions
- **Multi-Step Registration Form** - With Google Sheets integration
- **Admin Panel** - Complete content management system
- **Responsive Design** - Mobile-first approach with TailwindCSS
- **Brand Colors** - Deep Purple, Vibrant Magenta, Electric Blue, Golden Yellow

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with TypeScript
- **Styling**: TailwindCSS with custom brand colors
- **UI Components**: shadcn/ui + Radix UI primitives
- **3D Graphics**: Three.js + React Three Fiber + Drei
- **Animations**: GSAP ScrollTrigger + Framer Motion
- **Form Validation**: React Hook Form + Zod
- **Icons**: Lucide React

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home page
│   ├── about/             # About page
│   ├── courses/           # Courses page
│   ├── faculty/           # Faculty page
│   ├── contact/           # Contact page
│   ├── register/          # Registration form
│   └── admin/             # Admin panel
│       ├── page.tsx       # Dashboard
│       ├── registrations/ # Registration management
│       ├── courses/       # Course management
│       └── settings/      # Settings
├── components/
│   ├── ui/                # Reusable UI components
│   ├── layout/            # Layout components (Nav, Footer)
│   ├── sections/          # Page sections
│   └── 3d/                # Three.js components
└── lib/
    ├── utils.ts           # Utility functions
    └── google-sheets.ts   # Google Sheets integration
```

## 🎨 Brand Colors

| Color | Hex | Usage |
|-------|-----|-------|
| Deep Purple | `#1A0A2E` | Background, primary |
| Vibrant Magenta | `#E91E8C` | Accents, CTAs |
| Electric Blue | `#4A90D9` | Highlights, links |
| Golden Yellow | `#FFD93D` | Badges, highlights |
| Lavender | `#B8A9C6` | Text, secondary |

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Copy `.env.example` to `.env.local` and fill in your values:

```env
# Google Sheets Integration
NEXT_PUBLIC_GOOGLE_SCRIPT_URL=your_google_script_url

# Admin Authentication (optional - Supabase)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📊 Google Sheets Integration

### Setup Steps:

1. Create a Google Sheet with columns:
   - Timestamp
   - Student Name
   - Parent Name
   - Email
   - Phone
   - Class
   - Board
   - Course
   - Message

2. Create a Google Apps Script:
```javascript
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = JSON.parse(e.postData.contents);
  
  sheet.appendRow([
    data.timestamp,
    data.studentName,
    data.parentName,
    data.email,
    data.phone,
    data.class,
    data.board,
    data.course,
    data.message
  ]);
  
  return ContentService.createTextOutput(JSON.stringify({success: true}))
    .setMimeType(ContentService.MimeType.JSON);
}
```

3. Deploy as Web App and copy the URL to `.env.local`

## 📱 Contact Information

- **Phone**: +91-9062909757, +91-9007824313
- **WhatsApp**: +91-9062909757
- **Email**: info@dopaminetutorials.com

## 📝 License

© 2025 Dopamine Tutorials. All rights reserved.
