# Twisha's Portfolio Website

A modern, responsive portfolio website built with HTML, CSS, and JavaScript. Inspired by the clean design of Hydejack, this portfolio features smooth animations, mobile-first design, and a professional appearance.

## 🌟 Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern UI/UX**: Clean, professional design with smooth animations
- **Interactive Elements**: Hover effects, smooth scrolling, and dynamic navigation
- **Contact Form**: Functional contact form with validation
- **Skills Showcase**: Organized display of technical skills and technologies
- **Project Gallery**: Beautiful project cards with technology tags
- **Mobile Navigation**: Hamburger menu for mobile devices
- **Performance Optimized**: Fast loading with optimized assets

## 🚀 Quick Start

### Option 1: GitHub Pages (Recommended)

1. **Fork or Clone this repository**
   ```bash
   git clone https://github.com/yourusername/portfolio.git
   cd portfolio
   ```

2. **Customize the content**
   - Edit `index.html` to update your personal information
   - Modify `styles.css` to change colors and styling
   - Update `script.js` for custom functionality

3. **Deploy to GitHub Pages**
   - Push your changes to GitHub
   - Go to your repository settings
   - Scroll down to "GitHub Pages" section
   - Select "main" branch as source
   - Your site will be available at `https://yourusername.github.io/portfolio`

### Option 2: Local Development

1. **Download the files**
   - Download all files to your local machine

2. **Open in browser**
   - Double-click `index.html` or open with your preferred browser
   - Or use a local server:
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js
     npx serve .
     ```

## 🎨 Customization Guide

### Personal Information

Edit the following sections in `index.html`:

1. **Hero Section** (lines 40-50)
   ```html
   <h1 class="hero-title">
       Hi, I'm <span class="highlight">Your Name</span>
   </h1>
   <p class="hero-subtitle">Your Title & Description</p>
   ```

2. **About Section** (lines 80-90)
   ```html
   <p>Your personal description here...</p>
   ```

3. **Contact Information** (lines 200-210)
   ```html
   <span>your.email@example.com</span>
   <span>+1 (555) 123-4567</span>
   <span>Your Location</span>
   ```

### Projects

Update the projects section (lines 100-150) with your own projects:

```html
<div class="project-card">
    <div class="project-image">
        <i class="fas fa-laptop-code"></i>
    </div>
    <div class="project-content">
        <h3>Your Project Name</h3>
        <p>Project description...</p>
        <div class="project-tech">
            <span class="tech-tag">Technology 1</span>
            <span class="tech-tag">Technology 2</span>
        </div>
        <div class="project-links">
            <a href="your-github-link" class="project-link">
                <i class="fab fa-github"></i> Code
            </a>
            <a href="your-live-link" class="project-link">
                <i class="fas fa-external-link-alt"></i> Live
            </a>
        </div>
    </div>
</div>
```

### Skills

Modify the skills section (lines 160-200) to match your expertise:

```html
<div class="skill-item">
    <i class="fab fa-react"></i>
    <span>React</span>
</div>
```

### Colors and Styling

Update the color scheme in `styles.css`:

```css
/* Primary color */
--primary-color: #007acc;

/* Secondary color */
--secondary-color: #667eea;

/* Background gradients */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

## 📱 Responsive Design

The website is fully responsive and includes:

- **Mobile Navigation**: Hamburger menu for screens < 768px
- **Flexible Grid**: Projects and skills adapt to screen size
- **Touch-Friendly**: Optimized for touch devices
- **Readable Typography**: Scales appropriately on all devices

## 🔧 Technical Details

### File Structure
```
portfolio/
├── index.html          # Main HTML file
├── styles.css          # CSS styles
├── script.js           # JavaScript functionality
└── README.md           # This file
```

### Technologies Used
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with Flexbox and Grid
- **JavaScript (ES6+)**: Interactive functionality
- **Font Awesome**: Icons
- **Google Fonts**: Inter font family

### Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 🚀 Performance Features

- **Optimized Images**: Placeholder icons (replace with optimized images)
- **Minimal Dependencies**: Only essential external resources
- **Smooth Animations**: Hardware-accelerated CSS animations
- **Lazy Loading**: Ready for image lazy loading implementation

## 📧 Contact Form

The contact form includes:
- Form validation
- Email format checking
- Success/error messages
- Loading states

**Note**: The form currently shows a success message. To make it functional, you'll need to:
1. Set up a form handling service (Formspree, Netlify Forms, etc.)
2. Update the form action and method in `index.html`
3. Configure the service to send emails to your address

## 🎯 SEO Optimization

The website includes:
- Semantic HTML structure
- Meta tags for social sharing
- Proper heading hierarchy
- Alt text ready for images
- Fast loading times

## 🔄 Updates and Maintenance

### Regular Updates
- Keep project information current
- Update skills as you learn new technologies
- Add new projects regularly
- Refresh contact information

### Performance Monitoring
- Test loading speed regularly
- Optimize images before adding
- Monitor mobile performance
- Check cross-browser compatibility

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio. If you make improvements, consider sharing them with the community!

## 📞 Support

If you need help customizing your portfolio or have questions about deployment, feel free to reach out!

---

**Built with ❤️ for developers who want to showcase their work beautifully.** 