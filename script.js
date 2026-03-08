// main JavaScript for animations and interactivity

// typing animation for hero title
const typingText = "BSc in Computer Science Undergraduate";
const typingEl = document.querySelector('.typing-title');
let typingIndex = 0;
function type() {
    if (typingIndex < typingText.length) {
        typingEl.textContent += typingText.charAt(typingIndex);
        typingIndex++;
        setTimeout(type, 100);
    }
}

// smooth opening of mobile nav
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Root system drawing logic
function drawRootSystem() {
    const svg = document.getElementById('root-system');
    const logo = document.querySelector('.logo');
    
    // Specifically target only main section headlines
    const titles = document.querySelectorAll('.hero-content h1, .section .container > .section-title');
    
    if (!svg || !logo) return;

    // Clear existing branches and dots
    svg.querySelectorAll('.root-branch, .root-dot, .root-start-dot').forEach(el => el.remove());

    // Update SVG size to match the full document accurately
    const scrollHeight = Math.max(
        document.body.scrollHeight, document.documentElement.scrollHeight
    );
    svg.setAttribute('height', scrollHeight);
    svg.setAttribute('width', document.documentElement.scrollWidth);

    const logoRect = logo.getBoundingClientRect();
    // Move origin to be 30px UNDER the logo
    const startX = logoRect.left + logoRect.width / 2;
    const startY = logoRect.bottom + 30 + window.scrollY; // 30px padding below the text

    // Draw the start dot at the new origin (under logo)
    const startDot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    startDot.setAttribute('class', 'root-start-dot');
    startDot.setAttribute('cx', startX);
    startDot.setAttribute('cy', startY);
    startDot.setAttribute('r', '6'); // Slightly larger start ball
    svg.appendChild(startDot);

    titles.forEach((title, index) => {
        // Skip hidden or empty titles
        if (title.offsetWidth === 0 || title.innerText.trim() === "") return;

        let endX, endY;
        
        // Handle GSAP transforms temporarily
        const originalTransform = title.style.transform;
        title.style.transform = 'none';

        try {
            // Find the first non-whitespace character
            const text = title.innerText;
            const firstCharIndex = text.search(/\S/);
            const range = document.createRange();
            range.setStart(title.firstChild, firstCharIndex);
            range.setEnd(title.firstChild, firstCharIndex + 1);
            const rect = range.getBoundingClientRect();
            
            endX = rect.left - 20; 
            endY = rect.top + (rect.height / 2) + window.scrollY;
        } catch (e) {
            const titleRect = title.getBoundingClientRect();
            endX = titleRect.left - 20;
            endY = titleRect.top + (titleRect.height / 2) + window.scrollY;
        }

        title.style.transform = originalTransform;

        // Draw the root branch using Cubic Bezier to hug the left side
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('class', 'root-branch');
        
        // C startControlX startControlY endControlX endControlY endX endY
        const cp1X = startX;
        const cp1Y = startY + (endY - startY) * 0.3; // Gentle drop from logo
        const cp2X = 50; // Hug the left wall
        const cp2Y = endY;
        
        const d = `M ${startX} ${startY} C ${cp1X} ${cp1Y} ${cp2X} ${cp2Y} ${endX} ${endY}`;
        path.setAttribute('d', d);
        
        // Draw the end dot
        const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        dot.setAttribute('class', 'root-dot');
        dot.setAttribute('cx', endX);
        dot.setAttribute('cy', endY);
        dot.setAttribute('r', '5');
        dot.style.animationDelay = '3s';

        svg.appendChild(path);
        svg.appendChild(dot);
        
        const length = path.getTotalLength() || 1000;
        path.style.strokeDasharray = length;
        path.style.strokeDashoffset = length;
    });
}

window.addEventListener('load', () => {
    type();
    // Delay to ensure layout is final
    setTimeout(drawRootSystem, 300);
    
    if (window.particlesJS) {
        particlesJS('particles-js', {
            particles: {
                number: { value: 60 },
                color: { value: '#00ffea' },
                shape: { type: 'circle' },
                opacity: { value: 0.2 },
                size: { value: 3 },
                line_linked: { enable: true, color: '#00ffea', opacity: 0.1 }
            },
            interactivity: {
                events: { onhover: { enable: true, mode: 'repulse' } }
            },
            retina_detect: true
        });
    }
});

window.addEventListener('resize', drawRootSystem);

// GSAP Animations
gsap.registerPlugin(ScrollTrigger);
document.querySelectorAll('.section').forEach(section => {
    gsap.from(section.querySelectorAll('h2, h3, p, .project-card, .skill-box, .edu-card'), {
        scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        opacity: 0,
        y: 20,
        duration: 0.8,
        stagger: 0.2
    });
});

// Smooth Scroll
const links = document.querySelectorAll('nav a');
links.forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const targetAttr = link.getAttribute('href');
        if (!targetAttr || targetAttr === "#") return;
        const target = document.querySelector(targetAttr);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
        if (navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
        }
    });
});

// Active Link Fix
window.addEventListener('scroll', () => {
    const fromTop = window.scrollY + 100;
    links.forEach(link => {
        if (!link.hash) return;
        const section = document.querySelector(link.hash);
        if (section && section.offsetTop <= fromTop && section.offsetTop + section.offsetHeight > fromTop) {
            link.classList.add('current');
        } else {
            link.classList.remove('current');
        }
    });
});
