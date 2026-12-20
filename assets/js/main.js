/* ==========================================
   MAIN CONTROLLER: CINEMATIC INTRO, NAVIGATION,
   3D PARALLAX, TONE TRANSITIONS & REPLAY RESET
========================================== */
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}
window.scrollTo(0, 0);

document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) {
    lucide.createIcons();
  }

  /* --------------------------------------
     1. Pause Off-Screen Loops When Tab Hidden
  -------------------------------------- */
  document.addEventListener("visibilitychange", () => {
    document.body.classList.toggle("is-hidden-tab", document.hidden);
  });

  /* --------------------------------------
     2. Cinematic Introduction Overlay
  -------------------------------------- */
  const intro = document.getElementById("cinematic-intro");
  const enterBtn = document.getElementById("enterStoryBtn");
  const hero = document.querySelector(".hero");

  const lockBodyForIntro = (locked) => {
    document.body.classList.toggle("no-scroll", locked);
  };

  if (intro) {
    lockBodyForIntro(true);
    // Smooth automatic loading transition into the main birthday website (~2.4s)
    setTimeout(() => {
      if (!intro.classList.contains("is-dismissed")) {
        enterStory();
      }
    }, 2400);
  }

  const enterStory = () => {
    if (intro && !intro.classList.contains("is-dismissed")) {
      intro.classList.add("is-dismissed");
      intro.setAttribute("aria-hidden", "true");
      setTimeout(() => {
        if (intro.classList.contains("is-dismissed")) {
          intro.style.display = "none";
        }
      }, 920);
    }
    lockBodyForIntro(false);
    if (hero) {
      hero.classList.remove("animate");
      void hero.offsetWidth;
      hero.classList.add("animate");
    }
    window.dispatchEvent(new CustomEvent("birthday:introEntered"));
  };

  if (enterBtn) {
    enterBtn.addEventListener("click", enterStory);
  }

  /* --------------------------------------
     3. Navbar Scroll State & Mobile Drawer
  -------------------------------------- */
  const navbar = document.getElementById("navbar");
  const navToggle = document.getElementById("navToggle");
  const mobileNav = document.getElementById("mobileNav");
  const allNavLinks = document.querySelectorAll(".nav-link, .mobile-nav-link");

  const setMobileMenuState = (open) => {
    if (!navToggle || !mobileNav) return;
    navToggle.classList.toggle("is-open", open);
    mobileNav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute(
      "aria-label",
      open ? "Close navigation menu" : "Open navigation menu",
    );
    mobileNav.setAttribute("aria-hidden", String(!open));

    const introHidden = !intro || intro.classList.contains("is-dismissed");
    if (introHidden) {
      document.body.classList.toggle("no-scroll", open);
    }
  };

  if (navToggle && mobileNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.classList.contains("is-open");
      setMobileMenuState(!isOpen);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mobileNav.classList.contains("is-open")) {
        setMobileMenuState(false);
        navToggle.focus();
      }
    });

    document.addEventListener("click", (e) => {
      if (
        mobileNav.classList.contains("is-open") &&
        navbar &&
        !navbar.contains(e.target)
      ) {
        setMobileMenuState(false);
      }
    });
  }

  /* --------------------------------------
     4. Smooth Anchor Navigation
  -------------------------------------- */
  const smoothTargets = document.querySelectorAll(
    '.nav-brand, .nav-link, .mobile-nav-link, .hero-btn, .scroll-indicator[href^="#"]',
  );

  smoothTargets.forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (!href || !href.startsWith("#")) return;
      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      setMobileMenuState(false);
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  /* --------------------------------------
     5. IntersectionObserver Section Tracking
        & Gradual Background Tone Shifts
  -------------------------------------- */
  const trackedSections = document.querySelectorAll(
    "header[id], section[id]:not(#cinematic-intro)",
  );

  const setActiveNav = (activeId) => {
    const mappedId =
      activeId === "first-meet"
        ? "journey"
        : activeId === "love-constellation"
          ? "scrapbook"
          : activeId === "future-dreams"
            ? "birthday-letter"
            : activeId === "cinematic-ending"
              ? "grand-finale"
              : activeId;

    allNavLinks.forEach((link) => {
      const targetId = link.getAttribute("href")?.replace("#", "");
      link.classList.toggle("active", targetId === mappedId);
    });

    if (navbar) {
      navbar.classList.toggle(
        "scrolled-dark",
        activeId === "cinematic-ending" || activeId === "love-constellation",
      );
    }
  };

  if ("IntersectionObserver" in window && trackedSections.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            const tone = entry.target.getAttribute("data-theme-tone") || "ivory";
            document.body.setAttribute("data-tone", tone);
            if (id) setActiveNav(id);
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.01 },
    );

    trackedSections.forEach((sec) => sectionObserver.observe(sec));
  }

  /* --------------------------------------
     6. Scroll-Linked Floral Parallax & Navbar Bg
  -------------------------------------- */
  const parallaxLayers = document.querySelectorAll(".parallax-layer");
  let parallaxRaf = null;

  const updateScrollEffects = () => {
    parallaxRaf = null;
    const y = window.scrollY;
    if (navbar) {
      navbar.classList.toggle("scrolled", y > 40);
    }
    parallaxLayers.forEach((el) => {
      const depth = parseFloat(el.getAttribute("data-depth") || "0.03");
      el.style.transform = `translate3d(0, ${(y * depth).toFixed(1)}px, 0)`;
    });
  };

  updateScrollEffects();
  window.addEventListener(
    "scroll",
    () => {
      if (!parallaxRaf) {
        parallaxRaf = requestAnimationFrame(updateScrollEffects);
      }
    },
    { passive: true },
  );

  /* --------------------------------------
     7. Desktop 3D Camera Tilt Parallax
  -------------------------------------- */
  if (window.matchMedia("(pointer: fine)").matches && window.innerWidth >= 992) {
    const tiltCards = document.querySelectorAll(".tilt-3d");
    tiltCards.forEach((card) => {
      const strength = parseFloat(card.getAttribute("data-tilt-strength") || "5");
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        const rx = (-ny * strength).toFixed(2);
        const ry = (nx * strength).toFixed(2);
        card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  /* --------------------------------------
     8. "Watch Our Story Again" Replay Flow
  -------------------------------------- */
  const watchAgainBtn = document.getElementById("watchAgainBtn");

  if (watchAgainBtn) {
    watchAgainBtn.addEventListener("click", () => {
      setMobileMenuState(false);

      window.scrollTo({ top: 0, behavior: "smooth" });

      setTimeout(() => {
        window.dispatchEvent(new CustomEvent("birthday:resetStory"));

        if (intro) {
          const stage = intro.querySelector(".intro-stage");
          if (stage) {
            const cloned = stage.cloneNode(true);
            stage.replaceWith(cloned);
            if (window.lucide) lucide.createIcons();
            const newEnterBtn = document.getElementById("enterStoryBtn");
            if (newEnterBtn) newEnterBtn.addEventListener("click", enterStory);
          }
          intro.style.display = "flex";
          void intro.offsetWidth;
          intro.classList.remove("is-dismissed");
          intro.setAttribute("aria-hidden", "false");
          lockBodyForIntro(true);
          setTimeout(() => {
            if (!intro.classList.contains("is-dismissed")) {
              enterStory();
            }
          }, 2400);
        }

        document.body.setAttribute("data-tone", "ivory");
        setActiveNav("hero");
      }, 650);
    });
  }
});
