# ClipForge 🎬

> AI-powered video repurposing tool. Turn long videos into viral short clips for TikTok, Reels & Shorts.

## Overview

ClipForge helps content creators, podcasters, and businesses automatically extract the most engaging moments from their long-form videos. Using OpenAI's Whisper for transcription and GPT-4o for viral moment detection, ClipForge generates ready-to-post short clips with captions and hashtags.

**Target:** Content creators, podcasters, agencies, course creators
**Pricing:** $29/mo Starter · $79/mo Pro · $199/mo Agency
**$100K ARR Path:** 106 Pro subscribers or 278 Starter subscribers

## Features

- 🎥 Upload video or audio (MP4, MOV, MP3, M4A)
- 🤖 AI transcription via OpenAI Whisper
- ✨ Viral moment detection with GPT-4o
- 📝 Auto-generated captions per clip
- #️⃣ Platform-specific hashtags
- 📱 Exports for TikTok, Reels & Shorts
- 💳 Stripe subscription billing
- 🔐 Supabase auth (email + Google)

## Tech Stack

- **Frontend:** React Native + Expo (Web + iOS + Android)
- **Styling:** NativeWind (Tailwind for React Native)
- **State:** Zustand + TanStack Query
- **Backend:** Supabase (PostgreSQL + Auth + Storage + Edge Functions)
- **AI:** OpenAI GPT-4o + Whisper
- **Payments:** Stripe
- **Deployment:** Vercel (web) + Expo EAS (mobile)

## Project Structure

```
clipforge-app/
├── app/                    # Expo Router screens
│   ├── _layout.tsx         # Root layout
│   ├── index.tsx           # Auth redirect
│   ├── onboarding/         # Onboarding flow
│   ├── auth/               # Login + Signup
│   └── (tabs)/             # Main app tabs
│       ├── index.tsx       # Dashboard
│       ├── upload.tsx      # Video upload
│       ├── clips.tsx       # My clips
│       └── billing.tsx     # Subscription management
├── components/
│   ├── ui/                 # Shared UI components
│   └── clips/              # Clip-specific components
├── hooks/
│   ├── useAuth.ts          # Authentication hook
│   └── useClips.ts         # Video/clips data hooks
├── services/
│   ├── supabase.ts         # Supabase client
│   ├── openai.ts           # OpenAI API (transcription + analysis)
│   └── stripe.ts           # Stripe integration
├── database/
│   └── schema.sql          # Supabase schema + RLS policies
└── docs/                   # Architecture docs
```

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

```bash
cp .env.example .env
```

Fill in:
- `EXPO_PUBLIC_SUPABASE_URL` — from Supabase project settings
- `EXPO_PUBLIC_SUPABASE_ANON_KEY` — from Supabase project settings
- `EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY` — from Stripe dashboard
- `EXPO_PUBLIC_OPENAI_API_KEY` — from OpenAI platform

### 3. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Run the schema: paste `database/schema.sql` into the Supabase SQL editor
3. Enable Google OAuth in Supabase Auth settings
4. Create a `videos` storage bucket (public read, authenticated write)

### 4. Set Up Stripe

1. Create products and prices in Stripe dashboard
2. Update `priceId` values in `services/stripe.ts`
3. Create webhook endpoint for subscription events
4. Deploy Edge Functions in `supabase/functions/`

### 5. Run Locally

```bash
npx expo start
```

- Press `w` for web
- Press `i` for iOS simulator
- Press `a` for Android emulator
- Scan QR code with Expo Go app

## Supabase Edge Functions

Deploy these serverless functions:

```bash
supabase functions deploy create-checkout
supabase functions deploy cancel-subscription
supabase functions deploy stripe-webhook
supabase functions deploy process-video
```

## Deployment

### Web (Vercel)

```bash
npm run build:web
vercel deploy --prod
```

### Mobile (Expo EAS)

```bash
npm install -g eas-cli
eas build --platform all
eas submit --platform all
```

## Monetization

| Plan | Price | Features |
|------|-------|---------|
| Free | $0 | 30 min video/month, 3 clips |
| Starter | $29/mo | 5h video/month, 10 clips/video |
| Pro | $79/mo | Unlimited, translations, custom branding |
| Agency | $199/mo | 10 seats, white-label, bulk processing |

## Roadmap

- [ ] v1.0 — Core upload + AI clip detection
- [ ] v1.1 — In-browser clip editor with captions overlay
- [ ] v1.2 — Direct publish to TikTok/Instagram API
- [ ] v1.3 — Batch processing for agencies
- [ ] v2.0 — B-roll suggestions + AI voiceover
- [ ] v2.1 — Team collaboration features

## Growth Strategy

**Target communities:** r/podcasting, r/content_marketing, r/videography, Twitter/X creator community, IndieHackers

**Launch plan:**
1. ProductHunt launch
2. Twitter/X creator outreach
3. Podcast newsletter sponsorships
4. YouTube tutorial content

**SEO keywords:** video repurposing tool, podcast to short clips, AI video clips, TikTok clip maker, auto-generate reels
