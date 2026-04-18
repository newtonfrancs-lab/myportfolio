/* 🔥 1. LOADER */
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  if (loader) {
    // Add a slight fade out effect
    loader.style.transition = "opacity 0.5s ease";
    loader.style.opacity = "0";
    setTimeout(() => {
      loader.style.display = "none";
    }, 500);
  }
});

/* 🔥 2. TYPING EFFECT */
const text = "Web Developer | Tech Enthusiast | Problem Solver";
let i = 0;

function typeEffect() {
  const typingElement = document.getElementById("typing");
  if (!typingElement) return;

  if (i < text.length) {
    typingElement.innerHTML += text.charAt(i);
    i++;
    setTimeout(typeEffect, 50);
  }
}

// Start typing effect after a small delay
setTimeout(typeEffect, 1000);

/* 🔥 3. SCROLL & STAGGERED ANIMATION */
// This handles the general fade-in for sections AND the staggered pop-in for project cards
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      // If it's a project container, stagger the children
      if (entry.target.classList.contains('projects-container')) {
        const cards = entry.target.querySelectorAll('.project-card');
        cards.forEach((card, index) => {
          setTimeout(() => {
            card.classList.add("show");
          }, index * 200); // 200ms delay between each card
        });
      } else {
        // Regular fade-in for other sections
        entry.target.classList.add("show");
      }
      // Unobserve after showing
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Select all elements to watch
document.querySelectorAll(".fade-in, .projects-container, .about, .skills, .cta").forEach(el => {
  observer.observe(el);
});

/* 🔥 4. PARTICLE BACKGROUND */
document.addEventListener("DOMContentLoaded", () => {
  if (typeof tsParticles !== "undefined") {
    tsParticles.load("particles", {
      particles: {
        number: {
          value: 60,
          density: {
            enable: true,
            area: 800
          }
        },
        color: {
          value: "#ef4444" // Matches your --primary red
        },
        shape: {
          type: "circle"
        },
        opacity: {
          value: 0.3,
          random: true
        },
        size: {
          value: { min: 1, max: 3 }
        },
        move: {
          enable: true,
          speed: 1.5,
          direction: "none",
          random: false,
          straight: false,
          outModes: "out"
        },
        links: {
          enable: true,
          distance: 150,
          color: "#ef4444",
          opacity: 0.2,
          width: 1
        }
      },
      interactivity: {
        events: {
          onHover: {
            enable: true,
            mode: "grab" // Changed to grab for a "connected" tech feel
          },
          onClick: {
            enable: true,
            mode: "push"
          }
        },
        modes: {
          grab: {
            distance: 200,
            links: {
              opacity: 0.5
            }
          }
        }
      },
      retina_detect: true
    });
  }
});