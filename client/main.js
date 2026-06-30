import './style.css';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { createIcons, icons } from 'lucide';

// Initialize Lucide icons
createIcons({ icons });

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Initialize Lenis for smooth scrolling
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // https://www.desmos.com/calculator/brs54l4xou
  direction: 'vertical',
  gestureDirection: 'vertical',
  smooth: true,
  mouseMultiplier: 1,
  smoothTouch: false,
  touchMultiplier: 2,
  infinite: false,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Integrate Lenis with GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0, 0);

// Custom Cursor Logic
const cursor = document.querySelector('.cursor-glow');
document.addEventListener('mousemove', (e) => {
  if(cursor) {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
  }
});

// Animations
document.addEventListener("DOMContentLoaded", () => {
  // Hero initial animations
  gsap.to(".fade-up", {
    y: 0,
    opacity: 1,
    duration: 1,
    stagger: 0.2,
    ease: "power3.out",
    delay: 0.2
  });

  // Scroll animations for sections
  const scrollElements = document.querySelectorAll('.scroll-fade');
  scrollElements.forEach((el) => {
    gsap.fromTo(el, 
      { y: 50, opacity: 0 },
      {
        y: 0, 
        opacity: 1,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      }
    );
  });
});

// Form Submission Logic
const form = document.getElementById('enquiry-form');
const statusMsg = document.getElementById('form-status');
const submitBtn = document.getElementById('submit-btn');

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Disable button to prevent double submission
    submitBtn.disabled = true;
    submitBtn.innerText = 'Sending...';
    statusMsg.innerText = '';
    statusMsg.className = 'status-msg';

    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    try {
      // Assuming server runs on localhost:5000 during dev
      // In production, this would be a relative URL or environment variable
      const response = await fetch('http://localhost:5000/api/enquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, phone, email, message })
      });

      const result = await response.json();

      if (response.ok) {
        statusMsg.innerText = 'Thank you! Your enquiry has been received.';
        statusMsg.classList.add('success');
        form.reset();
      } else {
        throw new Error(result.message || 'Something went wrong');
      }
    } catch (error) {
      statusMsg.innerText = 'Failed to send enquiry. Please try WhatsApp directly.';
      statusMsg.classList.add('error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerText = 'Send Enquiry';
    }
  });
}

// Add a solid background to navbar on scroll
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    nav.style.padding = '1rem 0';
    nav.style.background = 'rgba(8, 17, 31, 0.95)';
  } else {
    nav.style.padding = '1.5rem 0';
    nav.style.background = 'rgba(8, 17, 31, 0.7)';
  }
});
