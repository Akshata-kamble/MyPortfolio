// Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

// Check for saved user preference, if any, on load of the website
const currentTheme = localStorage.getItem('theme');

// If the current theme in localStorage is "dark" OR the user's system preference is dark and no theme is set in localStorage
if (currentTheme === 'dark' || (!currentTheme && prefersDarkScheme.matches)) {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
} else {
    document.documentElement.setAttribute('data-theme', 'light');
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
}

// Toggle theme when button is clicked
themeToggle.addEventListener('click', () => {
    let theme = document.documentElement.getAttribute('data-theme');
    if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
});

// Listen for changes in the OS theme preference
prefersDarkScheme.addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) { // Only change if user hasn't made a manual selection
        if (e.matches) {
            document.documentElement.setAttribute('data-theme', 'dark');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        }
    }
});

// Navigation and other scripts
document.addEventListener('DOMContentLoaded', function() {
                      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    // Update theme icon
    const themeIcon = document.querySelector('.theme-icon');
    if (themeIcon) {
        themeIcon.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
    }
    
    // Toggle theme on button click
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            const themeIcon = document.querySelector('.theme-icon');
            if (themeIcon) {
                themeIcon.textContent = newTheme === 'dark' ? '☀️' : '🌙';
            }
        });
    }
    
    // Simple anchor link handling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId && targetId !== '#') {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    const header = document.querySelector('.header');
                    const headerHeight = header ? header.offsetHeight : 0;
                    const targetPosition = targetElement.offsetTop - headerHeight;
                    window.scrollTo(0, targetPosition);
                }
            }
        });
    });

    // Form validation
    const contactForm = document.querySelector('.contact-form') || document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const subject = formData.get('subject');
            const message = formData.get('message');
            
            // Simple validation
            if (!name || !email || !subject || !message) {
                alert('Please fill in all fields.');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }
            
            // Form submission
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            
            // Simulate form submission
            setTimeout(() => {
                alert('Thank you for your message! I\'ll get back to you soon.');
                contactForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1000);
        });
    }
});
    
    // Handle view demo buttons and project links
document.addEventListener('DOMContentLoaded', function() {
    // Handle view demo buttons
    document.querySelectorAll('.btn-view-demo[data-video]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const url = btn.getAttribute('data-video');
            if (url) {
                window.open(url, '_blank', 'noopener');
            }
        });
    });

    // Handle project links
    document.querySelectorAll('.project-links a[aria-label="View Project"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const url = link.dataset.video || link.getAttribute('data-video') || link.getAttribute('href');
            if (url && url !== '#') {
                e.preventDefault();
                window.open(url, '_blank', 'noopener');
            }
        });
    });
});

// Certifications Tabs and Carousel
function initCertifications() {
    const certTabs = document.querySelectorAll('.cert-tab');
    const certSections = {
        'technical': document.getElementById('technical-certs'),
        'non-technical': document.getElementById('non-technical-certs')
    };

    // Initialize carousel
    let currentSlide = 0;
    const slides = document.querySelectorAll('.cert-card');
    const totalSlides = slides.length;
    
    function showSlide(index) {
        if (index >= totalSlides) {
            currentSlide = 0;
        } else if (index < 0) {
            currentSlide = totalSlides - 1;
        } else {
            currentSlide = index;
        }
        
        const offset = -currentSlide * 100;
        const track = document.querySelector('.cert-slide');
        if (track) {
            track.style.transform = `translateX(${offset}%)`;
        }
    }
    
    // Handle tab switching
    certTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Update active tab
            certTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Show corresponding section
            const tabId = tab.getAttribute('data-tab');
            Object.values(certSections).forEach(section => {
                if (section) section.style.display = 'none';
            });
            if (certSections[tabId]) {
                certSections[tabId].style.display = 'block';
            }
            
            // Reset carousel position when switching tabs
            if (tabId === 'technical') {
                currentSlide = 0;
                showSlide(0);
            }
        });
    });
    
    // Carousel navigation
    const prevBtn = document.querySelector('.carousel-nav.prev');
    const nextBtn = document.querySelector('.carousel-nav.next');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));
    }
    
    // Auto-advance carousel
    let carouselInterval = setInterval(() => {
        if (document.querySelector('.cert-tab.active')?.getAttribute('data-tab') === 'technical') {
            showSlide(currentSlide + 1);
        }
    }, 5000);
    
    // Pause carousel on hover
    const carousel = document.querySelector('.cert-carousel');
    if (carousel) {
        carousel.addEventListener('mouseenter', () => {
            clearInterval(carouselInterval);
        });
        
        carousel.addEventListener('mouseleave', () => {
            carouselInterval = setInterval(() => {
                if (document.querySelector('.cert-tab.active')?.getAttribute('data-tab') === 'technical') {
                    showSlide(currentSlide + 1);
                }
            }, 5000);
        });
    }
    
    // Show first tab by default
    if (certTabs.length > 0) {
        certTabs[0].click();
    }
}

// Resume Modal
function initResumeModal() {
    const modal = document.getElementById('resume-modal');
    const viewResumeBtn = document.querySelector('.resume-button');
    const closeModalBtn = document.querySelector('.close-modal');
    
    if (!modal || !viewResumeBtn) return;
    
    // Open modal when clicking the resume button
    viewResumeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    });
    
    // Close modal when clicking the close button
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            modal.style.display = 'none';
            document.body.style.overflow = '';
        });
    }
    
    // Close modal when clicking outside the modal content
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = '';
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'flex') {
            modal.style.display = 'none';
            document.body.style.overflow = '';
        }
    });
}

// Parallax removed to keep header and layout perfectly stable on scroll

// Add active class to navigation links based on scroll position
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Add CSS for active nav link
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: #2563eb !important;
    }
    .nav-link.active::after {
        width: 100% !important;
    }
`;
document.head.appendChild(style);

// Counter animation for stats
function animateCounters() {
    const counters = document.querySelectorAll('.stat h3');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent);
        const increment = target / 100;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current) + (counter.textContent.includes('+') ? '+' : '') + (counter.textContent.includes('%') ? '%' : '');
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target + (counter.textContent.includes('+') ? '+' : '') + (counter.textContent.includes('%') ? '%' : '');
            }
        };
        
        updateCounter();
    });
}

// Trigger counter animation when stats section is visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats');
if (statsSection) {
    statsObserver.observe(statsSection);
}

// ===== Projects Filtering =====
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const filter = button.getAttribute('data-filter');
        
        projectCards.forEach((card, index) => {
            if (filter === 'all' || card.getAttribute('data-category') === filter) {
                card.style.display = 'block';
                // Add animation delay based on index for staggered effect
                card.style.animation = `fadeInUp 0.6s ease ${index * 0.1}s forwards`;
            } else {
                card.style.animation = 'none';
                card.style.display = 'none';
            }
        });
    });
});

// ===== Project Modal =====
const projectLinks = document.querySelectorAll('.project-link[aria-label="View Project"]');
const modal = document.createElement('div');
modal.className = 'project-modal';
modal.innerHTML = `
    <div class="modal-content">
        <button class="modal-close" aria-label="Close Modal">
            <i class="fas fa-times"></i>
        </button>
        <div class="modal-body">
            <!-- Modal content will be dynamically inserted here -->
        </div>
    </div>
`;
document.body.appendChild(modal);

// Sample project data (in a real app, this would come from a database or API)
const projectsData = {
    'ecommerce-website': {
        title: 'E-commerce Website',
        description: 'A full-featured e-commerce platform with product listings, shopping cart, and secure checkout process. Built with modern web technologies to provide a seamless shopping experience.',
        features: [
            'User authentication and authorization',
            'Product catalog with categories and search',
            'Shopping cart functionality',
            'Secure payment integration',
            'Order tracking system',
            'Admin dashboard for inventory management'
        ],
        tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Redux', 'Stripe'],
        demoUrl: '#',
        githubUrl: '#',
        image: 'https://via.placeholder.com/800x500'
    },
    'task-manager': {
        title: 'Task Manager',
        description: 'A desktop application for managing daily tasks with an intuitive interface. Organize your work, set priorities, and track your productivity.',
        features: [
            'Create, edit, and delete tasks',
            'Set due dates and priorities',
            'Categorize tasks with tags',
            'Search and filter functionality',
            'Data persistence with SQLite',
            'Responsive JavaFX interface'
        ],
        tags: ['Java', 'JavaFX', 'SQLite', 'CSS'],
        demoUrl: '#',
        githubUrl: '#',
        image: 'https://via.placeholder.com/800x500'
    },
    'weather-dashboard': {
        title: 'Weather Dashboard',
        description: 'A real-time weather application that provides current weather conditions and 5-day forecast for any location using the OpenWeather API.',
        features: [
            'Current weather conditions with icons',
            '5-day weather forecast',
            'Location search functionality',
            'Responsive design for all devices',
            'Temperature unit toggle (Celsius/Fahrenheit)',
            'Local storage for saved locations'
        ],
        tags: ['JavaScript', 'API', 'Bootstrap', 'Local Storage'],
        demoUrl: '#',
        githubUrl: '#',
        image: 'https://via.placeholder.com/800x500'
    }
};

// Open modal when clicking on project links
projectLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const projectCard = link.closest('.project-card');
        const projectId = projectCard.getAttribute('data-id') || 
                         projectCard.querySelector('.project-title').textContent.toLowerCase().replace(/\s+/g, '-');
        
        if (projectsData[projectId]) {
            openProjectModal(projectsData[projectId]);
        } else {
            // Fallback for projects without detailed data
            openProjectModal({
                title: projectCard.querySelector('.project-title').textContent,
                description: projectCard.querySelector('.project-description').textContent,
                tags: Array.from(projectCard.querySelectorAll('.tag')).map(tag => tag.textContent),
                image: projectCard.querySelector('.project-img').src,
                demoUrl: link.href,
                githubUrl: projectCard.querySelector('.project-link[aria-label="View Code"]').href || '#'
            });
        }
    });
});

// Function to open project modal
function openProjectModal(project) {
    const modalBody = modal.querySelector('.modal-body');
    
    // Create modal content
    modalBody.innerHTML = `
        <div class="modal-image">
            <img src="${project.image}" alt="${project.title}">
        </div>
        <h2 class="modal-title">${project.title}</h2>
        <p class="modal-description">${project.description}</p>
        
        ${project.features ? `
        <div class="modal-features">
            <h4>Key Features</h4>
            <ul>
                ${project.features.map(feature => `<li>${feature}</li>`).join('')}
            </ul>
        </div>` : ''}
        
        <div class="modal-tags">
            ${project.tags.map(tag => `<span class="modal-tag">${tag}</span>`).join('')}
        </div>
        
        <div class="modal-actions">
            <a href="${project.demoUrl}" class="modal-btn primary" target="_blank" rel="noopener noreferrer">
                <span>View Live Demo</span>
                <i class="fas fa-external-link-alt"></i>
            </a>
            <a href="${project.githubUrl}" class="modal-btn secondary" target="_blank" rel="noopener noreferrer">
                <span>View on GitHub</span>
                <i class="fab fa-github"></i>
            </a>
        </div>
    `;
    
    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent scrolling when modal is open
}

// Close modal when clicking the close button or outside the modal
modal.querySelector('.modal-close').addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = ''; // Re-enable scrolling
}

// Initialize project cards with IDs for modal functionality
document.querySelectorAll('.project-card').forEach((card, index) => {
    if (!card.getAttribute('data-id')) {
        const title = card.querySelector('.project-title').textContent;
        const id = title.toLowerCase().replace(/\s+/g, '-');
        card.setAttribute('data-id', id);
    }
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Add CSS for loading animation
const loadingStyle = document.createElement('style');
loadingStyle.textContent = `
    body {
        opacity: 0;
        transition: opacity 0.5s ease;
    }
    body.loaded {
        opacity: 1;
    }
`;
document.head.appendChild(loadingStyle);
