# Project Wheat and Rice - Official Website

A modern, multilingual NGO website built with Next.js 15, TypeScript, Tailwind CSS, and internationalization support.

![Project Wheat and Rice](https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1200&h=400&fit=crop)

## 🌟 Features

- **🌍 Multilingual Support**: Available in English, Spanish, French, and Arabic
- **🎨 Modern Design**: Clean, responsive UI with Tailwind CSS
- **⚡ Fast Performance**: Built with Next.js 15 App Router and server-side rendering
- **📱 Mobile Responsive**: Optimized for all devices
- **♿ Accessible**: WCAG compliant design
- **🔒 Secure**: Form validation and security best practices
- **📧 Contact Forms**: Integrated email functionality
- **💳 Donation Ready**: Prepared for payment gateway integration
- **📰 News/Blog**: Dynamic content management
- **🎯 SEO Optimized**: Meta tags, Open Graph, and sitemap

## 🚀 Tech Stack

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Internationalization**: next-intl
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Email**: Nodemailer
- **Validation**: Zod

## 📦 Installation

1. **Clone the repository**

\`\`\`bash
git clone <repository-url>
cd Newwebsite
\`\`\`

2. **Install dependencies**

\`\`\`bash
npm install
\`\`\`

3. **Set up environment variables**

\`\`\`bash
cp .env.example .env
\`\`\`

Edit `.env` with your configuration (SMTP settings, database URLs, API keys, etc.)

4. **Run the development server**

\`\`\`bash
npm run dev
\`\`\`

5. **Open your browser**

Navigate to [http://localhost:3000](http://localhost:3000)

## 🌐 Available Languages

- **English** (`/en`)
- **Spanish** (`/es`)
- **French** (`/fr`)
- **Arabic** (`/ar`)

## 📁 Project Structure

\`\`\`
Newwebsite/
├── app/
│   ├── [locale]/           # Internationalized routes
│   │   ├── about/          # About page
│   │   ├── programs/       # Programs page
│   │   ├── donate/         # Donation page
│   │   ├── get-involved/   # Get Involved page
│   │   ├── contact/        # Contact page
│   │   ├── news/           # News/Blog page
│   │   ├── layout.tsx      # Locale layout
│   │   └── page.tsx        # Homepage
│   ├── api/                # API routes
│   │   ├── contact/        # Contact form API
│   │   └── newsletter/     # Newsletter API
│   ├── globals.css         # Global styles
│   └── layout.tsx          # Root layout
├── components/
│   ├── layout/             # Layout components (Header, Footer)
│   ├── sections/           # Page sections (Hero, Mission, etc.)
│   └── ui/                 # Reusable UI components
├── messages/               # Translation files
│   ├── en.json
│   ├── es.json
│   ├── fr.json
│   └── ar.json
├── i18n.ts                 # i18n configuration
├── middleware.ts           # Next.js middleware for i18n
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── package.json
\`\`\`

## 🎨 Pages

1. **Home** (`/`) - Hero section, mission, impact stats, programs overview
2. **About Us** (`/about`) - Vision, mission, values, team, history
3. **Programs** (`/programs`) - Detailed program information
4. **Donate** (`/donate`) - Donation form with impact calculator
5. **Get Involved** (`/get-involved`) - Volunteer opportunities and application
6. **News** (`/news`) - Latest updates and stories
7. **Contact** (`/contact`) - Contact form and information

## 🔧 Configuration

### Email Setup

Configure SMTP settings in `.env`:

\`\`\`env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@example.com
SMTP_PASSWORD=your-app-password
\`\`\`

### Payment Gateway Integration

To integrate donations with Stripe:

1. Install Stripe: \`npm install @stripe/stripe-js stripe\`
2. Add environment variables
3. Update \`app/[locale]/donate/page.tsx\` with Stripe components

### Newsletter Integration

Integrate with your email marketing service (Mailchimp, SendGrid, etc.) in \`app/api/newsletter/route.ts\`

## 🌍 Adding New Languages

1. Create translation file: \`messages/[locale].json\`
2. Add locale to \`i18n.ts\`:

\`\`\`typescript
export const locales = ['en', 'es', 'fr', 'ar', 'de'] as const;
\`\`\`

3. Update middleware.ts matcher

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Configure environment variables
4. Deploy

### Other Platforms

Build the project:

\`\`\`bash
npm run build
npm start
\`\`\`

## 🔐 Environment Variables

Required environment variables:

- \`SMTP_HOST\`: SMTP server hostname
- \`SMTP_PORT\`: SMTP server port
- \`SMTP_USER\`: SMTP username
- \`SMTP_PASSWORD\`: SMTP password
- \`CONTACT_EMAIL\`: Email to receive contact form submissions

Optional:
- \`DATABASE_URL\`: Database connection string
- \`STRIPE_PUBLIC_KEY\`: Stripe public key
- \`STRIPE_SECRET_KEY\`: Stripe secret key
- \`NEXT_PUBLIC_GA_ID\`: Google Analytics ID

## 📈 Performance

- Lighthouse Score: 90+
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3.5s
- Cumulative Layout Shift: < 0.1

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👥 Credits

- Design inspired by leading NGO websites
- Images from Unsplash
- Icons from React Icons
- Built with Next.js, TypeScript, and Tailwind CSS

## 📞 Support

For questions or support:

- Email: info@projectwheatrice.org
- Website: [projectwheatrice.org](https://projectwheatrice.org)

---

**Made with ❤️ to fight global hunger**
