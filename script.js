const skills = [
  {
    title: "Programming Languages",
    items: ["Python", "C++", "Java", "JavaScript", "C", "SQL", "R", "HTML/CSS"]
  },
  {
    title: "Data Science & AI",
    items: ["Pandas", "NumPy", "Matplotlib", "TensorFlow", "Machine Learning", "Data Mining", "Deep Learning", "Computer Vision"]
  },
  {
    title: "Databases",
    items: ["MySQL", "MongoDB", "PostgreSQL"]
  },
  {
    title: "Other Skills",
    items: ["Data Analysis", "Data Visualization", "Problem Solving", "Responsive Web Design"]
  }
];

const projects = [
  {
    icon: "CV",
    title: "Barcode Detection and Decoding",
    description: "A classical computer vision pipeline for finding and decoding barcodes using image processing techniques and custom logic.",
    tags: ["Computer Vision", "Morphology", "Hough Transforms", "Decoder Logic"]
  },
  {
    icon: "ML",
    title: "Stroke Risk Prediction",
    description: "A medical prediction project using preprocessing, clustering, and machine learning models to surface risk insights.",
    tags: ["Machine Learning", "Clustering", "Preprocessing", "Risk Analysis"]
  },
  {
    icon: "DS",
    title: "Music Playlist Management System",
    description: "A data structures project implementing playlist operations with linked lists, dynamic memory, shuffle, and play features.",
    tags: ["C++", "Linked Lists", "Memory Handling", "Algorithms"]
  },
  {
    icon: "WEB",
    title: "Calisthenics Gym Website",
    description: "A responsive web interface for memberships, bookings, trainer profiles, and customer contact workflows.",
    tags: ["HTML", "CSS", "JavaScript", "Responsive UI"]
  }
];

const courses = [
  "Machine Learning",
  "Deep Learning",
  "Data Mining",
  "Big Data",
  "Database Systems",
  "Operating Systems",
  "Computer Networks",
  "Algorithms Analysis",
  "Software Engineering",
  "Computer Architecture",
  "Real Time Operating Systems"
];

const typingWords = [
  "data analysis",
  "machine learning",
  "computer vision",
  "data-driven solutions",
  "web development"
];

const skillsGrid = document.querySelector("#skillsGrid");
const projectsGrid = document.querySelector("#projectsGrid");
const courseGrid = document.querySelector("#courseGrid");
const typingText = document.querySelector("#typingText");
const navToggle = document.querySelector("#navToggle");
const navLinks = document.querySelector("#navLinks");
const loader = document.querySelector("#loader");
const backToTop = document.querySelector("#backToTop");
const contactForm = document.querySelector("#contactForm");
const formStatus = document.querySelector("#formStatus");

function renderSkills() {
  skillsGrid.innerHTML = skills.map((group) => `
    <article class="skill-category glass-card">
      <h3>${group.title}</h3>
      <ul class="skill-list">
        ${group.items.map((item) => `<li class="tag">${item}</li>`).join("")}
      </ul>
    </article>
  `).join("");
}

function renderProjects() {
  projectsGrid.innerHTML = projects.map((project) => `
    <article class="project-card">
      <div class="project-icon">${project.icon}</div>
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <ul class="project-tags">
        ${project.tags.map((tag) => `<li class="tag">${tag}</li>`).join("")}
      </ul>
      <div class="project-actions">
        <a class="btn btn--ghost" href="https://github.com/" target="_blank" rel="noreferrer">GitHub</a>
        <a class="btn btn--primary" href="#" aria-label="Live demo placeholder for ${project.title}">Live Demo</a>
      </div>
    </article>
  `).join("");
}

function renderCourses() {
  courseGrid.innerHTML = courses.map((course) => `<div class="course-item">${course}</div>`).join("");
}

function typeLoop(wordIndex = 0, charIndex = 0, deleting = false) {
  const currentWord = typingWords[wordIndex];
  typingText.textContent = currentWord.slice(0, charIndex);

  if (!deleting && charIndex === currentWord.length) {
    setTimeout(() => typeLoop(wordIndex, charIndex, true), 1200);
    return;
  }

  if (deleting && charIndex === 0) {
    const nextWord = (wordIndex + 1) % typingWords.length;
    setTimeout(() => typeLoop(nextWord, 0, false), 240);
    return;
  }

  const speed = deleting ? 42 : 78;
  setTimeout(() => typeLoop(wordIndex, charIndex + (deleting ? -1 : 1), deleting), speed);
}

function setupReveal() {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
}

function setupActiveNav() {
  const links = [...document.querySelectorAll(".nav-links a")];
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const activeLink = links.find((link) => link.getAttribute("href") === `#${entry.target.id}`);
      links.forEach((link) => link.classList.remove("active"));
      if (activeLink) activeLink.classList.add("active");
    });
  }, { rootMargin: "-35% 0px -55% 0px" });

  sections.forEach((section) => navObserver.observe(section));
}

function setupCounters() {
  const counters = document.querySelectorAll("[data-count]");
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const target = Number(entry.target.dataset.count);
      let current = 0;
      const increment = Math.max(1, Math.ceil(target / 42));
      const tick = () => {
        current = Math.min(target, current + increment);
        entry.target.textContent = current;
        if (current < target) requestAnimationFrame(tick);
      };
      tick();
      counterObserver.unobserve(entry.target);
    });
  }, { threshold: 0.6 });

  counters.forEach((counter) => counterObserver.observe(counter));
}

function setupMobileNav() {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.classList.toggle("active", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("menu-open", isOpen);
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target.tagName !== "A") return;
    navLinks.classList.remove("open");
    navToggle.classList.remove("active");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  });
}

function setupBackToTop() {
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("visible", window.scrollY > 560);
  }, { passive: true });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function setupContactForm() {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.textContent = "Thanks. This frontend form is ready to connect to a backend or email service.";
    contactForm.reset();
  });
}

function setupParticles() {
  const canvas = document.querySelector("#particle-canvas");
  const context = canvas.getContext("2d");
  let particles = [];
  let width = 0;
  let height = 0;

  const resize = () => {
    width = canvas.width = window.innerWidth * window.devicePixelRatio;
    height = canvas.height = window.innerHeight * window.devicePixelRatio;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    const count = Math.min(90, Math.floor(window.innerWidth / 18));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28 * window.devicePixelRatio,
      vy: (Math.random() - 0.5) * 0.28 * window.devicePixelRatio,
      size: (Math.random() * 1.8 + 0.8) * window.devicePixelRatio
    }));
  };

  const draw = () => {
    context.clearRect(0, 0, width, height);
    particles.forEach((particle, index) => {
      particle.x += particle.vx;
      particle.y += particle.vy;

      if (particle.x < 0 || particle.x > width) particle.vx *= -1;
      if (particle.y < 0 || particle.y > height) particle.vy *= -1;

      context.beginPath();
      context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      context.fillStyle = "rgba(78, 230, 255, 0.72)";
      context.fill();

      for (let nextIndex = index + 1; nextIndex < particles.length; nextIndex += 1) {
        const next = particles[nextIndex];
        const distance = Math.hypot(particle.x - next.x, particle.y - next.y);
        if (distance < 138 * window.devicePixelRatio) {
          context.beginPath();
          context.moveTo(particle.x, particle.y);
          context.lineTo(next.x, next.y);
          context.strokeStyle = `rgba(124, 255, 178, ${0.12 - distance / (1380 * window.devicePixelRatio)})`;
          context.lineWidth = 1 * window.devicePixelRatio;
          context.stroke();
        }
      }
    });

    requestAnimationFrame(draw);
  };

  resize();
  draw();
  window.addEventListener("resize", resize);
}

function setupGlowTracking() {
  document.querySelectorAll(".project-card, .skill-category, .glass-card, .timeline-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      card.style.background = `
        radial-gradient(circle at ${event.clientX - rect.left}px ${event.clientY - rect.top}px, rgba(78, 230, 255, 0.13), transparent 34%),
        var(--panel-strong)
      `;
    });

    card.addEventListener("pointerleave", () => {
      card.style.background = "";
    });
  });
}

window.addEventListener("load", () => {
  setTimeout(() => loader.classList.add("hidden"), 450);
});

renderSkills();
renderProjects();
renderCourses();
setupReveal();
setupActiveNav();
setupCounters();
setupMobileNav();
setupBackToTop();
setupContactForm();
setupParticles();
setupGlowTracking();
typeLoop();
