// ============================================
// Header Scroll Effect
// ============================================
const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// ============================================
// Mobile Menu Toggle
// ============================================
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileMenuToggle.classList.remove('active');
    });
});

// ============================================
// Active Navigation Link
// ============================================
const sections = document.querySelectorAll('.section, .hero');
const navLinksAll = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinksAll.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ============================================
// Software Data
// ============================================
const softwareData = [
    {
        name: 'Adobe Photoshop',
        version: '2024.1',
        size: '2.5 GB',
        description: 'ویرایشگر تصویر حرفه‌ای با قابلیت‌های پیشرفته',
        category: 'گرافیک',
        rating: 4.8,
        icon: '🎨'
    },
    {
        name: 'Microsoft Office',
        version: '2024',
        size: '4.2 GB',
        description: 'مجموعه کامل نرم‌افزارهای اداری',
        category: 'اداری',
        rating: 4.7,
        icon: '💼'
    },
    {
        name: 'Visual Studio Code',
        version: '1.85.0',
        size: '150 MB',
        description: 'ویرایشگر کد منبع باز و قدرتمند',
        category: 'ابزار',
        rating: 4.9,
        icon: '💻'
    },
    {
        name: 'Chrome Browser',
        version: '120.0',
        size: '120 MB',
        description: 'مرورگر وب سریع و امن',
        category: 'اینترنت',
        rating: 4.6,
        icon: '🌐'
    },
    {
        name: 'VLC Media Player',
        version: '3.0.20',
        size: '45 MB',
        description: 'پخش‌کننده رسانه همه‌کاره',
        category: 'صوتی و تصویری',
        rating: 4.8,
        icon: '🎵'
    },
    {
        name: 'WinRAR',
        version: '6.24',
        size: '3.5 MB',
        description: 'فشرده‌سازی و استخراج فایل‌ها',
        category: 'ابزار',
        rating: 4.5,
        icon: '📦'
    },
    {
        name: 'Steam',
        version: 'Latest',
        size: '2 MB',
        description: 'پلتفرم بازی و سرگرمی',
        category: 'بازی',
        rating: 4.7,
        icon: '🎮'
    },
    {
        name: 'Discord',
        version: 'Latest',
        size: '80 MB',
        description: 'چت و ارتباط صوتی برای گیمرها',
        category: 'اینترنت',
        rating: 4.6,
        icon: '💬'
    },
    {
        name: 'Spotify',
        version: '1.2.15',
        size: '100 MB',
        description: 'پخش موسیقی و پادکست',
        category: 'صوتی و تصویری',
        rating: 4.5,
        icon: '🎶'
    },
    {
        name: 'AutoCAD',
        version: '2024',
        size: '6.5 GB',
        description: 'طراحی و نقشه‌کشی حرفه‌ای',
        category: 'گرافیک',
        rating: 4.9,
        icon: '📐'
    },
    {
        name: 'Zoom',
        version: '5.17.0',
        size: '60 MB',
        description: 'ویدیو کنفرانس و جلسات آنلاین',
        category: 'اینترنت',
        rating: 4.4,
        icon: '📹'
    },
    {
        name: 'Notion',
        version: '2.1.0',
        size: '150 MB',
        description: 'ابزار مدیریت پروژه و یادداشت',
        category: 'اداری',
        rating: 4.7,
        icon: '📝'
    }
];

// ============================================
// Generate Software Cards
// ============================================
function generateSoftwareCard(software) {
    const stars = '⭐'.repeat(Math.floor(software.rating));
    const halfStar = software.rating % 1 >= 0.5 ? '⭐' : '';
    
    return `
        <div class="software-card fade-in">
            <div class="software-header">
                <div class="software-icon">${software.icon}</div>
                <div class="software-info">
                    <h3>${software.name}</h3>
                    <div class="software-meta">
                        <span>نسخه ${software.version}</span>
                        <span>•</span>
                        <span>${software.size}</span>
                    </div>
                </div>
            </div>
            <p class="software-description">${software.description}</p>
            <div class="software-footer">
                <button class="download-btn">دانلود</button>
                <div class="software-rating">
                    ${stars}${halfStar} ${software.rating}
                </div>
            </div>
        </div>
    `;
}

// ============================================
// Render Software Grid
// ============================================
const softwareGrid = document.getElementById('softwareGrid');
if (softwareGrid) {
    softwareData.forEach((software, index) => {
        setTimeout(() => {
            const card = document.createElement('div');
            card.innerHTML = generateSoftwareCard(software);
            softwareGrid.appendChild(card.firstElementChild);
        }, index * 100);
    });
}

// ============================================
// Render Popular Software
// ============================================
const popularGrid = document.getElementById('popularGrid');
if (popularGrid) {
    const popularSoftware = softwareData.slice(0, 6);
    popularSoftware.forEach((software, index) => {
        setTimeout(() => {
            const card = document.createElement('div');
            card.innerHTML = generateSoftwareCard(software);
            popularGrid.appendChild(card.firstElementChild);
        }, index * 100);
    });
}

// ============================================
// Download Button Handler
// ============================================
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('download-btn')) {
        e.preventDefault();
        const card = e.target.closest('.software-card');
        const softwareName = card.querySelector('h3').textContent;
        
        // Animation effect
        e.target.style.transform = 'scale(0.95)';
        setTimeout(() => {
            e.target.style.transform = 'scale(1.05)';
            setTimeout(() => {
                e.target.style.transform = 'scale(1)';
            }, 200);
        }, 100);
        
        // Simulate download (in real app, this would trigger actual download)
        console.log(`Downloading: ${softwareName}`);
        
        // Show notification (you can enhance this with a toast notification)
        alert(`در حال دانلود: ${softwareName}`);
    }
});

// ============================================
// Category Card Click Handler
// ============================================
const categoryCards = document.querySelectorAll('.category-card');
categoryCards.forEach(card => {
    card.addEventListener('click', () => {
        const categoryName = card.querySelector('span').textContent;
        console.log(`Filtering by category: ${categoryName}`);
        // In a real app, this would filter the software grid
    });
});

// ============================================
// Smooth Scroll for Anchor Links
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// Form Submission Handler
// ============================================
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Animation
        const submitBtn = contactForm.querySelector('.btn-primary');
        submitBtn.textContent = 'در حال ارسال...';
        submitBtn.disabled = true;
        
        // Simulate form submission
        setTimeout(() => {
            submitBtn.textContent = 'ارسال شد ✓';
            submitBtn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
            
            setTimeout(() => {
                contactForm.reset();
                submitBtn.textContent = 'ارسال پیام';
                submitBtn.disabled = false;
                submitBtn.style.background = '';
            }, 2000);
        }, 1500);
    });
}

// ============================================
// Intersection Observer for Animations
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all sections and cards
document.querySelectorAll('.section, .software-card, .category-large-card, .tutorial-card, .blog-card').forEach(el => {
    observer.observe(el);
});

// ============================================
// Dynamic Background Gradient Shift
// ============================================
let gradientShift = 0;
function animateGradient() {
    gradientShift += 0.5;
    const overlay = document.querySelector('.gradient-overlay');
    if (overlay) {
        overlay.style.background = `
            linear-gradient(${gradientShift}deg, rgba(102, 126, 234, 0.05) 0%, transparent 50%),
            linear-gradient(${gradientShift + 180}deg, rgba(168, 85, 247, 0.05) 0%, transparent 50%)
        `;
    }
    requestAnimationFrame(animateGradient);
}

// Start gradient animation
animateGradient();

// ============================================
// Add Particle Effects to Hero
// ============================================
function createParticle() {
    const particle = document.createElement('div');
    particle.style.position = 'absolute';
    particle.style.width = Math.random() * 4 + 2 + 'px';
    particle.style.height = particle.style.width;
    particle.style.background = `rgba(${Math.random() > 0.5 ? '102, 126, 234' : '168, 85, 247'}, ${Math.random() * 0.5 + 0.3})`;
    particle.style.borderRadius = '50%';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.pointerEvents = 'none';
    particle.style.animation = `float ${Math.random() * 4 + 3}s ease-in-out infinite`;
    particle.style.animationDelay = Math.random() * 2 + 's';
    
    const heroParticles = document.querySelector('.hero-particles');
    if (heroParticles) {
        heroParticles.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 5000);
    }
}

// Create particles periodically
setInterval(createParticle, 300);

// ============================================
// Performance Optimization
// ============================================
// Throttle scroll events
function throttle(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply throttling to scroll handlers
window.addEventListener('scroll', throttle(() => {
    // Scroll handlers are already optimized
}, 100));

