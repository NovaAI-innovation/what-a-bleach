# What a Bleach - Hair Aesthetic Services Website

A modern, bold, and creative website for "What a Bleach" hair aesthetic services, specializing in hair color correction and stylization.

## Features

- **Home Page**: Hero section with business introduction, services overview, and featured work preview
- **About Page**: Business story, expertise information, and why choose "What a Bleach"
- **Contact Page**: Contact form with validation and business contact information
- **Portfolio Page**: Filterable image gallery showcasing before/after transformations with lightbox modal

## Design

- **Bold & Creative**: Vibrant color palette featuring purples, pinks, and cyan gradients
- **Responsive**: Mobile-first design that works seamlessly on all devices
- **Modern UI**: Smooth transitions, hover effects, and engaging visual elements
- **Interactive**: Portfolio filtering, lightbox modals, and animated scroll effects

## Technologies

- HTML5
- CSS3 (with CSS Variables for theming)
- Vanilla JavaScript
- EmailJS (for contact form email delivery)

## File Structure

```
what-a-bleach/
├── index.html          # Home page
├── about.html          # About page
├── contact.html        # Contact page
├── portfolio.html      # Portfolio page
├── styles.css          # Main stylesheet
├── script.js           # JavaScript functionality
└── README.md           # Project documentation
```

## Getting Started

1. Clone or download this repository
2. Open `index.html` in a web browser
3. No build process or dependencies required - it's ready to use!

## Customization

### Colors

Edit the CSS variables in `styles.css` to customize the color scheme:

```css
:root {
    --primary-color: #8B5CF6;
    --secondary-color: #EC4899;
    --accent-color: #06B6D4;
    /* ... */
}
```

### Portfolio Images

Replace the placeholder divs in `portfolio.html` with actual images:

```html
<div class="portfolio-image">
    <img src="path/to/image.jpg" alt="Portfolio item">
    <!-- ... -->
</div>
```

### EmailJS Setup (Contact Form)

The contact form uses EmailJS to send emails directly from the browser. 

**📖 For detailed step-by-step instructions, see [EMAILJS_SETUP.md](EMAILJS_SETUP.md)**

**Quick Setup:**
1. Create an EmailJS account at [https://www.emailjs.com/](https://www.emailjs.com/)
2. Set up an email service (Gmail, Outlook, etc.)
3. Create an email template with variables: `{{name}}`, `{{email}}`, `{{phone}}`, `{{message}}`
4. Get your Public Key from Account settings
5. Update the `EMAILJS_CONFIG` object in `script.js` with your credentials

The form will automatically validate input and send emails through EmailJS once configured.

### Portfolio Images

Before/after images will be provided in continued development. The portfolio page structure is ready to accept images - simply replace the placeholder divs in `portfolio.html` with actual image elements:

```html
<div class="portfolio-image">
    <img src="path/to/before-after-image.jpg" alt="Portfolio transformation">
    <!-- ... -->
</div>
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2024 What a Bleach. All rights reserved.

