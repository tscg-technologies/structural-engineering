/* ==========================================================================
   Structural Engineering — Core Navigation, Interactions & Accessibility
   ========================================================================== */

(() => {
  "use strict";

  const initStickyHeader = () => {
    const header = document.querySelector(".site-header");
    if (!header) return;

    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  };

  const initMobileNavigation = () => {
    const menuBtn = document.querySelector(".mobile-menu-btn");
    const drawer = document.querySelector(".nav-drawer");
    if (!menuBtn || !drawer) return;

    const setMenuOpen = (isOpen) => {
      drawer.classList.toggle("is-open", isOpen);
      menuBtn.setAttribute("aria-expanded", String(isOpen));
      menuBtn.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
      document.body.style.overflow = isOpen ? "hidden" : "";
    };

    menuBtn.addEventListener("click", () => {
      const currentlyOpen = drawer.classList.contains("is-open");
      setMenuOpen(!currentlyOpen);
    });

    // Dropdown toggles inside mobile and desktop keyboard access
    const dropdownItems = document.querySelectorAll(".nav-item.has-dropdown");
    dropdownItems.forEach((item) => {
      const toggle = item.querySelector(".dropdown-toggle");
      if (!toggle) return;

      toggle.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const willOpen = !item.classList.contains("is-open");

        dropdownItems.forEach((other) => {
          if (other !== item) {
            other.classList.remove("is-open");
            const otherBtn = other.querySelector(".dropdown-toggle");
            if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
          }
        });

        item.classList.toggle("is-open", willOpen);
        toggle.setAttribute("aria-expanded", String(willOpen));
      });
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".nav-item.has-dropdown")) {
        dropdownItems.forEach((item) => {
          item.classList.remove("is-open");
          const btn = item.querySelector(".dropdown-toggle");
          if (btn) btn.setAttribute("aria-expanded", "false");
        });
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        dropdownItems.forEach((item) => {
          item.classList.remove("is-open");
          const btn = item.querySelector(".dropdown-toggle");
          if (btn) btn.setAttribute("aria-expanded", "false");
        });
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1024 && drawer.classList.contains("is-open")) {
        setMenuOpen(false);
      }
    });
  };

  const initActiveNav = () => {
    const currentFile = window.location.pathname.split("/").pop() || "index.html";
    const servicePages = new Set([
      "services.html",
      "structural-design.html",
      "structural-analysis.html",
      "steel-structure-design.html",
      "concrete-structure-design.html",
      "foundation-design.html",
      "structural-audit.html"
    ]);
    const aboutPages = new Set(["about.html", "engineering-process.html", "faq.html"]);
    const projectPages = new Set(["projects.html", "project-details.html"]);

    document.querySelectorAll(".nav-item").forEach((item) => {
      item.classList.remove("is-active");
    });

    document.querySelectorAll(".nav-menu a").forEach((link) => {
      const href = link.getAttribute("href") || "";
      if (href === currentFile) {
        link.classList.add("is-current");
        const parentItem = link.closest(".nav-item");
        if (parentItem) parentItem.classList.add("is-active");
      }
    });

    if (servicePages.has(currentFile)) {
      const el = document.querySelector('[data-nav="services"]');
      if (el) el.classList.add("is-active");
    } else if (aboutPages.has(currentFile)) {
      const el = document.querySelector('[data-nav="about"]');
      if (el) el.classList.add("is-active");
    } else if (projectPages.has(currentFile)) {
      const el = document.querySelector('[data-nav="projects"]');
      if (el) el.classList.add("is-active");
    }
  };

  const initCapabilityTabs = () => {
    const tabBtns = document.querySelectorAll(".cap-tab-btn");
    const panels = document.querySelectorAll(".cap-panel");
    if (!tabBtns.length || !panels.length) return;

    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.dataset.capTarget;

        tabBtns.forEach((b) => {
          b.classList.remove("is-active");
          b.setAttribute("aria-selected", "false");
        });
        panels.forEach((p) => p.classList.remove("is-active"));

        btn.classList.add("is-active");
        btn.setAttribute("aria-selected", "true");
        const targetPanel = document.getElementById(targetId);
        if (targetPanel) targetPanel.classList.add("is-active");
      });
    });
  };

  const initFaqAccordion = () => {
    const triggers = document.querySelectorAll(".faq-trigger");
    if (!triggers.length) return;

    triggers.forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const item = trigger.closest(".faq-item");
        if (!item) return;

        const isOpen = item.classList.contains("is-open");
        const list = item.closest(".faq-list");
        if (list) {
          list.querySelectorAll(".faq-item.is-open").forEach((openItem) => {
            if (openItem !== item) {
              openItem.classList.remove("is-open");
              const t = openItem.querySelector(".faq-trigger");
              if (t) t.setAttribute("aria-expanded", "false");
            }
          });
        }

        item.classList.toggle("is-open", !isOpen);
        trigger.setAttribute("aria-expanded", String(!isOpen));
      });
    });
  };

  const initScrollReveal = () => {
    const revealEls = document.querySelectorAll(".reveal");
    if (!revealEls.length) return;

    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => observer.observe(el));
  };

  document.addEventListener("DOMContentLoaded", () => {
    initStickyHeader();
    initMobileNavigation();
    initActiveNav();
    initCapabilityTabs();
    initFaqAccordion();
    initScrollReveal();
  });
})();
