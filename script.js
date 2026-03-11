// Theme toggle + navigation + animations

document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;
    if (!body) return;
    const themeToggle = document.getElementById('theme-toggle');
    const navLinks = document.querySelectorAll('.nav-link');
    const rolesTarget = document.getElementById('hero-roles-text');

    // Helper to set theme
    const applyTheme = (theme) => {
        if (!body) return;
        if (theme === 'dark') {
            body.classList.add('dark');
            if (themeToggle) {
                themeToggle.innerHTML = '<span class="theme-toggle-knob"></span><i class="fas fa-sun"></i>';
            }
        } else {
            body.classList.remove('dark');
            if (themeToggle) {
                themeToggle.innerHTML = '<span class="theme-toggle-knob"></span><i class="fas fa-moon"></i>';
            }
        }
    };

    // Initialize theme from localStorage or prefers-color-scheme
    const stored = window.localStorage.getItem('theme');
    if (stored === 'light' || stored === 'dark') {
        applyTheme(stored);
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        applyTheme('dark');
    } else {
        applyTheme('light');
    }

    // Toggle on click
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const isDark = body.classList.contains('dark');
            const next = isDark ? 'light' : 'dark';
            applyTheme(next);
            window.localStorage.setItem('theme', next);
        });
    }

    // Typed roles animation
    if (rolesTarget) {
        const roles = [
            'agentic AI systems for real-world impact',
            'LLM-powered workflows for engineers',
            'distributed backends for trading & cloud',
            'multi-agent orchestration for chip design',
            'ML pipelines that ship to production'
        ];

        let roleIndex = 0;
        let charIndex = 0;
        let deleting = false;

        const typeSpeed = 65;
        const deleteSpeed = 40;
        const holdDuration = 1600;

        const tick = () => {
            const current = roles[roleIndex];

            if (!deleting) {
                rolesTarget.textContent = current.slice(0, charIndex + 1);
                charIndex++;
                if (charIndex === current.length) {
                    deleting = true;
                    setTimeout(tick, holdDuration);
                    return;
                }
            } else {
                rolesTarget.textContent = current.slice(0, charIndex - 1);
                charIndex--;
                if (charIndex === 0) {
                    deleting = false;
                    roleIndex = (roleIndex + 1) % roles.length;
                }
            }

            setTimeout(tick, deleting ? deleteSpeed : typeSpeed);
        };

        tick();
    }

    // Smooth scrolling for in-page links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Intersection Observer for section reveal animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);

    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });

    // Experience cards: collapsible details
    const experienceItems = document.querySelectorAll('.experience-item');

    experienceItems.forEach(item => {
        const description = item.querySelector('.experience-description');
        if (!description) return;

        // Start collapsed
        description.classList.add('collapsed');

        // Create toggle button
        const toggleBtn = document.createElement('button');
        toggleBtn.type = 'button';
        toggleBtn.className = 'experience-toggle';
        toggleBtn.textContent = 'View more';

        let expanded = false;
        toggleBtn.addEventListener('click', () => {
            expanded = !expanded;
            description.classList.toggle('collapsed', !expanded);
            description.classList.toggle('expanded', expanded);
            toggleBtn.textContent = expanded ? 'View less' : 'View more';
        });

        const techRow = item.querySelector('.experience-tech') || item.querySelector('.experience-header');
        if (techRow && techRow.parentNode) {
            techRow.parentNode.insertBefore(toggleBtn, description);
        }
    });

    // Project card hover effect (slight scale)
    document.querySelectorAll('.project-card').forEach(card => {
        if (!card) return;
        card.addEventListener('mouseenter', function () {
            if (this && this.style) this.style.transform = 'translateY(-10px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function () {
            if (this && this.style) this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Parallax effect for hero section
    window.addEventListener('scroll', () => {
        const hero = document.querySelector('.hero');
        if (!hero || !hero.style) return;
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.3;
        hero.style.transform = `translateY(${rate}px)`;
    });

    // Active navigation link highlighting
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section[id]');
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.pageYOffset >= sectionTop - 250) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
});



// Form submission handling
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const subject = this.querySelectorAll('input[type="text"]')[1].value;
        const message = this.querySelector('textarea').value;
        
        if (!name || !email || !subject || !message) {
            alert('Please fill in all fields');
            return;
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address');
            return;
        }
        
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            alert('Thank you for your message! I\'ll get back to you soon.');
            this.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
}

// Lazy loading for images (if you add real images later)
const images = document.querySelectorAll('img[data-src]');
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.classList.remove('lazy');
            imageObserver.unobserve(img);
        }
    });
});

images.forEach(img => imageObserver.observe(img));