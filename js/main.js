
/* =========================================
   FOR TRUST, OBVIOUSLY.
   Navigation and interactions
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menu-toggle");
  const chapterMenu = document.getElementById("chapter-menu");

  if (!menuToggle || !chapterMenu) return;

  function openMenu() {
    chapterMenu.hidden = false;
    menuToggle.setAttribute("aria-expanded", "true");

    const icon = menuToggle.querySelector(".menu-icon");
    if (icon) icon.textContent = "×";
  }

  function closeMenu() {
    chapterMenu.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");

    const icon = menuToggle.querySelector(".menu-icon");
    if (icon) icon.textContent = "＋";
  }

  function toggleMenu() {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  menuToggle.addEventListener("click", toggleMenu);

  chapterMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", (event) => {
    const clickedInsideMenu = chapterMenu.contains(event.target);
    const clickedToggle = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedToggle) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });
});
