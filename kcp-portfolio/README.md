# Kevin Permalino Portfolio

A modern, responsive React portfolio website showcasing professional experience, skills, and achievements.

## Features

- **React-based**: Modern React application with hooks and functional components
- **YAML Configuration**: Easy-to-update CV data in YAML format
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Interactive Animations**: Smooth scrolling, fade-in effects, and hover animations
- **Modern UI**: Clean design with gradient backgrounds and professional styling
- **Modular Components**: Reusable React components for easy maintenance
- **GitHub Pages Ready**: Configured for automatic deployment

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd cv_creator
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Deployment

### GitHub Pages (Ready to Deploy!)

Your portfolio is configured for GitHub Pages deployment:

**1. Create GitHub Repository:**
```bash
git init
git add .
git commit -m "Initial commit: React portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/cv_creator.git
git push -u origin main
```

**2. Enable GitHub Pages:**
- Go to repository Settings → Pages
- Select "GitHub Actions" as source  
- Automatic deployment on every push to main

**3. Access Your Portfolio:**
- URL: `https://YOUR_USERNAME.github.io/cv_creator`

### Manual Deployment
```bash
npm run deploy
```

### Other Hosting Options
- Netlify, Vercel, AWS S3 + CloudFront, Firebase Hosting

## Updating CV Content

Currently, CV data is embedded in `src/App.js`. To update your information:

1. Edit the `data` object in the `loadCvData` function
2. Or create a new YAML file and import it (see `src/data/cv-data.yaml` for structure)

### CV Data Structure:

```javascript
{
  personal: {
    name: "Your Name",
    title: "Your Title", 
    emails: ["your.email@example.com"],
    description: "Professional summary",
    aboutText: ["Paragraph 1", "Paragraph 2"],
    stats: [{ label: "Years Experience", value: "X+" }]
  },
  experience: [
    {
      company: "Company Name",
      position: "Your Position", 
      period: "Start Date – End Date",
      tasks: ["Task 1", "Task 2"],
      achievements: ["Achievement 1"]
    }
  ],
  skills: [
    {
      category: "Programming Languages",
      icon: "fas fa-code",
      items: ["Java", "Python", "JavaScript"]
    }
  ],
  education: {
    degree: "Your Degree",
    institution: "Your Institution",
    period: "Start - End",
    achievements: [
      { icon: "fas fa-trophy", text: "Achievement description" }
    ]
  }
}
```

## Technologies Used

- **React 18**: Frontend framework
- **CSS3**: Styling with modern features  
- **Font Awesome**: Icons
- **Google Fonts**: Typography (Inter font family)
- **react-intersection-observer**: Scroll-based animations
- **gh-pages**: GitHub Pages deployment

## Important Notes

- **PDF Download**: Works correctly in production. In development mode, you may need to access the PDF directly at `/KevinCharlesPermalino_CV.pdf`
- **Custom Domain**: Update `public/CNAME` with your domain if needed
- **Build Size**: Optimized production build (~50KB gzipped)

## Project Structure

```
src/
├── components/          # React components
│   ├── About.js
│   ├── Contact.js
│   ├── Education.js
│   ├── Experience.js
│   ├── Footer.js
│   ├── Hero.js
│   ├── Navbar.js
│   └── Skills.js
├── data/
│   └── cv-data.yaml     # CV content structure
├── hooks/
│   └── useScrollProgress.js
└── App.js               # Main application
```

## Contact

Kevin Charles Permalino
- Email: kcp.contact.jp@gmail.com
- Email: kcpermalino@gmail.com

## License

This project is open source and available under the MIT License.