# PINALA - Premium Kids Fashion Website

A modern, elegant React website for PINALA, a premium kids fashion brand. Built with React, Tailwind CSS, Framer Motion, and React Query.

## Features

- **Home Page**: Hero section, featured products, category banners, and newsletter signup
- **Catalog Page**: Product browsing with category filters and price range slider
- **Product Page**: Detailed product view with image gallery, size selection, and product information
- **Visit Us Page**: Store location with map, contact information, and contact form
- **Responsive Design**: Fully responsive layout that works on all devices
- **Smooth Animations**: Framer Motion animations for a premium feel
- **Modern UI**: Clean, elegant design with premium aesthetics

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool
- **React Router** - Routing
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **React Query** - Data fetching and caching
- **Lucide React** - Icons
- **Sonner** - Toast notifications

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── api/              # API client (mock data included)
├── components/       # Reusable components
│   ├── ui/          # UI components (Button, Input, etc.)
│   ├── Layout.jsx   # Main layout with header/footer
│   ├── Newsletter.jsx
│   └── ProductCard.jsx
├── pages/           # Page components
│   ├── Home.jsx
│   ├── Catalog.jsx
│   ├── Product.jsx
│   └── Visit.jsx
├── lib/             # Utility functions
├── utils/           # Helper functions
├── App.jsx          # Main app component
├── main.jsx         # Entry point
└── index.css        # Global styles
```

## Mock Data

The project includes a mock API client that returns sample product data. To connect to a real API, update `src/api/base44Client.js` with your actual API implementation.

## Customization

- **Colors**: Update Tailwind config in `tailwind.config.js`
- **Fonts**: Fonts are loaded via Google Fonts in `index.html`
- **Products**: Update mock data in `src/api/base44Client.js` or connect to real API

## License

This project is created for PINALA Premium Fashions.

