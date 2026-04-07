# Update Branding to KMIAC

Update the application name and branding from "Vantage" to "KMIAC (KENYA MANAGING AND ARTIFICIAL INTELLIGENCE COUNCIL)".

## 1. Feature Breakdown
- Update all meta tags and title in `index.html`.
- Update branding in `Navbar.tsx` and `Footer.tsx` (Logo "V" -> "K", Name "VANTAGE" -> "KMIAC").
- Update headlines and copy in `Hero.tsx`, `Services.tsx`, `Team.tsx`, and `Contact.tsx` to reflect the new identity.
- Update contact information (email, address) in `Contact.tsx`.
- Ensure all references to "Vantage" or generic "Marketing Agency" are replaced with "KMIAC".

## 2. File Changes
- `index.html`: Update title, meta descriptions, and Open Graph tags.
- `src/components/layout/Navbar.tsx`: Update brand name and logo icon.
- `src/components/layout/Footer.tsx`: Update brand name, logo, description, and copyright.
- `src/components/sections/Hero.tsx`: Update badge, headline, and subheadline.
- `src/components/sections/Services.tsx`: Update section headline and description.
- `src/components/sections/Team.tsx`: Update section headline.
- `src/components/sections/Contact.tsx`: Update headline, email, and address.
- `src/data/mock.ts`: Check for any text references to the old name.

## 3. Animation Approach
- Maintain all existing `framer-motion` animations.
- Ensure the new text transitions smoothly.
