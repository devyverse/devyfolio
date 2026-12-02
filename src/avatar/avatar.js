document.addEventListener("DOMContentLoaded", () => {
  const heroContent = document.querySelector(".hero-content");
  if (!heroContent) return;

  // Création de la structure de l'avatar avec deux yeux
  const avatar = document.createElement("div");
  avatar.className = "avatar-container";
  avatar.setAttribute("aria-hidden", "true");
  avatar.innerHTML = `
    <div class="avatar-eyes">
      <div class="eye"><span class="pupil"></span></div>
      <div class="eye"><span class="pupil"></span></div>
    </div>
  `;

  heroContent.prepend(avatar);

  const pupils = avatar.querySelectorAll(".pupil");

  // Suivi du curseur par les pupilles (calcul basé sur le centre de chaque œil)
  document.addEventListener("mousemove", (e) => {
    pupils.forEach((pupil) => {
      const eye = pupil.parentElement;
      const rect = eye.getBoundingClientRect();
      const eyeCenterX = rect.left + rect.width / 2;
      const eyeCenterY = rect.top + rect.height / 2;

      const angle = Math.atan2(e.clientY - eyeCenterY, e.clientX - eyeCenterX);
      const maxRadius = (rect.width - pupil.offsetWidth) / 2 - 2;
      const distance = Math.min(
        Math.hypot(e.clientX - eyeCenterX, e.clientY - eyeCenterY) / 15,
        maxRadius
      );

      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance;

      pupil.style.transform = `translate(${x}px, ${y}px)`;
    });
  });

  // Légère réaction magnétique au survol de l'avatar
  avatar.addEventListener("mousemove", (e) => {
    const rect = avatar.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / 10;
    const y = (e.clientY - rect.top - rect.height / 2) / 10;
    avatar.style.transform = `translate(${x}px, ${y}px) scale(1.05)`;
  });

  avatar.addEventListener("mouseleave", () => {
    avatar.style.transform = "translate(0, 0) scale(1)";
  });
});
