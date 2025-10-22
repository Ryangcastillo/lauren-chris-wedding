# Marlon & Tin Wedding Website 💒

A beautiful, responsive wedding website built with Next.js and Tailwind CSS, designed for easy deployment on Netlify.

## ✨ Features

- **Responsive Design**: Looks great on all devices - desktop, tablet, and mobile
- **Smooth Navigation**: Fixed header with smooth scrolling to each section
- **Complete Wedding Information**: Hero section, story, event details, testimonials, and RSVP
- **Interactive RSVP Form**: Comprehensive form for guest responses
- **Modern Design**: Beautiful gradients, animations, and clean typography
- **SEO Optimized**: Proper meta tags and structure for search engines
- **Netlify Ready**: Configured for seamless deployment

## 🎯 Sections Included

1. **Hero Section**: Catchy headline with couple's names and call-to-action
2. **Our Story**: Timeline of the relationship with key milestones
3. **Event Details**: Ceremony and reception information with timeline
4. **Testimonials**: Heartfelt words from family members
5. **RSVP Section**: Complete form for guest responses
6. **Footer**: Contact information and quick links

## 🚀 Getting Started

### Prerequisites

- Node.js 18 or higher
- npm or pnpm package manager

### Installation

1. Clone or download the project
2. Navigate to the project directory:

   ```bash
   cd my-app
   ```

3. Install dependencies:

   ```bash
   npm install
   # or
   pnpm install
   ```

4. Run the development server:

   ```bash
   npm run dev
   # or
   pnpm dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📝 Customization

### Update Wedding Information

1. **Names and Date**: Edit the components in `/app/components/` to update:
   - Couple's names
   - Wedding date
   - Venue information
   - Timeline

2. **Story**: Modify `/app/components/OurStory.tsx` to tell your unique story

3. **Photos**: Replace placeholder content with your engagement photos

4. **Colors**: Update the Tailwind classes to match your wedding theme

### Form Integration

The RSVP form is ready for integration with:

- Netlify Forms (recommended for Netlify deployment)
- Formspree
- EmailJS
- Your custom backend

## 🌐 Netlify Deployment

This project is optimized for Netlify deployment:

### Method 1: Drag & Drop

1. Build the project:

   ```bash
   npm run build
   ```

2. Drag the `out` folder to Netlify's deploy area

### Method 2: Git Integration

1. Push your code to a Git repository (GitHub, GitLab, etc.)
2. Connect your repository to Netlify
3. Netlify will automatically deploy using the included `netlify.toml` configuration

### Method 3: Netlify CLI

1. Install Netlify CLI:

   ```bash
   npm install -g netlify-cli
   ```

2. Deploy:

   ```bash
   netlify deploy --prod
   ```

## 📋 Form Setup for Netlify

To enable the RSVP form with Netlify Forms:

1. Add `data-netlify="true"` to the form element in `/app/components/RSVPSection.tsx`
2. Deploy to Netlify
3. Access form submissions in your Netlify dashboard

## 🎨 Customization Tips

### Colors

- Primary: Rose/Pink theme (can be changed in Tailwind classes)
- Update classes like `bg-rose-600`, `text-rose-600`, etc.

### Fonts

- Currently using system fonts for best performance
- To add Google Fonts, update `/app/layout.tsx`

### Animations

- Smooth scrolling enabled globally
- Hover effects on buttons and navigation
- Responsive animations for mobile devices

## 📱 Mobile Optimization

- Responsive navigation with mobile menu
- Touch-friendly buttons and forms
- Optimized images and performance
- Readable typography on all screen sizes

## 🔒 Performance & Security

- Static site generation for fast loading
- Security headers configured in `netlify.toml`
- Optimized images and assets
- SEO-friendly structure

## 📞 Support

If you need help customizing or deploying your wedding website:

1. Check the Next.js documentation: <https://nextjs.org/docs>
2. Review Tailwind CSS docs: <https://tailwindcss.com/docs>
3. Netlify deployment guide: <https://docs.netlify.com/>

## 🎉 Features Overview

- ✅ Responsive design
- ✅ Smooth navigation
- ✅ RSVP form
- ✅ Event timeline
- ✅ Love story section
- ✅ Testimonials
- ✅ SEO optimized
- ✅ Netlify ready
- ✅ Mobile-friendly
- ✅ Fast loading

---

**Made with ❤️ for Marlon and Tin's special day!**
