# Farmers United Producer Organization Website

A professional, interactive website for a Farmer Producer Organization (FPO) showcasing their agricultural products, processes, and values.

## 🌾 Features

### ✨ Interactive Components
- **Responsive Navigation** - Smooth scrolling navigation with mobile menu
- **Hero Section** - Animated hero with statistics and call-to-action buttons
- **Product Showcase** - Filterable product gallery with detailed information
- **Process Timeline** - Interactive step-by-step farming process visualization
- **Contact Form** - Comprehensive contact form with validation
- **About Section** - Company story, values, and leadership team

### 🚀 Technical Features
- **Next.js 15** - Latest React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations and transitions
- **Lucide React** - Beautiful icon library
- **Responsive Design** - Mobile-first approach
- **SEO Optimized** - Built-in Next.js SEO capabilities

## 🏗️ Project Structure

```
fpo-website/
├── src/
│   ├── app/
│   │   ├── page.tsx          # Main page
│   │   ├── layout.tsx        # Root layout
│   │   └── globals.css       # Global styles
│   └── components/
│       ├── Header.tsx        # Navigation header
│       ├── Hero.tsx          # Hero section
│       ├── About.tsx         # About section
│       ├── Products.tsx      # Products showcase
│       ├── Process.tsx       # Process timeline
│       ├── Contact.tsx       # Contact form
│       └── Footer.tsx        # Footer
├── public/                   # Static assets
├── package.json             # Dependencies
└── README.md               # This file
```

## 🛠️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd fpo-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 📦 Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build production version
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🌟 Key Sections

### Header
- Sticky navigation with contact information
- Animated logo and smooth mobile menu
- Quick contact buttons

### Hero Section
- Compelling headline and description
- Statistics showcase with animated counters
- Call-to-action buttons
- Smooth scroll indicator

### About Section
- Company story and mission
- Core values with icons and descriptions
- Leadership team profiles
- Impact metrics

### Products Section
- Interactive product filtering by category
- Detailed product cards with ratings
- Quality guarantee information
- Hover effects and animations

### Process Section
- Step-by-step farming process
- Interactive timeline navigation
- Detailed explanations with images
- Progress tracking
- Certification showcase

### Contact Section
- Comprehensive contact form
- Contact information cards
- Map integration placeholder
- Quick contact buttons

### Footer
- Company information and social links
- Organized link sections
- Newsletter subscription
- Legal links

## 🎨 Design Features

- **Color Scheme**: Earth tones (greens, browns, yellows)
- **Typography**: Clean and readable fonts
- **Animations**: Framer Motion for smooth transitions
- **Icons**: Lucide React for consistent iconography
- **Layout**: Grid-based responsive design

## 📱 Responsive Design

The website is fully responsive and optimized for:
- Desktop computers (1200px+)
- Tablets (768px - 1199px)
- Mobile phones (320px - 767px)

## 🔧 Customization

### Colors
Modify the color scheme in `tailwind.config.js` to match your brand colors.

### Content
Update the content in each component file to reflect your organization's information:
- `Hero.tsx` - Update statistics and messaging
- `About.tsx` - Add your organization's story and team
- `Products.tsx` - Replace with your actual products
- `Contact.tsx` - Update contact information and location

### Images
Replace placeholder images with your actual photos:
- Product images in `Products.tsx`
- Process images in `Process.tsx`
- Team photos in `About.tsx`

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Deploy automatically on push to main branch

### Other Platforms
The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS
- DigitalOcean
- Railway

## 📞 Support

For questions or support regarding this website:
- Email: info@farmersunited.com
- Phone: +91 9876543210

## 📄 License

This project is created for educational and business purposes.

---

**Built with ❤️ for the farming community**