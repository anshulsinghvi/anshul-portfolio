# Anshul Singhvi Portfolio

Premium 3D portfolio website for Anshul Singhvi, a B.Sc Information Technology graduate skilled in React, Java, Python, Tailwind CSS, and modern web development.

## Features

- Dark futuristic glassmorphism interface
- Responsive sections for About, Skills, Projects, Experience, Education, Achievements, Languages, and Contact
- React Three Fiber hero scene with particles, floating objects, and mouse parallax
- Framer Motion scroll reveals and page transitions
- EmailJS-powered contact form
- Resume download from `public/resume/Anshul-Singhvi-Resume.pdf`
- SEO metadata with Open Graph and Twitter cards
- Vercel and Netlify deployment setup

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Production Build

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Environment Variables

Create a `.env` file using `.env.example`:

```bash
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

## Deployment

### Vercel

1. Push the project to GitHub.
2. Import the repository in Vercel.
3. Set framework preset to Vite.
4. Add EmailJS environment variables.
5. Deploy.

### Netlify

1. Push the project to GitHub.
2. Import the repository in Netlify.
3. Set build command to `npm run build`.
4. Set publish directory to `dist`.
5. Add EmailJS environment variables.
6. Deploy.

## Contact

- Email: [anshulsinghvi13@gmail.com](mailto:anshulsinghvi13@gmail.com)
- Phone: +91 7506288752
- Location: Mumbai, India
