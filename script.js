
        // ============== SCROLL ANIMATION ENHANCEMENTS ==============
        
        // 1. Scroll Progress Bar
        const progressBar = document.querySelector('.scroll-progress-container');
        const progressBarInner = document.querySelector('.scroll-progress-bar');
        
        window.addEventListener('scroll', () => {
            // Calculate scroll progress
            const scrollTop = document.documentElement.scrollTop;
            const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (scrollTop / scrollHeight) * 100;
            
            // Update progress bar
            progressBar.style.transformOrigin = 'left';
            progressBar.style.transform = `scaleX(${scrolled / 100})`;
            
            // Change progress bar color based on scroll position
            if (scrolled > 50) {
                progressBarInner.style.background = 'linear-gradient(90deg, var(--primary), #ff4444)';
            } else {
                progressBarInner.style.background = 'var(--primary)';
            }
        });
        
        // 2. Header Scroll Effects
        let lastScrollPosition = 0;
        const header = document.querySelector('header');
        const scrollThreshold = 100; // When to hide/show header
        
        window.addEventListener('scroll', () => {
            const currentScrollPosition = window.pageYOffset;
            
            // Show/hide header based on scroll direction
            if (currentScrollPosition > scrollThreshold) {
                if (currentScrollPosition > lastScrollPosition) {
                    // Scrolling down - hide header
                    header.classList.add('hidden');
                    header.classList.remove('visible');
                } else {
                    // Scrolling up - show header
                    header.classList.remove('hidden');
                    header.classList.add('visible');
                }
            } else {
                // Always show header at the top
                header.classList.remove('hidden');
                header.classList.add('visible');
            }
            
            // Add scrolled class for styling changes
            if (currentScrollPosition > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
            
            lastScrollPosition = currentScrollPosition;
        });
        
        // 3. Back to Top Button
        const backToTopBtn = document.getElementById('backToTopBtn');
        
        window.addEventListener('scroll', () => {
            // Show button after scrolling down 400px
            if (window.pageYOffset > 400) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        });
        
        backToTopBtn.addEventListener('click', () => {
            // Smooth scroll to top with animation
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
            
            // Add bounce effect
            backToTopBtn.classList.remove('show');
            setTimeout(() => {
                backToTopBtn.classList.add('show');
            }, 300);
        });
        
        // 4. Hero Section Animation
        const heroContent = document.querySelector('.hero-content');
        const scrollDownBtn = document.getElementById('scroll-down');
        
        // Show hero content after slight delay
        setTimeout(() => {
            heroContent.classList.add('visible');
        }, 300);
        
        scrollDownBtn.addEventListener('click', () => {
            // Smooth scroll to next section with bounce effect
            const nextSection = document.getElementById('featured');
            window.scrollTo({
                top: nextSection.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Add bounce animation to scroll down button
            scrollDownBtn.style.animation = 'none';
            setTimeout(() => {
                scrollDownBtn.style.animation = 'bounce 2s infinite';
            }, 10);
        });
        
        // 5. Section Entrance Animations
        const animateOnScroll = () => {
            const sections = document.querySelectorAll('section, .section-title, .video-container, .vlog-card, .about-content, .contact-item');
            
            sections.forEach(section => {
                const sectionPosition = section.getBoundingClientRect().top;
                const screenPosition = window.innerHeight / 1.2;
                
                if (sectionPosition < screenPosition) {
                    // Add visible class to trigger animations
                    section.classList.add('visible');
                    
                    // Special handling for vlog cards
                    if (section.classList.contains('vlog-card')) {
                        // Add staggered animation delay
                        const index = Array.from(section.parentElement.children).indexOf(section);
                        section.style.transitionDelay = `${0.1 + index * 0.1}s`;
                    }
                }
            });
        };
        
        // Initial check and scroll event listener
        window.addEventListener('scroll', animateOnScroll);
        window.addEventListener('load', animateOnScroll);
        
        // Trigger animations on page load
        setTimeout(animateOnScroll, 300);
        
        // 6. Parallax Effect for Backgrounds
        const parallaxElements = document.querySelectorAll('.parallax');
        
        window.addEventListener('scroll', () => {
            parallaxElements.forEach(element => {
                const scrolled = window.pageYOffset;
                const offset = element.offsetTop;
                const speed = 0.3; // Parallax speed factor
                
                // Only apply parallax when element is in view
                if (scrolled > offset - window.innerHeight && scrolled < offset + element.offsetHeight) {
                    const yPos = -(scrolled - offset) * speed;
                    element.style.backgroundPosition = `center ${yPos}px`;
                }
            });
        });
        
        // 7. Enhanced Navigation
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('nav-menu');
        const navLinks = document.querySelectorAll('#nav-menu a');
        
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburger.innerHTML = navMenu.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
            
            // Add animation to hamburger icon
            hamburger.classList.toggle('active');
        });
        
        // Close mobile menu when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                hamburger.innerHTML = '<i class="fas fa-bars"></i>';
                hamburger.classList.remove('active');
                
                // Add active class to clicked link and remove from others
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            });
        });
        
        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                if(targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if(targetElement) {
                    // Close mobile menu if open
                    if (navMenu.classList.contains('active')) {
                        navMenu.classList.remove('active');
                        hamburger.innerHTML = '<i class="fas fa-bars"></i>';
                        hamburger.classList.remove('active');
                    }
                    
                    // Smooth scroll with offset for fixed header
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                    
                    // Update active navigation link
                    navLinks.forEach(link => link.classList.remove('active'));
                    this.classList.add('active');
                }
            });
        });
        
        // 8. Form Submission Handling
        const contactForm = document.getElementById('contactForm');
        const formSuccess = document.getElementById('form-success');
        
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Add loading state to button
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;
            
            // Simulate form submission
            setTimeout(() => {
                // Show success message
                formSuccess.style.display = 'block';
                contactForm.reset();
                
                // Reset button state
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Hide success message after 5 seconds
                setTimeout(() => {
                    formSuccess.style.display = 'none';
                }, 5000);
                
                // Scroll to form success message
                formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 1200);
        });
        
        // 9. Floating Animation for About Image
        const aboutImage = document.querySelector('.about-image');
        let floatAngle = 0;
        
        const floatAnimation = () => {
            floatAngle += 0.02;
            aboutImage.style.transform = `translateY(${Math.sin(floatAngle) * 5}px) scale(1)`;
            requestAnimationFrame(floatAnimation);
        };
        
        // Start floating animation when about section is visible
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    floatAnimation();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        
        if (aboutImage) {
            observer.observe(aboutImage.parentElement);
        }
        
        // 10. Play Icon Hover Effect Enhancement
        const playIcons = document.querySelectorAll('.play-icon');
        
        playIcons.forEach(icon => {
            icon.addEventListener('mouseenter', () => {
                // Add pulse effect on hover
                icon.style.animation = 'none';
                setTimeout(() => {
                    icon.style.animation = 'pulse 1.5s infinite';
                }, 10);
            });
            
            icon.addEventListener('mouseleave', () => {
                icon.style.animation = 'none';
            });
        });
        
        // Initialize with header visible
        header.classList.add('visible');
        
        // Trigger initial animations after page load
        window.addEventListener('load', () => {
            setTimeout(() => {
                // Trigger hero animation
                heroContent.classList.add('visible');
                
                // Trigger section animations
                animateOnScroll();
            }, 500);
        });