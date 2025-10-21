# Gober Consulting Website

A modern, professional website for Gober Consulting - Engineering Leadership for the AI Era. Built with Next.js, TypeScript, and Tailwind CSS.

## About Gober Consulting

Gober Consulting provides fractional engineering leadership for growth-stage startups (15-75 employees). We specialize in AI-first transformation, cost optimization, and strategic workforce planning to help engineering teams scale efficiently.

## Tech Stack

- ⚡ **Next.js 12** with TypeScript
- 🎨 **Tailwind CSS** for styling
- 📱 **Responsive design** with mobile-first approach
- 🚀 **Static site generation** for optimal performance
- ☁️ **Google Cloud Storage** for hosting
- 🔧 **Custom deployment pipeline** with automated builds

## Getting Started

First, install the dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
├── pages/                 # Next.js pages
│   ├── index.tsx         # Home page
│   ├── about.tsx         # About page
│   ├── services.tsx      # Services page
│   └── api/              # API routes
├── src/
│   ├── components/       # React components
│   ├── styles/          # Global styles and CSS
│   ├── config/          # Configuration files
│   ├── content/         # Content and data
│   ├── hooks/           # Custom React hooks
│   └── utils/           # Utility functions
├── public/              # Static assets
│   ├── img/             # Images
│   ├── fonts/           # Custom fonts
│   └── favicon.ico      # Site favicon
└── scripts/             # Deployment scripts
```

## Features

- 🎯 **Professional Design** - Clean, modern interface with brand colors
- 📱 **Fully Responsive** - Optimized for all device sizes
- ⚡ **Fast Performance** - Static site generation with optimized assets
- 🎨 **Custom Typography** - Neon Solid font for headings
- 🔗 **Google Calendar Integration** - Embedded appointment scheduling
- 📄 **SEO Optimized** - Meta tags and structured data
- 🌐 **Multi-page Site** - Home, About, Services pages

## Brand Guidelines

- **Primary Color**: #9c1616 (Dark Red)
- **Secondary Color**: #111111 (Black)
- **Background**: #ffffff (White)
- **Typography**: Neon Solid (headings), Inter (body text)

## Deployment

The site is deployed to Google Cloud Storage using a custom deployment script:

```bash
npm run deploy
```

This command:
1. Builds the Next.js application
2. Exports static files
3. Uploads to Google Cloud Storage
4. Sets appropriate cache headers

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run deploy` - Deploy to Google Cloud Storage

### Customization

- **Pages**: Edit files in `pages/` directory
- **Components**: Modify components in `src/components/`
- **Styles**: Update global styles in `src/styles/main.css`
- **Configuration**: Adjust settings in `src/config/`

## Contact

- **Website**: [gober.consulting](https://gober.consulting)
- **LinkedIn**: [alfonsogober](https://www.linkedin.com/in/alfonsogober/)
- **Email**: alfonsogober@hey.com

## License

© 2025 Gober Consulting. All rights reserved. 