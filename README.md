# Luxury Hotel Website

A modern, elegant website for a luxury hotel built with React and Vite.

## Features

- **Home Page**: Hero section, highlights, and call-to-action
- **Booking Page**: Reservation form with validation
- **Contact Page**: Contact information and inquiry form
- **About Page**: Hotel story, values, and mission

## Tech Stack

- React 18
- Vite
- React Router DOM
- CSS3 (Custom properties, Grid, Flexbox)

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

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

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
Luxury_hotel/
├── src/
│   ├── components/     # Reusable components (Header, Footer, Button)
│   ├── pages/          # Page components (Home, Booking, Contact, About)
│   ├── App.jsx         # Main app component with routing
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles
├── index.html
├── vite.config.js
└── package.json
```

## Design

The website features a luxury aesthetic with:
- Dark charcoal and gold color scheme
- Elegant typography (Playfair Display for headings, Lato for body)
- Responsive design (mobile-first approach)
- Smooth animations and transitions

## Notes

- Forms are frontend-only (no backend integration)
- Images use Unsplash placeholders
- Fully responsive across all device sizes
