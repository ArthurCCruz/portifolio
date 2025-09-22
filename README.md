# Portfolio Website

A modern, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Modern Design**: Clean, professional layout with smooth animations
- **Responsive**: Fully responsive design that works on all devices
- **Static Export**: Configured for static site generation and deployment
- **TypeScript**: Full TypeScript support for better development experience
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **SEO Optimized**: Proper meta tags and semantic HTML structure

## Sections

- **Hero**: Introduction and call-to-action
- **About**: Personal information and experience highlights
- **Projects**: Showcase of featured projects with technologies used
- **Skills**: Technical skills organized by category with progress indicators
- **Contact**: Contact form and social media links
- **Footer**: Additional links and copyright information

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd portifolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

To create a static export of the site:

```bash
npm run build
```

The static files will be generated in the `out` directory and can be deployed to any static hosting service.

## Customization

### Personal Information

Update the following files with your personal information:

- `src/components/Hero.tsx` - Update name and title
- `src/components/About.tsx` - Update bio and experience
- `src/components/Projects.tsx` - Add your projects
- `src/components/Skills.tsx` - Update skills and proficiency levels
- `src/components/Contact.tsx` - Update contact information
- `src/components/Footer.tsx` - Update social media links

### Styling

The project uses Tailwind CSS for styling. You can customize the design by:

- Modifying color schemes in the component files
- Adding custom CSS in `src/app/globals.css`
- Updating the Tailwind configuration in `tailwind.config.js`

### Adding New Sections

To add new sections to your portfolio:

1. Create a new component in `src/components/`
2. Import and add it to `src/app/page.tsx`
3. Update the navigation in `src/components/Header.tsx`

## Deployment

This project is configured for static export and can be deployed to:

- **Vercel**: Connect your GitHub repository for automatic deployments
- **Netlify**: Drag and drop the `out` folder or connect your repository
- **GitHub Pages**: Upload the contents of the `out` folder
- **Any static hosting service**: Upload the `out` folder contents

## Technologies Used

- **Next.js 15**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **React 19**: Latest React features
- **ESLint**: Code linting and formatting

## License

This project is open source and available under the [MIT License](LICENSE).
