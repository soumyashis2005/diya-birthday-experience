/* ==========================================
   FEATURES MODULE:
   - Live Birthday Countdown (22 December, Asia/Kolkata) + Preview Mode
   - Our Love Scrapbook (3D Page Turn)
   - Secret Love Vault (Golden Key & Lock)
   - Our Love Constellation (Interactive Night Sky Canvas)
========================================== */
document.addEventListener("DOMContentLoaded", () => {
  /* ======================================
     1. LIVE BIRTHDAY COUNTDOWN (ASIA/KOLKATA)
  ====================================== */
  const cdGrid = document.getElementById("countdownGrid");
  const cdCelebration = document.getElementById("countdownCelebration");
  const previewBtn = document.getElementById("previewCelebrationBtn");
  const daysEl = document.getElementById("cdDays");
  const hoursEl = document.getElementById("cdHours");
  const minsEl = document.getElementById("cdMinutes");
  const secsEl = document.getElementById("cdSeconds");

  if (cdGrid && cdCelebration && daysEl && hoursEl && minsEl && secsEl) {
    const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
    let previewMode = false;
    let naturalTriggered = false;

    const getKolkataNowParts = (nowMs) => {
      try {
        const fmt = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Kolkata",
          year: "numeric",
          month: "numeric",
          day: "numeric",
          hour: "numeric",
          minute: "numeric",
          second: "numeric",
          hour12: false,
        });
        const parts = {};
        fmt.formatToParts(new Date(nowMs)).forEach((p) => {
          if (p.type !== "literal") parts[p.type] = parseInt(p.value, 10);
        });
        return {
          year: parts.year,
          month: parts.month, // 1-12
          day: parts.day, // 1-31
        };
      } catch {
        const d = new Date(nowMs + IST_OFFSET_MS);
        return {
          year: d.getUTCFullYear(),
          month: d.getUTCMonth() + 1,
          day: d.getUTCDate(),
        };
      }
    };

    const getNextBirthdayUtcMs = (nowMs) => {
      const { year, month, day } = getKolkataNowParts(nowMs);
      if (month === 12 && day === 22) {
        return { isBirthdayToday: true, targetMs: nowMs };
      }
      const targetYear = month === 12 && day > 22 ? year + 1 : year;
      // 22 Dec 00:00:00 Asia/Kolkata converted to UTC milliseconds
      const targetMs = Date.UTC(targetYear, 11, 22, 0, 0, 0) - IST_OFFSET_MS;
      return { isBirthdayToday: false, targetMs };
    };

    const triggerCountdownCelebration = () => {
      if (typeof window.launchConfetti === "function") window.launchConfetti();
      if (typeof window.launchCelebrationHeartsAndSparkles === "function") {
        window.launchCelebrationHeartsAndSparkles(cdCelebration);
      }
      if (typeof window.launchFireworks === "function") window.launchFireworks();
    };

    const renderCountdown = () => {
      if (previewMode) {
        cdGrid.hidden = true;
        cdCelebration.hidden = false;
        return;
      }

      const nowMs = Date.now();
      const { isBirthdayToday, targetMs } = getNextBirthdayUtcMs(nowMs);

      if (isBirthdayToday || targetMs <= nowMs) {
        daysEl.textContent = "00";
        hoursEl.textContent = "00";
        minsEl.textContent = "00";
        secsEl.textContent = "00";
        cdGrid.hidden = true;
        cdCelebration.hidden = false;
        if (!naturalTriggered) {
          naturalTriggered = true;
          triggerCountdownCelebration();
        }
        return;
      }

      cdGrid.hidden = false;
      cdCelebration.hidden = true;

      const diffSec = Math.max(0, Math.floor((targetMs - nowMs) / 1000));
      const days = Math.floor(diffSec / 86400);
      const hours = Math.floor((diffSec % 86400) / 3600);
      const mins = Math.floor((diffSec % 3600) / 60);
      const secs = diffSec % 60;

      daysEl.textContent = String(days).padStart(2, "0");
      hoursEl.textContent = String(hours).padStart(2, "0");
      minsEl.textContent = String(mins).padStart(2, "0");
      secsEl.textContent = String(secs).padStart(2, "0");
    };

    renderCountdown();
    setInterval(renderCountdown, 1000);

    if (previewBtn) {
      previewBtn.addEventListener("click", () => {
        previewMode = !previewMode;
        const label = previewBtn.querySelector("span");
        if (previewMode) {
          if (label) label.textContent = "Return to Live Countdown";
          renderCountdown();
          triggerCountdownCelebration();
        } else {
          if (label) label.textContent = "Preview Birthday Celebration";
          renderCountdown();
        }
      });
    }

    window.addEventListener("birthday:resetStory", () => {
      previewMode = false;
      const label = previewBtn?.querySelector("span");
      if (label) label.textContent = "Preview Birthday Celebration";
      renderCountdown();
    });
  }

  /* ======================================
     2. OUR LOVE SCRAPBOOK (3D PAGE TURN)
  ====================================== */
  const scrapPages = [...document.querySelectorAll(".scrapbook-page")];
  const scrapPrevBtn = document.getElementById("scrapPrevBtn");
  const scrapNextBtn = document.getElementById("scrapNextBtn");
  const scrapIndicator = document.getElementById("scrapIndicator");

  if (scrapPages.length && scrapPrevBtn && scrapNextBtn) {
    let pageIndex = 0;

    const updateScrapbookUI = (prevIdx = null) => {
      scrapPages.forEach((p, idx) => {
        p.classList.remove("is-current", "is-turned-out");
        if (idx === pageIndex) {
          p.classList.add("is-current");
        } else if (prevIdx !== null && idx === prevIdx && pageIndex > prevIdx) {
          p.classList.add("is-turned-out");
        }
      });

      if (scrapIndicator) {
        scrapIndicator.textContent = `Page ${pageIndex + 1} of ${scrapPages.length}`;
      }
      scrapPrevBtn.disabled = pageIndex === 0;
      scrapNextBtn.disabled = pageIndex === scrapPages.length - 1;
    };

    scrapNextBtn.addEventListener("click", () => {
      if (pageIndex < scrapPages.length - 1) {
        const old = pageIndex;
        pageIndex++;
        updateScrapbookUI(old);
      }
    });

    scrapPrevBtn.addEventListener("click", () => {
      if (pageIndex > 0) {
        const old = pageIndex;
        pageIndex--;
        updateScrapbookUI(old);
      }
    });

    // Touch swipe support on touchscreen devices
    const scrapBook = document.getElementById("scrapbookBook");
    if (scrapBook) {
      let scrapStartX = 0;
      scrapBook.addEventListener(
        "touchstart",
        (e) => {
          if (e.changedTouches[0]) scrapStartX = e.changedTouches[0].clientX;
        },
        { passive: true },
      );
      scrapBook.addEventListener(
        "touchend",
        (e) => {
          if (!e.changedTouches[0]) return;
          const dx = e.changedTouches[0].clientX - scrapStartX;
          if (Math.abs(dx) > 45) {
            if (dx < 0 && pageIndex < scrapPages.length - 1) scrapNextBtn.click();
            else if (dx > 0 && pageIndex > 0) scrapPrevBtn.click();
          }
        },
        { passive: true },
      );
    }

    updateScrapbookUI();

    window.addEventListener("birthday:resetStory", () => {
      pageIndex = 0;
      updateScrapbookUI();
    });
  }

  /* ======================================
     3. SECRET LOVE VAULT (KEY & HEART LOCK)
  ====================================== */
  const vaultBox = document.getElementById("vaultBox");
  const vaultUnlockBtn = document.getElementById("vaultUnlockBtn");
  const vaultReplayBtn = document.getElementById("vaultReplayBtn");
  const vaultHeartBurstBtn = document.getElementById("vaultHeartBurstBtn");

  if (vaultBox && vaultUnlockBtn) {
    let vaultOpen = false;
    let vaultTimer = null;

    const unlockVault = () => {
      if (vaultOpen) return;
      vaultOpen = true;
      vaultUnlockBtn.classList.add("is-turning");
      vaultUnlockBtn.setAttribute("aria-expanded", "true");

      vaultTimer = setTimeout(() => {
        vaultBox.classList.add("is-unlocked");
        if (typeof window.launchCelebrationHeartsAndSparkles === "function") {
          window.launchCelebrationHeartsAndSparkles(vaultBox);
        }
      }, 480);
    };

    const lockVault = () => {
      if (vaultTimer) clearTimeout(vaultTimer);
      vaultOpen = false;
      vaultBox.classList.remove("is-unlocked");
      vaultUnlockBtn.classList.remove("is-turning");
      vaultUnlockBtn.setAttribute("aria-expanded", "false");
    };

    vaultUnlockBtn.addEventListener("click", unlockVault);

    if (vaultHeartBurstBtn) {
      vaultHeartBurstBtn.addEventListener("click", () => {
        if (typeof window.launchCelebrationHeartsAndSparkles === "function") {
          window.launchCelebrationHeartsAndSparkles(vaultHeartBurstBtn);
        }
      });
    }

    if (vaultReplayBtn) {
      vaultReplayBtn.addEventListener("click", lockVault);
    }

    window.addEventListener("birthday:resetStory", lockVault);
  }

  /* ======================================
     4. OUR LOVE CONSTELLATION (INTERACTIVE CANVAS)
  ====================================== */
  const constSection = document.getElementById("love-constellation");
  const constCanvas = document.getElementById("constellationCanvas");
  const constNodesEl = document.getElementById("constellationNodes");
  const constPopup = document.getElementById("constellationPopup");
  const popupDate = document.getElementById("popupDate");
  const popupTitle = document.getElementById("popupTitle");
  const popupBody = document.getElementById("popupBody");
  const popupClose = document.getElementById("constellationClose");

  if (constSection && constCanvas && constNodesEl) {
    const ctx = constCanvas.getContext("2d");

    // 8 heart-shaped star coordinates (normalized 0..1) paired with preserved memories
    const memories = [
      {
        x: 0.5,
        y: 0.34,
        date: "July 2025",
        title: "Our Story Begins",
        body: "I first saw you on Instagram, sent you a follow request, and you accepted it.",
      },
      {
        x: 0.34,
        y: 0.24,
        date: "Friendship",
        title: "Our First Conversation",
        body: "A simple \"Hi\" turned into long conversations and becoming close friends.",
      },
      {
        x: 0.24,
        y: 0.41,
        date: "Instagram Notes",
        title: "Little Signs",
        body: "You liked my Instagram Notes almost every day, and those little moments meant a lot to me.",
      },
      {
        x: 0.34,
        y: 0.62,
        date: "January 2026",
        title: "Crush Reveal",
        body: "One day you told me something I'll never forget... I was your crush.",
      },
      {
        x: 0.5,
        y: 0.79,
        date: "February 2026",
        title: "Our Beginning",
        body: "I said \"I Love You\", proposed to you on WhatsApp, and we officially became us.",
      },
      {
        x: 0.66,
        y: 0.62,
        date: "15 March 2026",
        title: "First Meet",
        body: "In Front of GNIT and Baromandir Ghat — a day that became a memory forever.",
      },
      {
        x: 0.76,
        y: 0.41,
        date: "15 March 2026",
        title: "Pink Churidar & Bouquet",
        body: "You wore a beautiful Pink Churidar, and I brought a rose bouquet and gifts.",
      },
      {
        x: 0.66,
        y: 0.24,
        date: "Sweetest Memory",
        title: "The Black Poly Bag",
        body: "Searching from shop to shop for a black poly bag became one of our funniest and sweetest memories.",
      },
    ];

    const starButtons = [];
    let selectedStar = -1;
    let constellationVisible = false;
    let lineProgress = 0;

    const bgStars = Array.from({ length: 75 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.7 + Math.random() * 1.5,
      phase: Math.random() * Math.PI * 2,
      speed: 0.002 + Math.random() * 0.003,
    }));

    const showMemoryPopup = (idx) => {
      selectedStar = idx;
      const m = memories[idx];
      starButtons.forEach((btn, i) => btn.classList.toggle("is-active", i === idx));
      if (popupDate) popupDate.textContent = m.date;
      if (popupTitle) popupTitle.textContent = m.title;
      if (popupBody) popupBody.textContent = m.body;
      if (constPopup) constPopup.hidden = false;
    };

    const hideMemoryPopup = () => {
      selectedStar = -1;
      starButtons.forEach((btn) => btn.classList.remove("is-active"));
      if (constPopup) constPopup.hidden = true;
    };

    memories.forEach((m, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "constellation-star-btn";
      btn.style.left = `${m.x * 100}%`;
      btn.style.top = `${m.y * 100}%`;
      btn.setAttribute("aria-label", `${m.date}: ${m.title}`);
      btn.addEventListener("click", () => showMemoryPopup(idx));
      constNodesEl.appendChild(btn);
      starButtons.push(btn);
    });

    if (popupClose) {
      popupClose.addEventListener("click", hideMemoryPopup);
    }

    let constW = 800;
    let constH = 480;
    const resizeConstellation = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      constW = constCanvas.clientWidth || 800;
      constH = constCanvas.clientHeight || 480;
      constCanvas.width = Math.round(constW * dpr);
      constCanvas.height = Math.round(constH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeConstellation();
    window.addEventListener("resize", resizeConstellation, { passive: true });
    window.addEventListener("orientationchange", () => setTimeout(resizeConstellation, 120), { passive: true });

    const drawConstellation = (now = 0) => {
      requestAnimationFrame(drawConstellation);
      if (document.hidden) return;

      const w = constW;
      const h = constH;
      ctx.clearRect(0, 0, w, h);

      // Background twinkling stars
      for (const s of bgStars) {
        const tw = 0.35 + 0.65 * Math.abs(Math.sin(now * s.speed + s.phase));
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 249, 243, ${(0.65 * tw).toFixed(2)})`;
        ctx.fill();
      }

      if (constellationVisible && lineProgress < 1) {
        lineProgress = Math.min(1, lineProgress + 0.016);
      }

      // Draw gradually forming heart constellation lines
      if (lineProgress > 0) {
        const totalSegments = memories.length;
        const exactSegments = lineProgress * totalSegments;

        ctx.save();
        ctx.strokeStyle = "rgba(232, 213, 183, 0.55)";
        ctx.lineWidth = 1.6;
        ctx.shadowColor = "rgba(232, 213, 183, 0.7)";
        ctx.shadowBlur = 8;

        for (let i = 0; i < totalSegments; i++) {
          if (i >= exactSegments) break;
          const a = memories[i];
          const b = memories[(i + 1) % totalSegments];
          const segProg = Math.min(1, exactSegments - i);
          const ax = a.x * w;
          const ay = a.y * h;
          const bx = ax + (b.x * w - ax) * segProg;
          const by = ay + (b.y * h - ay) * segProg;

          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.lineTo(bx, by);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Halo rings around active star
      if (selectedStar >= 0) {
        const sel = memories[selectedStar];
        const pulse = 14 + 4 * Math.sin(now * 0.006);
        ctx.beginPath();
        ctx.arc(sel.x * w, sel.y * h, pulse, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(232, 213, 183, 0.65)";
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
    };

    requestAnimationFrame(drawConstellation);

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            constellationVisible = true;
          }
        },
        { threshold: 0.25 },
      );
      obs.observe(constSection);
    } else {
      constellationVisible = true;
    }

    window.addEventListener("birthday:resetStory", () => {
      lineProgress = 0;
      hideMemoryPopup();
    });
  }
});
