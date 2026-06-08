# RingFuel Brand Guidelines

## Brand Position

RingFuel is the voice revenue operating system for performance agencies, brands, and lead networks. The brand should feel fast, technical, precise, and commercially serious. It should signal that calls are not just tracked; they are routed, enriched, automated, monetized, and optimized.

Primary message:

> The ultimate voice infrastructure and lead-to-call automation platform.

Short positioning line:

> AI-powered voice infrastructure built to turn every lead into the highest-value conversation.

## Audience

Primary users:

- Performance marketing agencies
- Pay-per-call networks
- Lead generation operators
- Enterprise brands with inbound call revenue
- Call buyers and seller marketplaces

Their priorities:

- More qualified calls
- Faster routing decisions
- Better buyer yield
- Lower wasted spend
- Clear attribution
- Reliable telephony infrastructure
- Compliance-aware automation
- Integrations with existing marketing and sales systems

## Visual Direction

The image assets establish a dark, high-energy technology identity. The mark combines a bold white letterform, electric blue infrastructure cues, and orange flame/fuel accents. The full wordmark is strong, angular, and wide, which supports a confident B2B platform look.

Use the brand in a modern infrastructure style:

- Dark primary surfaces
- White and cool-gray typography
- Electric blue for platform, data, routing, and intelligence
- Orange for fuel, urgency, conversion, and calls in motion
- Clean dashboard-like UI visuals
- Thin technical lines, routing paths, waveform traces, node maps, and call-flow diagrams

Avoid:

- Casual startup illustration
- Soft pastel palettes
- Overly playful language
- Generic phone stock photography
- Dense walls of copy
- Crypto/gaming-style neon excess

## Logo Usage

Available assets:

- `images/rf1.png`: compact white/orange wordmark on black
- `images/rf2.png`: wordmark variations across dark, light, navy, and gray backgrounds
- `images/rf4.png`: large icon mark with fuel nozzle, flame, and blue infrastructure form
- `images/rf5.png`: large icon mark with phone handset, flame, and blue infrastructure form

Recommended usage:

- Use the horizontal wordmark for website navigation and footer.
- Use the icon mark in the hero visual, favicon, social avatar, app icon, and presentation covers.
- Prefer dark-background logo versions for the landing page.
- Maintain generous clear space around the logo equal to at least the height of the "R" in the wordmark.
- Do not place the logo over busy imagery.
- Do not add shadows, outlines, or extra gradients to the wordmark.

## Color System

Primary palette:

- Night Black: `#030406` - primary background
- Deep Navy: `#080E21` - alternate dark section background
- Signal White: `#F7F8FA` - primary text and logo white
- Steel Gray: `#A8B0BE` - secondary text
- Electric Blue: `#147DF5` - primary action and product UI
- Cyan Blue: `#28C9F4` - data highlights and glow accents
- Fuel Orange: `#FF7A00` - CTA accent and conversion moments
- Flame Red: `#FF2E00` - urgency, alerts, and routing heat

Recommended gradients:

- Blue Route: `linear-gradient(135deg, #28C9F4 0%, #147DF5 55%, #1742D7 100%)`
- Fuel Flame: `linear-gradient(135deg, #FFE033 0%, #FF8A00 45%, #FF2E00 100%)`
- Dark Field: `linear-gradient(180deg, #080E21 0%, #030406 100%)`

Usage balance:

- 70% dark neutral
- 15% white/gray text
- 10% electric/cyan blue
- 5% orange/flame accent

## Typography

Recommended production stack:

- Headings: `Sora`, `Space Grotesk`, or `Geist`
- Body: `Inter`, `Geist`, or system sans-serif
- Numeric/data labels: `IBM Plex Mono` or `JetBrains Mono`

Style:

- Headlines should be compact, confident, and technical.
- Body copy should be clear and buyer-oriented.
- Use short uppercase eyebrow labels sparingly for sections like `AI ROUTING`, `VOICE AUTOMATION`, and `DATA INTELLIGENCE`.
- Avoid exaggerated letter spacing. Keep text tight and readable.

## Voice And Messaging

Tone:

- Confident
- Direct
- Technical without being cold
- ROI-driven
- Infrastructure-grade

Words to use:

- route
- convert
- enrich
- automate
- optimize
- attribute
- qualify
- monetize
- orchestrate
- intelligence
- infrastructure

Words to avoid:

- revolutionary
- magic
- effortless unless describing setup
- best-in-class unless supported
- AI-powered everywhere; use AI only where it explains a real benefit

Example headline options:

- Voice Infrastructure Built for Revenue Teams
- Turn Every Lead Into the Right Call
- Route, Enrich, and Automate High-Intent Conversations
- The Voice Revenue OS for Performance Marketing

Example supporting copy:

RingFuel combines call tracking, AI routing, lead-to-call automation, and consumer intelligence in one operating layer for agencies, brands, and networks that need every call to convert at maximum value.

Primary CTA:

- Contact for more info
- Link target: `mailto:sales@ringfuel.io`

## Landing Page Direction

Page goal:

Generate qualified sales conversations while establishing RingFuel as a serious next-generation alternative to call tracking and RTB platforms.

Recommended sections:

1. Hero
   - Headline: `Voice Infrastructure Built for Revenue Teams`
   - Subhead: Explain AI routing, multi-channel lead-to-call automation, and consumer insights.
   - CTA: `Contact for more info`
   - Secondary link: `sales@ringfuel.io`
   - Visual: large RingFuel icon mark with subtle call-flow lines, dashboard metrics, and routing nodes.

2. Trust/positioning strip
   - `For agencies`
   - `For brands`
   - `For networks`
   - `For call buyers and sellers`

3. Platform pillars
   - AI Call Routing
   - Lead-to-Call Automation
   - Real-Time Bidding and Marketplace Logic
   - Call Tracking and Attribution
   - Consumer Data Enrichment
   - SMS, Email, and Voice Orchestration

4. Operating system workflow
   - Capture lead
   - Enrich profile
   - Score intent
   - Route to best buyer/team
   - Trigger SMS/email/voice follow-up
   - Attribute revenue

5. Differentiation
   - More than call tracking
   - More than RTB
   - One layer for routing, automation, attribution, and enrichment

6. Use cases
   - Performance agencies optimizing campaigns
   - Networks monetizing inbound calls
   - Brands improving speed-to-lead
   - Buyers filtering for call quality and intent

7. Final CTA
   - Headline: `Ready to fuel your call revenue engine?`
   - CTA: `Contact sales@ringfuel.io`

## UI Style

Use a dark, premium SaaS interface with crisp panels and clear data visuals. Cards should have restrained borders, no heavy shadows, and border radii of 8px or less.

Recommended visual motifs:

- Routing lines
- Call waveform strips
- Buyer bid tiles
- Live call queue rows
- AI score badges
- Consumer insight panels
- Conversion heat indicators

Button style:

- Primary: Electric Blue background with white text
- Hover: brighter cyan edge or glow
- Secondary: transparent dark button with subtle steel border
- Accent micro-elements: Fuel Orange for status, active route, or conversion highlights

## Recommended Site Architecture

For the initial landing page, build a fast static marketing site. Do not introduce an application database until the product needs account creation, dashboards, stored leads, customer records, or portal features.

Recommended stack:

- Framework: Next.js with TypeScript
- Styling: Tailwind CSS
- UI components: small custom components, optionally shadcn/ui for forms and dialogs
- Hosting: Vercel
- Domain: `ringfuel.io` on Vercel DNS or connected through the current registrar
- Forms/CTA: mailto link for launch, then HubSpot, Tally, or a lightweight API route
- Analytics: Plausible, Fathom, or Google Analytics 4
- Email: Google Workspace or Microsoft 365 for `sales@ringfuel.io`
- CRM: HubSpot Starter or Pipedrive
- Asset storage: local public assets for launch; object storage later if the asset library grows

Database recommendation by stage:

- Stage 1 landing page: no database
- Stage 2 lead capture: HubSpot/Pipedrive as the system of record
- Stage 3 gated demos or customer portal: Postgres on Supabase, Neon, or Vercel Postgres
- Stage 4 product platform: Postgres for relational data, Redis for queues/rate limits, object storage for recordings/transcripts, and event streaming for call events

Why this approach:

- It is fast to launch.
- It keeps costs low.
- It is easy to maintain.
- It can scale into a SaaS product later without rebuilding the brand site from scratch.

## SEO Foundation

Primary title:

RingFuel | Voice Infrastructure and Lead-to-Call Automation

Meta description:

RingFuel is an AI-driven voice infrastructure platform for performance agencies, brands, and networks. Route calls, automate lead follow-up, enrich consumer data, and optimize ROI.

Target keyword themes:

- voice infrastructure platform
- lead to call automation
- AI call routing
- pay per call software
- call tracking platform
- real-time call bidding
- call attribution software
- consumer data enrichment

## Implementation Notes

Recommended initial files:

- `app/page.tsx`
- `app/layout.tsx`
- `app/globals.css`
- `public/images/ringfuel-wordmark.png`
- `public/images/ringfuel-icon.png`
- `components/site-header.tsx`
- `components/hero.tsx`
- `components/platform-pillars.tsx`
- `components/workflow.tsx`
- `components/final-cta.tsx`

Initial launch checklist:

- Connect `ringfuel.io`
- Create `sales@ringfuel.io`
- Publish landing page
- Add analytics
- Add privacy policy
- Add basic email deliverability records: SPF, DKIM, DMARC
- Add Open Graph image based on the icon mark
- Submit sitemap to Google Search Console
