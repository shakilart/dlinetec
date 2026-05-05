# D Line Technical Establishment - Website

A modern, responsive website for D Line Technical Establishment, a manpower supply and contracting company in Al Jubail, Saudi Arabia.

## Features

- **Hero Section** - Eye-catching banner with call-to-action buttons
- **About Section** - Company overview and value proposition
- **Statistics** - Key metrics showcasing company experience
- **Services Section** - Detailed list of services offered
- **Why Choose Us** - Competitive advantages highlighted
- **Service Areas** - Geographic coverage information
- **CTA Section** - Free quote and contact opportunities
- **FAQ** - Interactive accordion with common questions
- **Footer** - Complete contact information and links
- **WhatsApp Button** - Floating button for quick contact
- **Responsive Design** - Works perfectly on all devices

## Tech Stack

- **Framework**: Next.js 14
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Components**: React

## Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open in browser**:
   Navigate to `http://localhost:3000`

## Project Structure

```
src/
├── app/
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Home page
│   └── globals.css      # Global styles
├── components/
│   ├── Header.tsx       # Navigation header
│   ├── Hero.tsx         # Hero banner
│   ├── About.tsx        # About section
│   ├── Stats.tsx        # Statistics cards
│   ├── Services.tsx     # Services list
│   ├── WhyChooseUs.tsx  # Reasons section
│   ├── ServiceAreas.tsx # Service areas
│   ├── CTA.tsx          # Call-to-action
│   ├── FAQ.tsx          # FAQ accordion
│   ├── Footer.tsx       # Footer
│   ├── Button.tsx       # Reusable button
│   └── WhatsAppButton.tsx # Floating WhatsApp button
```

## Customization

### Colors

Edit `tailwind.config.js` to customize brand colors:

```javascript
colors: {
  'color': {
    'azure-34': '#1D5290',
    'orange-53': '#F89D14',
    // ... more colors
  }
}
```

### Contact Information

Update contact details in:
- `src/components/Footer.tsx`
- `src/components/WhatsAppButton.tsx`

### Content

Edit text content directly in each component file.

## Build for Production

```bash
npm run build
npm start
```

## Deployment

This project can be deployed to:
- **Vercel** (recommended for Next.js)
- **Netlify**
- **AWS Amplify**
- **Docker**

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

## License

© 2026 D Line Technical Establishment

## Support

For support or questions about the website, contact D Line Technical Establishment:
- Phone: +966 55 099 7683
- Email: dlinetechnicalestablishment@gmail.com
