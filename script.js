// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Remove loading class immediately
    document.body.classList.remove('loading');
    
    // Initialize all animations
    initHeroAnimations();
    initProblemsAnimations();
    initCostBreakdownAnimations();
    initScrollIndicator();
    initMobileSidebar(); // Initialize mobile sidebar
    createParticles();
    initDarkMode(); // Initialize dark mode
    
    console.log('All animations initialized');
});

// Dark mode toggle functionality
function initDarkMode() {
    const darkModeToggle = document.getElementById('darkModeToggle');
    const body = document.body;
    
    // Check if dark mode was previously enabled
    if (localStorage.getItem('darkMode') === 'enabled') {
        body.classList.add('dark-mode');
    }
    
    // Add click event listener to the toggle button
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', function() {
            // Toggle dark mode class on body
            body.classList.toggle('dark-mode');
            
            // Save the user's preference
            if (body.classList.contains('dark-mode')) {
                localStorage.setItem('darkMode', 'enabled');
            } else {
                localStorage.setItem('darkMode', 'disabled');
            }
        });
    }
}

// Hero Section Animations
function initHeroAnimations() {
    console.log('Initializing hero animations');
    
    // Hero title animation
    gsap.fromTo('.hero h1', 
        {
            opacity: 0,
            y: 100,
            scale: 0.9
        },
        {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '.hero',
                start: 'top 80%',
                end: 'bottom 60%',
                toggleActions: 'play none none reverse'
            }
        }
    );
    
    // Hero description animation
    gsap.fromTo('.hero-description', 
        {
            opacity: 0,
            x: 50
        },
        {
            opacity: 1,
            x: 0,
            duration: 0.8,
            ease: 'power2.out',
            delay: 0.3,
            scrollTrigger: {
                trigger: '.hero',
                start: 'top 80%',
                end: 'bottom 60%',
                toggleActions: 'play none none reverse'
            }
        }
    );
    
    // Scroll indicator animation
    gsap.fromTo('.scroll-indicator', 
        {
            opacity: 0,
            scale: 0
        },
        {
            opacity: 1,
            scale: 1,
            duration: 0.6,
            ease: 'back.out(1.7)',
            delay: 0.6,
            scrollTrigger: {
                trigger: '.hero',
                start: 'top 80%',
                end: 'bottom 60%',
                toggleActions: 'play none none reverse'
            }
        }
    );
}

// Problems Section Animations
function initProblemsAnimations() {
    console.log('Initializing problems animations');
    
    // Check if elements exist
    const title = document.querySelector('.problems-section .title');
    const quoteCards = document.querySelectorAll('.quote-card');
    
    if (!title) {
        console.warn('Title element not found');
        return;
    }
    
    if (quoteCards.length === 0) {
        console.warn('Quote cards not found');
        return;
    }
    
    // Title animation
    gsap.fromTo(title, 
        {
            opacity: 0,
            y: 60
        },
        {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: title,
                start: 'top 90%',
                end: 'bottom 60%',
                toggleActions: 'play none none reverse'
            }
        }
    );
    
    // Quote cards animations
    quoteCards.forEach((card, index) => {
        // Main card entrance
        gsap.fromTo(card,
            {
                opacity: 0,
                y: 100,
                scale: 0.8
            },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.8,
                ease: 'power2.out',
                delay: index * 0.1,
                scrollTrigger: {
                    trigger: card,
                    start: 'top 90%',
                    end: 'bottom 60%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
        
        // Quote mark animation
        const quoteMark = card.querySelector('.quote-mark');
        if (quoteMark) {
            gsap.fromTo(quoteMark,
                {
                    scale: 0,
                    rotation: -90
                },
                {
                    scale: 1,
                    rotation: 0,
                    duration: 0.6,
                    ease: 'back.out(1.7)',
                    delay: index * 0.1 + 0.2,
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 85%',
                        end: 'bottom 60%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        }
        
        // Step number animation
        const stepNumber = card.querySelector('.step-number');
        if (stepNumber) {
            gsap.fromTo(stepNumber,
                {
                    opacity: 0,
                    scale: 0
                },
                {
                    opacity: 1,
                    scale: 1,
                    duration: 0.4,
                    ease: 'back.out(2)',
                    delay: index * 0.1 + 0.3,
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 85%',
                        end: 'bottom 60%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        }
        
        // Text elements animation
        const quoteTitle = card.querySelector('.quote-title');
        const quoteText = card.querySelector('.quote-text');
        
        if (quoteTitle && quoteText) {
            const textElements = [quoteTitle, quoteText];
            gsap.fromTo(textElements,
                {
                    opacity: 0,
                    x: -40
                },
                {
                    opacity: 1,
                    x: 0,
                    duration: 0.6,
                    ease: 'power2.out',
                    stagger: 0.1,
                    delay: index * 0.1 + 0.4,
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 85%',
                        end: 'bottom 60%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        }
        
        // Icon animation
        const icon = card.querySelector('.icon');
        if (icon) {
            gsap.fromTo(icon,
                {
                    scale: 0,
                    rotation: -180
                },
                {
                    scale: 1,
                    rotation: 0,
                    duration: 0.5,
                    ease: 'back.out(1.7)',
                    delay: index * 0.1 + 0.5,
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 85%',
                        end: 'bottom 60%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        }
    });
}

// Cost Breakdown Section Animations
function initCostBreakdownAnimations() {
    console.log('Initializing cost breakdown animations');
    
    const mainContainer = document.querySelector('.main-container');
    if (!mainContainer) {
        console.warn('Main container not found');
        return;
    }
    
    // Create timeline
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: '.main-container',
            start: 'top 80%',
            end: 'bottom 60%',
            toggleActions: 'play none none reverse'
        }
    });
    
    // Heading animations
    tl.fromTo('.heading-section',
        {
            opacity: 0,
            y: 50
        },
        {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out"
        }
    )
    .fromTo('.heading-subtitle',
        {
            opacity: 0,
            y: 30
        },
        {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out"
        }, "-=0.6")
    
    // Infographic container
    .fromTo('.infographic',
        {
            opacity: 0,
            y: 40
        },
        {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out"
        }, "-=0.4")
    
    // Main circle animation
    .fromTo('.main-circle',
        {
            scale: 0,
            opacity: 0
        },
        {
            scale: 1,
            opacity: 1,
            duration: 0.6,
            ease: "back.out(1.7)"
        }, "-=0.4")
    
    // Connection line
    .fromTo('.connection-line',
        {
            width: 0,
            opacity: 0
        },
        {
            width: '100px',
            opacity: 1,
            duration: 0.8,
            ease: "power2.out"
        }, "-=0.2")
    
    // Steps animation
    .fromTo('.step',
        {
            opacity: 0,
            x: -50
        },
        {
            opacity: 1,
            x: 0,
            duration: 0.6,
            stagger: 0.15,
            ease: "power3.out"
        }, "-=0.3");
}

// Scroll Indicator
function initScrollIndicator() {
    const scrollIndicator = document.querySelector('.scroll-indicator');
    const problemsSection = document.querySelector('.problems-section');
    
    if (scrollIndicator && problemsSection) {
        scrollIndicator.addEventListener('click', () => {
            problemsSection.scrollIntoView({
                behavior: 'smooth'
            });
        });
        
        // Add pulsing animation
        gsap.to(scrollIndicator, {
            scale: 1.1,
            duration: 1,
            repeat: -1,
            yoyo: true,
            ease: 'power2.inOut'
        });
    }
}

// Create particles for background effects
function createParticles() {
    const container = document.querySelector('.background-effects');
    if (!container) {
        console.warn('Background effects container not found');
        return;
    }
    
    const particleCount = 20;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 50%;
            pointer-events: none;
        `;
        
        const size = Math.random() * 3 + 1;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        
        container.appendChild(particle);
        
        // Animate particles
        gsap.to(particle, {
            y: Math.random() * 100 - 50,
            x: Math.random() * 100 - 50,
            opacity: Math.random() * 0.6 + 0.2,
            duration: Math.random() * 8 + 4,
            repeat: -1,
            yoyo: true,
            ease: "power2.inOut"
        });
    }
}

// Mobile Sidebar Functionality
function initMobileSidebar() {
    const menuToggle = document.getElementById('menuToggle');
    const nav = document.querySelector('nav');
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebarOverlay');
    const sidebarClose = document.getElementById('sidebarClose');
    const sidebarLinks = document.querySelectorAll('.sidebar-nav a');
    
    // Check if elements exist
    if (!menuToggle || !nav) {
        console.warn('Menu toggle or nav not found');
        return;
    }
    
    // Function to toggle mobile menu
    function toggleMobileMenu() {
        nav.classList.toggle('active');
    }
    
    // Event listeners
    menuToggle.addEventListener('click', toggleMobileMenu);
    
    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-right a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
        });
    });
    
    // Sidebar functionality (if it exists)
    if (sidebar && sidebarOverlay && sidebarClose) {
        // Function to open sidebar
        function openSidebar() {
            sidebar.classList.add('active');
            sidebarOverlay.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent scrolling when sidebar is open
        }
        
        // Function to close sidebar
        function closeSidebar() {
            sidebar.classList.remove('active');
            sidebarOverlay.classList.remove('active');
            document.body.style.overflow = ''; // Re-enable scrolling
        }
        
        // Event listeners
        menuToggle.addEventListener('click', openSidebar);
        sidebarClose.addEventListener('click', closeSidebar);
        sidebarOverlay.addEventListener('click', closeSidebar);
        
        // Close sidebar when a link is clicked
        sidebarLinks.forEach(link => {
            link.addEventListener('click', closeSidebar);
        });
        
        // Close sidebar on escape key press
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && sidebar.classList.contains('active')) {
                closeSidebar();
            }
        });
    }
    
    console.log('Mobile sidebar initialized');
}

// Enhanced image loading with fade-in effect
function setupImageLoading() {
    const images = document.querySelectorAll('.image-container img');
    
    images.forEach(img => {
        if (img.complete && img.naturalHeight !== 0) {
            img.classList.add('loaded');
        } else {
            img.addEventListener('load', function() {
                setTimeout(() => {
                    this.classList.add('loaded');
                }, 100);
            });
            img.addEventListener('error', function() {
                console.warn('Image failed to load:', this.src);
                // You can set a fallback image here if needed
                this.style.display = 'none';
            });
        }
    });
}

// Container-7 Enhanced image loading with fade-in effect
function setupImageLoading7() {
    const images = document.querySelectorAll('.product-image-7');
    
    images.forEach(img => {
        if (img.complete && img.naturalHeight !== 0) {
            img.classList.add('loaded-7');
        } else {
            img.addEventListener('load', function() {
                setTimeout(() => {
                    this.classList.add('loaded-7');
                }, 100);
            });
            img.addEventListener('error', function() {
                console.warn('Container-7 product image failed to load:', this.src);
                // Fallback for product photography images
                this.style.display = 'none';
            });
        }
    });
}

// Page loading animation
window.addEventListener('load', function() {
    const loadingOverlay = document.getElementById('loadingOverlay');
    const loadingOverlay7 = document.getElementById('loadingOverlay7');
    setupImageLoading();
    setupImageLoading7();
    
    setTimeout(() => {
        if (loadingOverlay) loadingOverlay.style.display = 'none';
        if (loadingOverlay7) loadingOverlay7.style.display = 'none';
    }, 500);
});

// Refresh button functionality
const refreshBtn = document.getElementById('refreshBtn');
const loadingOverlay = document.getElementById('loadingOverlay');
if (refreshBtn && loadingOverlay) {
    refreshBtn.addEventListener('click', function() {
        refreshBtn.classList.add('spinning');
        loadingOverlay.style.display = 'flex';
        
        setTimeout(() => {
            refreshBtn.classList.remove('spinning');
            loadingOverlay.style.display = 'none';
            
            const magazinePage = document.querySelector('.magazine-page');
            if (magazinePage) {
                magazinePage.style.animation = 'none';
                
                setTimeout(() => {
                    magazinePage.style.animation = 'fadeInUp 1s ease-out';
                    setupImageLoading();
                }, 10);
            }
        }, 1500);
    });
}

// Container-7 Refresh button functionality
const refreshBtn7 = document.getElementById('refreshBtn7');
const loadingOverlay7 = document.getElementById('loadingOverlay7');
if (refreshBtn7 && loadingOverlay7) {
    refreshBtn7.addEventListener('click', function() {
        refreshBtn7.classList.add('spinning-7');
        loadingOverlay7.style.display = 'flex';
        
        setTimeout(() => {
            refreshBtn7.classList.remove('spinning-7');
            loadingOverlay7.style.display = 'none';
            
            const magazinePage7 = document.querySelector('.magazine-page-7');
            if (magazinePage7) {
                magazinePage7.style.animation = 'none';
                
                setTimeout(() => {
                    magazinePage7.style.animation = 'fadeInUp-7 1s ease-out';
                    setupImageLoading7();
                }, 10);
            }
        }, 1500);
    });
}

// Responsive text sizing based on screen size
function adjustTextSizes() {
    const vw = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0);
    const vh = Math.max(document.documentElement.clientHeight || 0, window.innerHeight || 0);
    
    // Dynamic adjustments based on viewport
    if (vw < 480) {
        document.documentElement.style.fontSize = '14px';
    } else if (vw < 768) {
        document.documentElement.style.fontSize = '15px';
    } else {
        document.documentElement.style.fontSize = '16px';
    }
}

// Orientation change handler
window.addEventListener('orientationchange', function() {
    setTimeout(() => {
        adjustTextSizes();
        setupImageLoading();
        setupImageLoading7();
    }, 500);
});

// Window resize handler
window.addEventListener('resize', adjustTextSizes);

// Initialize
adjustTextSizes();
setupImageLoading();
setupImageLoading7();

// Smooth scroll behavior
document.documentElement.style.scrollBehavior = 'smooth';

// Transparent navigation when video is playing
document.addEventListener('DOMContentLoaded', function() {
    const heroVideo = document.querySelector('.hero-video');
    const nav = document.querySelector('nav');
    
    // Function to check if video is playing
    function isVideoPlaying(video) {
        return !!(video.currentTime > 0 && !video.paused && !video.ended && video.readyState > 2);
    }
    
    // Function to update navigation transparency based on scroll position
    function updateNavTransparency() {
        const scrollPosition = window.scrollY;
        const heroHeight = document.querySelector('.hero').offsetHeight;
        
        if (scrollPosition < heroHeight - 100) {
            // When in hero section with video
            nav.classList.add('nav-transparent');
        } else {
            // When scrolled past hero section
            nav.classList.remove('nav-transparent');
        }
    }
    
    // Check video status and update navigation accordingly
    function checkVideoStatus() {
        if (heroVideo && isVideoPlaying(heroVideo)) {
            updateNavTransparency();
        }
    }
    
    // Initial check
    checkVideoStatus();
    
    // Update on scroll
    window.addEventListener('scroll', updateNavTransparency);
    
    // Update when video starts playing
    if (heroVideo) {
        heroVideo.addEventListener('play', function() {
            updateNavTransparency();
        });
        
        // Try to play the video (some browsers require user interaction)
        heroVideo.play().catch(function(error) {
            console.log('Video play failed:', error);
        });
    }
});

// Contact form submission
document.getElementById("contactForm")?.addEventListener("submit", function(e) {
    e.preventDefault(); // Stop normal form submit
    let form = e.target;
    let formData = new FormData(form);
    fetch(form.action, {
        method: "POST",
        body: formData
    }).then(response => {
        if (response.ok) {
            document.getElementById("formStatus").style.display = "block";
            form.reset();
        } else {
            alert("❌ Something went wrong. Please try again.");
        }
    }).catch(error => {
        alert("⚠ Error sending message.");
        console.error(error);
    });
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            target.scrollIntoView({
                 behavior: "smooth",
                block: "start"
            });
        }
    });
});

// Event listeners for refresh and resize
document.addEventListener('visibilitychange', function() {
    if (!document.hidden) {
        ScrollTrigger.refresh();
        refreshAnimations();
    }
});

window.addEventListener('focus', function() {
    ScrollTrigger.refresh();
    refreshAnimations();
});

window.addEventListener('resize', () => {
    ScrollTrigger.refresh();
});

// Additional utility functions
function refreshAnimations() {
    // Get all visible cards in viewport
    const visibleCards = gsap.utils.toArray('.quote-card').filter(card => {
        return isElementInViewport(card);
    });
    if (visibleCards.length > 0) {
        // Animate visible cards
        visibleCards.forEach((card, index) => {
            gsap.fromTo(card,
                { scale: 1 },
                {
                    scale: 1.03,
                    duration: 0.4,
                    ease: 'power2.out',
                    yoyo: true,
                    repeat: 1,
                    delay: index * 0.08
                }
            );
        });
    }
}

// Helper function to check if element is in viewport
function isElementInViewport(element) {
    const rect = element.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    return (rect.top >= 0 && rect.top <= viewportHeight) || 
           (rect.bottom >= 0 && rect.bottom <= viewportHeight) ||
           (rect.top < 0 && rect.bottom > viewportHeight);
}

// Fallback initialization if DOMContentLoaded already fired
if (document.readyState === 'loading') {
    // DOM is still loading, event listener will handle it
} else {
    // DOM is already loaded, run immediately
    document.body.classList.remove('loading');
    initHeroAnimations();
    initProblemsAnimations();
    initCostBreakdownAnimations();
    initScrollIndicator();
    initMobileSidebar();
    createParticles();
    initDarkMode();
    console.log('All animations initialized (fallback)');
}










document.addEventListener('DOMContentLoaded', function() {
    // Initialize Locomotive Scroll with proper options
    const scroll = new LocomotiveScroll({
        el: document.querySelector('[data-scroll-container]'),
        smooth: true,
        multiplier: 0.8, // Adjust scrolling speed
        class: 'is-revealed',
        smoothMobile: true, // Enable smooth scrolling on mobile
        reloadOnContextChange: true, // Reload when context changes
        touchMultiplier: 2, // Adjust touch scrolling sensitivity
        scrollFromAnywhere: true, // Allow scrolling from anywhere
        lerp: 0.1, // Linear interpolation for smoother scrolling
    });

    // Update scroll on window resize
    window.addEventListener('resize', () => {
        scroll.update();
    });

    // Update scroll after page load
    window.addEventListener('load', () => {
        scroll.update();
        document.body.classList.remove('loading');
    });

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('nav a[href^="#"], .sidebar-nav a[href^="#"], .contact-icon');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // Close sidebar if open
                const sidebar = document.getElementById('sidebar');
                const sidebarOverlay = document.getElementById('sidebarOverlay');
                if (sidebar) sidebar.classList.remove('active');
                if (sidebarOverlay) sidebarOverlay.classList.remove('active');
                
                // Scroll to target
                scroll.scrollTo(targetElement);
            }
        });
    });

    // Mobile menu toggle
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebarOverlay');
    const sidebarClose = document.getElementById('sidebarClose');

    if (menuToggle && sidebar && sidebarOverlay) {
        menuToggle.addEventListener('click', function() {
            sidebar.classList.toggle('active');
            sidebarOverlay.classList.toggle('active');
            scroll.update(); // Update scroll after menu toggle
        });

        sidebarClose.addEventListener('click', function() {
            sidebar.classList.remove('active');
            sidebarOverlay.classList.remove('active');
            scroll.update(); // Update scroll after menu close
        });

        sidebarOverlay.addEventListener('click', function() {
            sidebar.classList.remove('active');
            sidebarOverlay.classList.remove('active');
            scroll.update(); // Update scroll after menu close
        });
    }

    // Dark mode toggle
    const darkModeToggle = document.getElementById('darkModeToggle');
    const body = document.body;

    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', function() {
            body.classList.toggle('dark-mode');
            localStorage.setItem('darkMode', body.classList.contains('dark-mode'));
            scroll.update(); // Update scroll after theme change
        });
    }

    // Check for saved dark mode preference
    if (localStorage.getItem('darkMode') === 'true') {
        body.classList.add('dark-mode');
    }

    // Image loading animation
    const images = document.querySelectorAll('.image-container img, .image-container-7 img');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.classList.add('loaded');
            scroll.update(); // Update scroll after images load
        });
    });

    // Refresh button animation
    const refreshBtns = document.querySelectorAll('.refresh-btn, .refresh-btn-7');
    refreshBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            this.classList.add('spinning');
            setTimeout(() => {
                this.classList.remove('spinning');
            }, 1000);
        });
    });

    // Scroll animations for sections
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                scroll.update(); // Update scroll when elements animate
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.section-10');
    animatedElements.forEach(el => {
        observer.observe(el);
    });

    // Fix for mouse wheel not working
    let isScrolling = false;
    
    // Add mouse wheel event listener
    window.addEventListener('wheel', (e) => {
        if (!isScrolling) {
            isScrolling = true;
            scroll.update();
            setTimeout(() => {
                isScrolling = false;
            }, 100);
        }
    }, { passive: true });

    // Add touch event listeners for mobile
    let touchStartY = 0;
    let touchEndY = 0;

    window.addEventListener('touchstart', (e) => {
        touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });

    window.addEventListener('touchend', (e) => {
        touchEndY = e.changedTouches[0].screenY;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        if (touchEndY < touchStartY - 50) {
            // Swipe up
            scroll.update();
        }
        if (touchEndY > touchStartY + 50) {
            // Swipe down
            scroll.update();
        }
    }

    // Update scroll periodically to ensure it stays responsive
    setInterval(() => {
        scroll.update();
    }, 1000);
});











    // Check if Locomotive Scroll is working
    setTimeout(() => {
        if (!window.LocomotiveScroll || !document.querySelector('.c-scrollbar')) {
            // Fallback to default scroll behavior
            document.documentElement.style.scrollBehavior = 'smooth';
            document.body.style.overflow = 'auto';
            document.querySelector('[data-scroll-container]').style.overflow = 'visible';
            
            // Fallback smooth scrolling for navigation links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    e.preventDefault();
                    const target = document.querySelector(this.getAttribute('href'));
                    if (target) {
                        target.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                });
            });
        }
    }, 2000);