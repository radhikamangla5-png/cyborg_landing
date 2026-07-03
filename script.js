// ============================================
// 1. TYPEWRITER EFFECT
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const subtitle = document.querySelector('.hero-content p');
    const textToType = "Immerse yourself in the future of cybernetics. Where man meets machine.";
    
    // Clear the paragraph but keep the <br> tag if it exists
    // We'll just replace everything inside
    subtitle.innerHTML = '';
    
    let charIndex = 0;
    let isPaused = false;
    
    function typeWriter() {
        if (charIndex < textToType.length) {
            // Add one character at a time
            subtitle.innerHTML += textToType.charAt(charIndex);
            charIndex++;
            
            // Add a slight pause at punctuation for realism
            const currentChar = textToType.charAt(charIndex - 1);
            let delay = 50; // Base speed
            
            if (currentChar === '.' || currentChar === ',' || currentChar === '!') {
                delay = 200; // Pause longer at punctuation
            } else if (currentChar === ' ') {
                delay = 30; // Faster for spaces
            }
            
            setTimeout(typeWriter, delay);
        } else {
            // Typing complete - add blinking cursor
            subtitle.style.borderRight = '2px solid #00f3ff';
            subtitle.style.paddingRight = '5px';
            
            // Blink the cursor forever
            setInterval(() => {
                if (subtitle.style.borderRight === '2px solid #00f3ff') {
                    subtitle.style.borderRight = '2px solid transparent';
                } else {
                    subtitle.style.borderRight = '2px solid #00f3ff';
                }
            }, 500);
        }
    }
    
    // Start typing after 1 second
    setTimeout(typeWriter, 1000);
});

// ============================================
// 2. CYBER ALERT FUNCTION (For the CTA button)
// ============================================
function cyberAlert() {
    const button = document.querySelector('.cta-button');
    const originalText = button.innerHTML;
    
    // Disable button to prevent multiple clicks
    button.disabled = true;
    button.style.cursor = 'not-allowed';
    
    // Animate button to "connecting" state
    button.innerHTML = '🔄 CONNECTING...';
    button.style.background = '#ff00e5';
    button.style.borderColor = '#ff00e5';
    button.style.color = '#0a0a0f';
    button.style.animation = 'none';
    button.style.transform = 'scale(0.95)';
    
    // Simulate connection delay
    setTimeout(() => {
        // Show the alert
        alert('🖥️ Access Granted, Operative.\n\nWelcome to the Cyborg Nexus.\nYour neural interface is now active.');
        
        // Reset button
        button.innerHTML = originalText;
        button.style.background = 'transparent';
        button.style.borderColor = '#00f3ff';
        button.style.color = '#00f3ff';
        button.style.animation = 'pulseGlow 2s infinite';
        button.style.transform = 'scale(1)';
        button.disabled = false;
        button.style.cursor = 'pointer';
    }, 1500);
}

// ============================================
// 3. SMOOTH SCROLL FOR NAVIGATION
// ============================================
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Get the target section ID from the href attribute
        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        
        if (targetSection) {
            // Calculate offset for fixed navbar
            const navbarHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = targetSection.offsetTop - navbarHeight - 20;
            
            // Smooth scroll to target
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// 4. PARALLAX EFFECT ON SCROLL (Extra Polish)
// ============================================
window.addEventListener('scroll', function() {
    const scrollY = window.scrollY;
    const heroContent = document.querySelector('.hero-content');
    const heroImage = document.querySelector('.hero-image');
    
    // Only apply if elements exist
    if (heroContent && heroImage) {
        // Move content up slightly as we scroll
        heroContent.style.transform = `translateY(${scrollY * 0.05}px)`;
        heroImage.style.transform = `translateY(${scrollY * 0.08}px)`;
        
        // Fade out hero section as we scroll
        const heroSection = document.querySelector('.hero');
        const opacity = Math.max(0, 1 - (scrollY / (window.innerHeight * 0.8)));
        heroSection.style.opacity = opacity;
    }
});

// ============================================
// 5. CONSOLE EASTER EGG (Fun cyberpunk message)
// ============================================
console.log('%c🖥️ CYBORG NEXUS v2.0', 'font-size: 24px; font-weight: bold; color: #00f3ff; text-shadow: 0 0 10px #00f3ff;');
console.log('%c👾 Welcome, Operative. Your neural link is active.', 'font-size: 14px; color: #ff00e5;');
console.log('%c⚡ System Ready.', 'font-size: 16px; color: #00ff00;');

// ============================================
// 6. KEYBOARD SHORTCUT (Press 'C' for a secret effect)
// ============================================
document.addEventListener('keydown', function(e) {
    if (e.key === 'c' || e.key === 'C') {
        // Secret: Make all cards glow pink for a second
        const cards = document.querySelectorAll('.card');
        cards.forEach(card => {
            card.style.transition = '0.1s';
            card.style.borderColor = '#ff00e5';
            card.style.boxShadow = '0 0 60px rgba(255, 0, 229, 0.5)';
            
            setTimeout(() => {
                card.style.borderColor = 'rgba(0, 243, 255, 0.2)';
                card.style.boxShadow = 'none';
            }, 500);
        });
        
        // Visual feedback
        console.log('%c🔮 Secret command activated!', 'font-size: 18px; color: #ff00e5;');
    }
});

// ============================================
// 7. DYNAMIC YEAR IN FOOTER (Auto-update copyright)
// ============================================
const footerYear = document.querySelector('footer p');
if (footerYear) {
    const currentYear = new Date().getFullYear();
    footerYear.innerHTML = `© ${currentYear} Cyborg Nexus | Built for the future.`;
}