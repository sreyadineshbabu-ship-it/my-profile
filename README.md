# Sreya PK - Professional Portfolio Website

A modern, responsive portfolio website built with React and dark mode styling. Showcase your skills, projects, experience, and education in a professional manner.

## 🚀 Features

- ✨ **Modern Design** - Clean and professional dark mode interface
- 📱 **Responsive** - Works seamlessly on desktop, tablet, and mobile devices
- 🎨 **Beautiful UI** - Gradient effects, smooth transitions, and hover animations
- 📊 **Multiple Sections** - About, Skills, Projects, Experience, Education, and Contact
- 🔗 **Social Links** - GitHub and LinkedIn integration
- 📧 **Contact Form** - Get in touch with visitors
- ⚡ **Fast Loading** - Optimized React components
- 🎯 **Easy to Customize** - Well-organized component structure

## 📋 Sections

1. **Header/Navigation** - Sticky navigation bar with smooth scrolling
2. **Hero** - Eye-catching introduction section with call-to-action buttons
3. **About** - Personal bio and introduction
4. **Skills** - Categorized skills with tag display
5. **Projects** - Portfolio of your projects with links
6. **Experience** - Timeline view of work experience
7. **Education** - Educational background and certifications
8. **Contact** - Contact form and social links
9. **Footer** - Copyright and credits

## 🛠️ Installation

1. **Prerequisites**: Make sure you have Node.js installed (v14 or higher)

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm start
   ```

4. **Open in browser**:
   - The app will automatically open at `http://localhost:3000`

## 📝 Customization

### Update Your Information

Edit the component files to add your personal information:

1. **Hero Section** - Edit [src/components/Hero.js](src/components/Hero.js)
   - Change your name and tagline
   - Update call-to-action buttons

2. **About Section** - Edit [src/components/About.js](src/components/About.js)
   - Add your personal bio and description

3. **Skills** - Edit [src/components/Skills.js](src/components/Skills.js)
   - Update skill categories and skills list

4. **Projects** - Edit [src/components/Projects.js](src/components/Projects.js)
   - Add your project details, links, and descriptions

5. **Experience** - Edit [src/components/Experience.js](src/components/Experience.js)
   - Add your work experience and roles

6. **Education** - Edit [src/components/Education.js](src/components/Education.js)
   - Update your degree, university, and certifications

7. **Contact** - Edit [src/components/Contact.js](src/components/Contact.js)
   - Update your email address and social links

### Styling

The project uses CSS modules with a dark mode color scheme. Customize colors in [src/styles/index.css](src/styles/index.css):

```css
:root {
  --primary-color: #3b82f6;
  --secondary-color: #8b5cf6;
  --text-primary: #e5e7eb;
  --bg-primary: #0f172a;
  /* ... other colors ... */
}
```

## 🎨 Design Features

- **Dark Mode**: Professional dark color scheme with blue and purple accents
- **Responsive**: Mobile-first design that adapts to all screen sizes
- **Smooth Animations**: Hover effects and smooth transitions
- **Modern Icons**: Uses lucide-react icons throughout

## 📦 Build for Production

```bash
npm run build
```

This creates a `build` folder with optimized production files ready to deploy.

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

### Deploy to Netlify

1. Build the project:
   ```bash
   npm run build
   ```

2. Drag and drop the `build` folder to [Netlify](https://netlify.com)

### Deploy to GitHub Pages

Update `package.json` with:
```json
"homepage": "https://yourusername.github.io/repo-name"
```

Then:
```bash
npm run build
npm install --save-dev gh-pages
```

## 🔧 Technologies Used

- **React 18** - UI library
- **CSS3** - Styling with CSS variables and media queries
- **Lucide React** - Icon library
- **Responsive Design** - Mobile-first approach

## 📞 Contact

- **GitHub**: [sreyadineshbabu-ship-it](https://github.com/sreyadineshbabu-ship-it)
- **LinkedIn**: [Sreya PK](https://www.linkedin.com/in/sreya-pk-12b7b137a)

## 📄 License

This project is open source and available under the MIT License.

---

**Made with ❤️ by Sreya PK**

For questions or customization help, feel free to reach out!
