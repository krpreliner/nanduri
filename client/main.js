import './style.css';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { createIcons, icons } from 'lucide';

// Manually define the Instagram icon since it's missing from the default bundle
const Instagram = [
  ['rect', { width: '20', height: '20', x: '2', y: '2', rx: '5', ry: '5' }],
  ['path', { d: 'M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z' }],
  ['line', { x1: '17.5', x2: '17.51', y1: '6.5', y2: '6.5' }]
];

// Initialize Lucide icons with the custom Instagram icon added
createIcons({ icons: { ...icons, Instagram } });

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Initialize Lenis for smooth scrolling
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), 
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

document.addEventListener("DOMContentLoaded", () => {
  // Mobile Drawer Logic
  const hamburger = document.getElementById('hamburger-menu');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerLinks = document.querySelectorAll('.drawer-close');

  if (hamburger && mobileDrawer) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileDrawer.classList.toggle('active');
      document.body.style.overflow = mobileDrawer.classList.contains('active') ? 'hidden' : '';
    });

    drawerLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileDrawer.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // Hero initial animations
  gsap.to(".fade-up", {
    y: 0,
    opacity: 1,
    duration: 1,
    stagger: 0.15,
    ease: "power3.out",
    delay: 0.1
  });

  // Scroll animations for sections
  const scrollElements = document.querySelectorAll('.scroll-fade');
  scrollElements.forEach((el) => {
    gsap.fromTo(el, 
      { y: 50, opacity: 0 },
      {
        y: 0, 
        opacity: 1,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      }
    );
  });

  // Number Counters Animation
  const counters = document.querySelectorAll('.counter');
  counters.forEach(counter => {
    gsap.to(counter, {
      innerHTML: counter.getAttribute('data-target'),
      duration: 2,
      snap: { innerHTML: 1 },
      ease: "power2.out",
      scrollTrigger: {
        trigger: counter,
        start: "top 90%",
      }
    });
  });

  // Testimonial Slider Logic
  const slider = document.getElementById('testimonial-slider');
  const slides = document.querySelectorAll('.testimonial-slide');
  const dotsContainer = document.getElementById('slider-dots');
  
  if (slider && slides.length > 0) {
    let currentIndex = 0;
    
    // Create dots
    slides.forEach((_, idx) => {
      const dot = document.createElement('div');
      dot.classList.add('dot');
      if(idx === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goToSlide(idx));
      dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.dot');

    function goToSlide(index) {
      currentIndex = index;
      slider.style.transform = `translateX(-${index * 100}%)`;
      dots.forEach(d => d.classList.remove('active'));
      dots[index].classList.add('active');
    }

    function nextSlide() {
      currentIndex = (currentIndex + 1) % slides.length;
      goToSlide(currentIndex);
    }

    // Auto slide every 5 seconds
    setInterval(nextSlide, 5000);
  }
});

// Form Submission Logic
const form = document.getElementById('enquiry-form');
const statusMsg = document.getElementById('form-status');
const submitBtn = document.getElementById('submit-btn');

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    submitBtn.disabled = true;
    submitBtn.innerText = 'Sending...';
    statusMsg.innerText = '';
    
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    try {
      // Typically /api/enquiry for production if mapped, else localhost for dev
      const apiUrl = window.location.hostname === 'localhost' ? 'http://localhost:5000/api/enquiry' : '/api/enquiry';
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, email, message })
      });

      if (response.ok) {
        // Show success modal
        document.getElementById('success-modal').classList.add('active');
        form.reset();
      } else {
        throw new Error('Something went wrong');
      }
    } catch (error) {
      statusMsg.innerText = 'Failed to send enquiry. Please try WhatsApp directly.';
      statusMsg.style.color = '#ff4d4d';
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerText = 'Send Message';
    }
  });
}

// Solid background to navbar on scroll
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    nav.style.padding = '0.8rem 0';
    nav.style.background = 'rgba(17, 17, 17, 0.95)';
  } else {
    nav.style.padding = '1.2rem 0';
    nav.style.background = 'rgba(17, 17, 17, 0.8)';
  }
});

// Modal Close Logic
const modal = document.getElementById('success-modal');
const closeModal = document.getElementById('close-modal');
if(modal && closeModal) {
  closeModal.addEventListener('click', () => {
    modal.classList.remove('active');
  });
  modal.addEventListener('click', (e) => {
    if(e.target === modal) {
      modal.classList.remove('active');
    }
  });
}
