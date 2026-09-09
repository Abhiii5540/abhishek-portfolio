document.documentElement.classList.add("js");

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const navLinksPanel = document.querySelector("[data-nav-links]");
const navLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
const revealItems = [...document.querySelectorAll(".reveal")];
const brandLink = document.querySelector(".nav .brand");
const inertRegions = [document.querySelector("main"), document.querySelector("footer")].filter(Boolean);
let menuWasOpen = false;

const setMenu = (open) => {
  const wasOpen = menuToggle?.getAttribute("aria-expanded") === "true";
  menuToggle?.setAttribute("aria-expanded", String(open));
  menuToggle?.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  navLinksPanel?.classList.toggle("is-open", open);
  document.body.classList.toggle("menu-open", open);
  inertRegions.forEach((region) => region.toggleAttribute("inert", open));
  brandLink?.toggleAttribute("inert", open);

  if (open && !wasOpen) {
    menuWasOpen = true;
    window.requestAnimationFrame(() => navLinksPanel?.querySelector("a")?.focus());
  } else if (!open && wasOpen && menuWasOpen) {
    menuWasOpen = false;
    menuToggle?.focus();
  }
};

menuToggle?.addEventListener("click", () => {
  setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
});

navLinks.forEach((link) => link.addEventListener("click", () => setMenu(false)));

document.addEventListener("keydown", (event) => {
  const menuOpen = menuToggle?.getAttribute("aria-expanded") === "true";

  if (event.key === "Escape" && menuOpen) {
    event.preventDefault();
    setMenu(false);
  }

  if (event.key !== "Tab" || !menuOpen || !navLinksPanel || !menuToggle) return;
  const focusable = [menuToggle, ...navLinksPanel.querySelectorAll("a")];
  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 820) setMenu(false);
});

const syncHeader = () => header?.classList.toggle("is-scrolled", window.scrollY > 24);
syncHeader();
window.addEventListener("scroll", syncHeader, { passive: true });

if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -45px" },
  );

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const observedSections = [...document.querySelectorAll("main section[id]")];
if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (!visible) return;
      navLinks.forEach((link) => {
        const active = link.getAttribute("href") === `#${visible.target.id}`;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    },
    { rootMargin: "-28% 0px -56%", threshold: [0, 0.1, 0.35] },
  );

  observedSections.forEach((section) => navObserver.observe(section));
}

const contactForm = document.querySelector("[data-contact-form]");
const formNote = document.querySelector("[data-form-note]");

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;

  const formData = new FormData(contactForm);
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const message = String(formData.get("message") || "").trim();
  const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
  const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);

  if (formNote) formNote.textContent = "Opening your email app…";
  window.location.href = `mailto:abhidba17785@gmail.com?subject=${subject}&body=${body}`;
});

document.querySelectorAll("[data-year]").forEach((node) => {
  node.textContent = String(new Date().getFullYear());
});

const canvas = document.querySelector("#ambient-canvas");
const context = canvas?.getContext("2d");

if (canvas && context) {
  let particles = [];
  let frameId = 0;
  let width = 0;
  let height = 0;
  let pointerX = 0;
  let pointerY = 0;

  const palette = ["131, 242, 207", "102, 200, 255", "157, 140, 255"];

  const createParticle = () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.11,
    vy: (Math.random() - 0.5) * 0.11,
    radius: Math.random() * 1.25 + 0.35,
    alpha: Math.random() * 0.45 + 0.16,
    color: palette[Math.floor(Math.random() * palette.length)],
  });

  const resizeCanvas = () => {
    const density = Math.min(window.devicePixelRatio || 1, 1.7);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(height * density);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(density, 0, 0, density, 0, 0);
    const count = Math.min(64, Math.max(26, Math.round((width * height) / 23000)));
    particles = Array.from({ length: count }, createParticle);
  };

  const draw = () => {
    context.clearRect(0, 0, width, height);

    particles.forEach((particle, index) => {
      if (!reducedMotion.matches) {
        particle.x += particle.vx;
        particle.y += particle.vy;
        if (particle.x < -10) particle.x = width + 10;
        if (particle.x > width + 10) particle.x = -10;
        if (particle.y < -10) particle.y = height + 10;
        if (particle.y > height + 10) particle.y = -10;
      }

      const driftX = pointerX * (index % 3) * 0.006;
      const driftY = pointerY * (index % 3) * 0.006;
      context.beginPath();
      context.arc(particle.x + driftX, particle.y + driftY, particle.radius, 0, Math.PI * 2);
      context.fillStyle = `rgba(${particle.color}, ${particle.alpha})`;
      context.fill();
    });

    if (!reducedMotion.matches) frameId = window.requestAnimationFrame(draw);
  };

  resizeCanvas();
  draw();

  window.addEventListener("resize", () => {
    window.cancelAnimationFrame(frameId);
    resizeCanvas();
    draw();
  });

  window.addEventListener(
    "pointermove",
    (event) => {
      pointerX = event.clientX - width / 2;
      pointerY = event.clientY - height / 2;
    },
    { passive: true },
  );

  reducedMotion.addEventListener?.("change", () => {
    window.cancelAnimationFrame(frameId);
    draw();
  });
}
