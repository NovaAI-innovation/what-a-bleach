// Mobile Navigation Toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        
        // Animate hamburger icon
        const spans = navToggle.querySelectorAll('span');
        if (navMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    // Close menu when clicking on a link
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const spans = navToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
            const spans = navToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
}

// EmailJS Configuration
// TODO: Replace these with your actual EmailJS credentials
// Get these from https://dashboard.emailjs.com/admin
const EMAILJS_CONFIG = {
    SERVICE_ID: 'service_n3dxk6m',      // Your EmailJS Service ID
    TEMPLATE_ID: 'template_6o33cl4',    // Your EmailJS Template ID
    PUBLIC_KEY: 'OP2MvW5bZ2rcP2WLl'       // Your EmailJS Public Key
};

// Initialize EmailJS when the script loads
if (typeof emailjs !== 'undefined') {
    emailjs.init({
        publicKey: EMAILJS_CONFIG.PUBLIC_KEY,
    });
}

// Contact Form Handling with EmailJS
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values for validation
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const message = document.getElementById('message').value.trim();

        // Basic validation
        if (!name || !email || !message) {
            showFormMessage('Please fill in all required fields.', 'error');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showFormMessage('Please enter a valid email address.', 'error');
            return;
        }

        // Check if EmailJS is loaded and configured
        if (typeof emailjs === 'undefined') {
            showFormMessage('Email service is not available. Please try again later.', 'error');
            return;
        }

        // Check if credentials are configured
        if (EMAILJS_CONFIG.SERVICE_ID === 'YOUR_SERVICE_ID' || 
            EMAILJS_CONFIG.TEMPLATE_ID === 'YOUR_TEMPLATE_ID' || 
            EMAILJS_CONFIG.PUBLIC_KEY === 'YOUR_PUBLIC_KEY') {
            showFormMessage('Email service is not configured. Please contact the website administrator.', 'error');
            console.warn('EmailJS credentials not configured. Please update EMAILJS_CONFIG in script.js');
            return;
        }

        // Disable submit button to prevent multiple submissions
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalButtonText = submitButton.textContent;
        submitButton.disabled = true;
        submitButton.textContent = 'Sending...';

        // Send email using EmailJS
        emailjs.sendForm(
            EMAILJS_CONFIG.SERVICE_ID,
            EMAILJS_CONFIG.TEMPLATE_ID,
            contactForm,
            {
                publicKey: EMAILJS_CONFIG.PUBLIC_KEY,
            }
        ).then(
            function(response) {
                console.log('Email sent successfully!', response.status, response.text);
                showFormMessage('Thank you for your message! We will get back to you soon.', 'success');
                
                // Reset form
                contactForm.reset();
                
                // Re-enable submit button
                submitButton.disabled = false;
                submitButton.textContent = originalButtonText;
                
                // Clear message after 5 seconds
                setTimeout(() => {
                    if (formMessage) {
                        formMessage.style.display = 'none';
                    }
                }, 5000);
            },
            function(error) {
                console.error('Email sending failed:', error);
                showFormMessage('Sorry, there was an error sending your message. Please try again or contact us directly.', 'error');
                
                // Re-enable submit button
                submitButton.disabled = false;
                submitButton.textContent = originalButtonText;
            }
        );
    });
}

function showFormMessage(message, type) {
    if (formMessage) {
        formMessage.textContent = message;
        formMessage.className = `form-message ${type}`;
        formMessage.style.display = 'block';
        
        // Scroll to message
        formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

// Portfolio Filtering
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

if (filterButtons.length > 0 && portfolioItems.length > 0) {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            // Get filter value
            const filterValue = button.getAttribute('data-filter');
            
            // Filter portfolio items
            portfolioItems.forEach(item => {
                if (filterValue === 'all') {
                    item.classList.remove('hidden');
                } else {
                    const itemCategory = item.getAttribute('data-category');
                    if (itemCategory === filterValue) {
                        item.classList.remove('hidden');
                    } else {
                        item.classList.add('hidden');
                    }
                }
            });
        });
    });
}

// Portfolio Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxClose = document.querySelector('.lightbox-close');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxDescription = document.getElementById('lightboxDescription');
const viewButtons = document.querySelectorAll('.view-btn');

// Open lightbox when clicking portfolio items or view buttons
if (portfolioItems.length > 0) {
    portfolioItems.forEach(item => {
        item.addEventListener('click', (e) => {
            // Don't open if clicking the filter buttons
            if (e.target.classList.contains('filter-btn')) return;
            
            const overlay = item.querySelector('.portfolio-overlay');
            const img = item.querySelector('.portfolio-image img');
            if (overlay && img) {
                const title = overlay.querySelector('h3')?.textContent || 'Portfolio Item';
                const description = overlay.querySelector('p')?.textContent || 'Hair transformation work';
                const imageSrc = img.getAttribute('src');
                const imageAlt = img.getAttribute('alt') || 'Portfolio image';
                
                openLightbox(title, description, imageSrc, imageAlt);
            }
        });
    });
}

if (viewButtons.length > 0) {
    viewButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent portfolio item click
            
            const item = button.closest('.portfolio-item');
            const overlay = item.querySelector('.portfolio-overlay');
            const img = item.querySelector('.portfolio-image img');
            if (overlay && img) {
                const title = overlay.querySelector('h3')?.textContent || 'Portfolio Item';
                const description = overlay.querySelector('p')?.textContent || 'Hair transformation work';
                const imageSrc = img.getAttribute('src');
                const imageAlt = img.getAttribute('alt') || 'Portfolio image';
                
                openLightbox(title, description, imageSrc, imageAlt);
            }
        });
    });
}

function openLightbox(title, description, imageSrc, imageAlt) {
    if (lightbox && lightboxTitle && lightboxDescription) {
        lightboxTitle.textContent = title;
        lightboxDescription.textContent = description;
        
        // Update lightbox image
        const lightboxImageContainer = document.querySelector('.lightbox-image');
        if (lightboxImageContainer && imageSrc) {
            // Remove placeholder if exists
            const placeholder = lightboxImageContainer.querySelector('.lightbox-placeholder');
            if (placeholder) {
                placeholder.remove();
            }
            
            // Check if image already exists, if not create it
            let lightboxImg = lightboxImageContainer.querySelector('img');
            if (!lightboxImg) {
                lightboxImg = document.createElement('img');
                lightboxImg.style.width = '100%';
                lightboxImg.style.height = '100%';
                lightboxImg.style.objectFit = 'contain';
                lightboxImageContainer.appendChild(lightboxImg);
            }
            
            lightboxImg.src = imageSrc;
            lightboxImg.alt = imageAlt || 'Portfolio image';
        }
        
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }
}

// Close lightbox
if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
}

if (lightbox) {
    // Close when clicking outside the content
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Close with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });
}

function closeLightbox() {
    if (lightbox) {
        lightbox.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling
    }
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href.length > 1) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Add scroll animation on page load
window.addEventListener('load', () => {
    const animatedElements = document.querySelectorAll('.service-card, .work-item, .why-item, .expertise-item');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'translateY(30px)';
                entry.target.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, 100);
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(element => {
        observer.observe(element);
    });
});

// Add active state to navigation based on current page
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
const navLinks = document.querySelectorAll('.nav-menu a');

navLinks.forEach(link => {
    const linkHref = link.getAttribute('href');
    if (linkHref === currentPage || (currentPage === '' && linkHref === 'index.html')) {
        link.classList.add('active');
    } else {
        link.classList.remove('active');
    }
});

