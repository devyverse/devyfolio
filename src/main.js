document.addEventListener("DOMContentLoaded", () => {
  // 1. Gestion du thème (clair / sombre avec sauvegarde)
  const themeToggle = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("portfolio-theme");

  if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    if (themeToggle) themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isLight = document.body.classList.toggle("light-theme");
      localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
      themeToggle.innerHTML = isLight
        ? '<i class="fa-solid fa-moon"></i>'
        : '<i class="fa-solid fa-sun"></i>';
    });
  }

  // 2. Gestion de l'audio d'ambiance
  const audio = document.getElementById("jazz-bg");
  const playPauseBtn = document.getElementById("playPauseBtn");

  if (audio && playPauseBtn) {
    audio.volume = 0.3;
    playPauseBtn.addEventListener("click", () => {
      if (audio.paused) {
        audio.play().catch(() => {});
        playPauseBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
      } else {
        audio.pause();
        playPauseBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
      }
    });
  }

  // 3. Menu mobile (burger)
  const burger = document.getElementById("burger");
  const navLinks = document.getElementById("nav-links");

  if (burger && navLinks) {
    burger.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("show");
      burger.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("show");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 4. Formulaire de contact (feedback utilisateur)
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      formStatus.textContent = "Merci pour votre message ! Je vous répondrai rapidement.";
      contactForm.reset();
    });
  }
});
