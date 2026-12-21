(function () {
  // 1. Theme toggle (light / dark) with localStorage persistence
  const root = document.documentElement;
  const toggleBtn = document.getElementById("theme-toggle");
  const iconEl = toggleBtn ? toggleBtn.querySelector(".theme-icon") : null;

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (iconEl) {
      iconEl.textContent = theme === "dark" ? "☀" : "☾";
    }
  }

  const savedTheme = localStorage.getItem("theme");
  const prefersDark =
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem("theme", next);
    });
  }

  // 2. Publications filter (All / Selected)
  const filterBtns = document.querySelectorAll(".filter-btn");
  const pubItems = document.querySelectorAll(".pub-item");

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const mode = btn.getAttribute("data-filter");
      filterBtns.forEach(function (b) {
        b.classList.toggle("active", b === btn);
      });
      pubItems.forEach(function (item) {
        const isSelected = item.getAttribute("data-selected") === "true";
        item.hidden = mode === "selected" && !isSelected;
      });
    });
  });

  // 3. BibTeX toggle & copy
  document.querySelectorAll(".bibtex-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const targetId = btn.getAttribute("data-target");
      const box = document.getElementById(targetId);
      if (box) {
        box.hidden = !box.hidden;
      }
    });
  });

  document.querySelectorAll(".copy-bib-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const code = btn.parentElement.querySelector("code");
      if (!code) return;
      const text = code.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          btn.textContent = "Copied!";
          setTimeout(function () {
            btn.textContent = "Copy";
          }, 1500);
        });
      }
    });
  });

  // 4. Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
