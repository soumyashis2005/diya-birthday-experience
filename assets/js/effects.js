/* ==========================================
   REAL-TIME CANVAS PHYSICS ENGINE:
   - Intro Golden Dust
   - Live Falling Rose Petals, Glowing Hearts, Twinkling Stars
   - Physics Fireworks (Rockets + Gravity Bursts)
   - Celebration Confetti, Hearts & Sparkles
   - DPR Scaling, Low-Power Optimization & Orientation Handling
========================================== */
document.addEventListener("DOMContentLoaded", () => {
  const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
  const isDesktop = hasFinePointer && window.innerWidth >= 992;
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const isLowPower =
    (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) ||
    (navigator.deviceMemory && navigator.deviceMemory <= 4) ||
    window.innerWidth < 768;

  const getDpr = () => Math.min(window.devicePixelRatio || 1, 2);

  /* --------------------------------------
     1. Desktop-Only Heart Cursor Glow (RAF)
  -------------------------------------- */
  const glow = document.querySelector(".cursor-glow");
  if (glow) {
    if (!isDesktop || prefersReducedMotion) {
      glow.remove();
    } else {
      let tx = -200;
      let ty = -200;
      let cx = -200;
      let cy = -200;
      let active = false;

      const stepCursor = () => {
        if (!active || document.hidden) return;
        cx += (tx - cx) * 0.24;
        cy += (ty - cy) * 0.24;
        glow.style.left = `${cx.toFixed(1)}px`;
        glow.style.top = `${cy.toFixed(1)}px`;
        if (Math.abs(tx - cx) > 0.3 || Math.abs(ty - cy) > 0.3) {
          requestAnimationFrame(stepCursor);
        } else {
          active = false;
        }
      };

      document.addEventListener(
        "mousemove",
        (e) => {
          tx = e.clientX;
          ty = e.clientY;
          glow.style.opacity = "0.85";
          if (!active) {
            active = true;
            requestAnimationFrame(stepCursor);
          }
        },
        { passive: true },
      );

      document.addEventListener("mouseleave", () => {
        glow.style.opacity = "0";
      });
    }
  }

  /* --------------------------------------
     2. Desktop Magnetic Buttons
  -------------------------------------- */
  if (isDesktop && !prefersReducedMotion) {
    document.querySelectorAll(".magnetic-btn").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const rx = (e.clientX - rect.left - rect.width / 2) * 0.16;
        const ry = (e.clientY - rect.top - rect.height / 2) * 0.2;
        btn.style.transform = `translate(${rx.toFixed(1)}px, ${ry.toFixed(1)}px)`;
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "";
      });
    });
  }

  /* --------------------------------------
     3. Intro Golden Dust Canvas (DPR Scaled)
  -------------------------------------- */
  const introCanvas = document.getElementById("introParticles");
  let introAnimId = null;

  if (introCanvas) {
    const ctx = introCanvas.getContext("2d");
    let introW = window.innerWidth;
    let introH = window.innerHeight;

    const resizeIntro = () => {
      const dpr = getDpr();
      introW = window.innerWidth;
      introH = window.innerHeight;
      introCanvas.width = Math.round(introW * dpr);
      introCanvas.height = Math.round(introH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeIntro();
    window.addEventListener("resize", resizeIntro, { passive: true });
    window.addEventListener("orientationchange", () => setTimeout(resizeIntro, 120), {
      passive: true,
    });

    const count = prefersReducedMotion ? 16 : isLowPower ? 24 : 52;
    const dust = Array.from({ length: count }, () => ({
      x: Math.random() * introW,
      y: Math.random() * introH,
      r: 1.1 + Math.random() * 2.5,
      vy: -0.22 - Math.random() * 0.42,
      vx: (Math.random() - 0.5) * 0.25,
      phase: Math.random() * Math.PI * 2,
      a: 0.3 + Math.random() * 0.6,
    }));

    const drawIntroDust = (now = 0) => {
      const introEl = document.getElementById("cinematic-intro");
      if (!introEl || introEl.classList.contains("is-dismissed")) {
        introAnimId = null;
        return;
      }
      if (!document.hidden) {
        ctx.clearRect(0, 0, introW, introH);
        for (const p of dust) {
          p.x += p.vx + Math.sin(now * 0.001 + p.phase) * 0.18;
          p.y += p.vy;
          if (p.y < -10) {
            p.y = introH + 10;
            p.x = Math.random() * introW;
          }
          const pulse = 0.7 + 0.3 * Math.sin(now * 0.003 + p.phase);
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(197, 155, 95, ${(p.a * pulse).toFixed(2)})`;
          ctx.fill();
        }
      }
      introAnimId = requestAnimationFrame(drawIntroDust);
    };

    const startIntroCanvas = () => {
      if (!introAnimId) introAnimId = requestAnimationFrame(drawIntroDust);
    };

    startIntroCanvas();
    window.addEventListener("birthday:resetStory", () => {
      setTimeout(startIntroCanvas, 80);
    });
  }

  /* --------------------------------------
     4. Live Ambient Canvas (DPR Scaled):
        Falling Rose Petals + Hearts + Golden Dust + Stars
  -------------------------------------- */
  const ambientCanvas = document.getElementById("ambientCanvas");

  if (ambientCanvas) {
    const ctx = ambientCanvas.getContext("2d");
    let ambW = window.innerWidth;
    let ambH = window.innerHeight;

    const resizeAmbient = () => {
      const dpr = getDpr();
      ambW = window.innerWidth;
      ambH = window.innerHeight;
      ambientCanvas.width = Math.round(ambW * dpr);
      ambientCanvas.height = Math.round(ambH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeAmbient();
    window.addEventListener("resize", resizeAmbient, { passive: true });
    window.addEventListener("orientationchange", () => setTimeout(resizeAmbient, 120), {
      passive: true,
    });

    const scale = prefersReducedMotion ? 0.35 : isLowPower ? 0.55 : 1;
    const petalColors = ["#E9B5C0", "#D994A1", "#F5DDE2", "#C98791"];
    const totalPetals = Math.max(6, Math.round(22 * scale));
    const totalHearts = Math.max(4, Math.round(12 * scale));
    const totalDust = Math.max(8, Math.round(24 * scale));
    const totalStars = Math.max(6, Math.round(18 * scale));

    const petals = Array.from({ length: totalPetals }, () => ({
      x: Math.random() * ambW,
      y: Math.random() * ambH,
      size: 6 + Math.random() * 7,
      vy: 0.45 + Math.random() * 0.7,
      vx: -0.25 + Math.random() * 0.5,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.025,
      flip: Math.random() * Math.PI * 2,
      vflip: 0.02 + Math.random() * 0.03,
      swayPhase: Math.random() * Math.PI * 2,
      color: petalColors[Math.floor(Math.random() * petalColors.length)],
      alpha: 0.5 + Math.random() * 0.35,
    }));

    const hearts = Array.from({ length: totalHearts }, () => ({
      x: Math.random() * ambW,
      y: Math.random() * ambH,
      size: 11 + Math.random() * 9,
      vy: -0.32 - Math.random() * 0.4,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.25 + Math.random() * 0.35,
    }));

    const orbs = Array.from({ length: totalDust }, () => ({
      x: Math.random() * ambW,
      y: Math.random() * ambH,
      r: 1.2 + Math.random() * 2.4,
      vy: -0.15 - Math.random() * 0.28,
      vx: (Math.random() - 0.5) * 0.2,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.28 + Math.random() * 0.42,
    }));

    const stars = Array.from({ length: totalStars }, () => ({
      x: Math.random() * ambW,
      y: Math.random() * ambH,
      size: 2.8 + Math.random() * 3.5,
      phase: Math.random() * Math.PI * 2,
    }));

    const drawPetalShape = (s) => {
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.bezierCurveTo(s * 0.95, -s * 0.55, s * 0.85, s * 0.65, 0, s);
      ctx.bezierCurveTo(-s * 0.85, s * 0.65, -s * 0.95, -s * 0.55, 0, -s);
      ctx.fill();
    };

    const renderAmbient = (now) => {
      requestAnimationFrame(renderAmbient);
      if (document.hidden) return;

      ctx.clearRect(0, 0, ambW, ambH);

      for (const p of petals) {
        p.y += p.vy;
        p.x += p.vx + Math.sin(now * 0.0012 + p.swayPhase) * 0.42;
        p.rot += p.vrot;
        p.flip += p.vflip;

        if (p.y > ambH + 24) {
          p.y = -24;
          p.x = Math.random() * ambW;
        }
        if (p.x < -30) p.x = ambW + 20;
        if (p.x > ambW + 30) p.x = -20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(1, Math.max(0.25, Math.abs(Math.cos(p.flip))));
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        drawPetalShape(p.size);
        ctx.restore();
      }

      for (const h of hearts) {
        h.y += h.vy;
        h.x += Math.sin(now * 0.001 + h.phase) * 0.28;
        if (h.y < -24) {
          h.y = ambH + 24;
          h.x = Math.random() * ambW;
        }
        const glowPulse = 0.75 + 0.25 * Math.sin(now * 0.0025 + h.phase);
        ctx.save();
        ctx.globalAlpha = h.alpha * glowPulse;
        ctx.shadowColor = "rgba(201, 135, 145, 0.75)";
        ctx.shadowBlur = 10;
        ctx.fillStyle = "#C98791";
        ctx.font = `${h.size}px serif`;
        ctx.fillText("♥", h.x, h.y);
        ctx.restore();
      }

      for (const o of orbs) {
        o.y += o.vy;
        o.x += o.vx;
        if (o.y < -10) {
          o.y = ambH + 10;
          o.x = Math.random() * ambW;
        }
        const tw = 0.65 + 0.35 * Math.sin(now * 0.003 + o.phase);
        ctx.beginPath();
        ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(197, 155, 95, ${(o.alpha * tw).toFixed(2)})`;
        ctx.fill();
      }

      for (const st of stars) {
        const tw = 0.2 + 0.8 * Math.abs(Math.sin(now * 0.002 + st.phase));
        ctx.save();
        ctx.globalAlpha = 0.35 * tw;
        ctx.fillStyle = "#C59B5F";
        ctx.font = `${Math.round(st.size * 2)}px serif`;
        ctx.fillText("✦", st.x, st.y);
        ctx.restore();
      }
    };

    requestAnimationFrame(renderAmbient);
  }

  /* --------------------------------------
     4b. Double-Click / Double-Tap Floating Heart Reactions
  -------------------------------------- */
  const mainEl = document.querySelector("main");
  if (mainEl) {
    const spawnDoubleTapHearts = (clientX, clientY) => {
      if (typeof window.launchCelebrationHeartsAndSparkles === "function") {
        window.launchCelebrationHeartsAndSparkles({
          getBoundingClientRect: () => ({ left: clientX, top: clientY, width: 0, height: 0 }),
        });
      }
    };

    mainEl.addEventListener("dblclick", (e) => {
      if (e.target.closest("button, a, input")) return;
      spawnDoubleTapHearts(e.clientX, e.clientY);
    });

    let lastTap = 0;
    mainEl.addEventListener(
      "touchend",
      (e) => {
        if (e.target.closest("button, a, input")) return;
        const now = Date.now();
        if (now - lastTap < 320 && e.changedTouches[0]) {
          spawnDoubleTapHearts(e.changedTouches[0].clientX, e.changedTouches[0].clientY);
        }
        lastTap = now;
      },
      { passive: true },
    );
  }

  /* --------------------------------------
     5. Real-Time Physics Fireworks & Confetti Engine (DPR Scaled)
  -------------------------------------- */
  const fxCanvas = document.getElementById("fxCanvas");
  const finaleCanvas = document.getElementById("finaleCanvas");
  const endingSection = document.getElementById("cinematic-ending");

  const createFireworkSystem = (canvas) => {
    if (!canvas) return null;
    const ctx = canvas.getContext("2d");
    const rockets = [];
    const sparks = [];
    const confettiPieces = [];
    const palette = ["#E8D5B7", "#F5DDE2", "#C98791", "#FFD98E", "#FFF9F3", "#A8B5A0"];
    let rafId = null;
    let logicalW = window.innerWidth;
    let logicalH = window.innerHeight;

    const resize = () => {
      const dpr = getDpr();
      if (canvas === finaleCanvas && endingSection) {
        logicalW = endingSection.clientWidth || window.innerWidth;
        logicalH = endingSection.clientHeight || window.innerHeight;
      } else {
        logicalW = window.innerWidth;
        logicalH = window.innerHeight;
      }
      canvas.width = Math.round(logicalW * dpr);
      canvas.height = Math.round(logicalH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("orientationchange", () => setTimeout(resize, 120), {
      passive: true,
    });

    const detonate = (x, y, color) => {
      const count = isLowPower ? 26 : 50;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
        const speed = 1.8 + Math.random() * 4.2;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          drag: 0.972,
          gravity: 0.048,
          alpha: 1,
          decay: 0.012 + Math.random() * 0.01,
          size: 1.6 + Math.random() * 2.1,
          color: Math.random() > 0.25 ? color : "#FFF9F3",
          twinkle: Math.random() * Math.PI * 2,
        });
      }
    };

    const spawnRocket = (targetX) => {
      const startX = targetX ?? logicalW * (0.18 + Math.random() * 0.64);
      const startY = logicalH - 10;
      const targetY = logicalH * (0.15 + Math.random() * 0.32);
      const color = palette[Math.floor(Math.random() * palette.length)];
      rockets.push({
        x: startX,
        y: startY,
        vx: (Math.random() - 0.5) * 1.6,
        vy: -(8.5 + Math.random() * 3.5),
        targetY,
        color,
        trail: [],
      });
      ensureRunning();
    };

    const spawnConfetti = (count = 85) => {
      for (let i = 0; i < count; i++) {
        confettiPieces.push({
          kind: i % 5 === 0 ? "heart" : i % 5 === 1 ? "sparkle" : "ribbon",
          x: Math.random() * logicalW,
          y: -20 - Math.random() * 90,
          vx: (Math.random() - 0.5) * 2.4,
          vy: 2.2 + Math.random() * 3.2,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.14,
          tilt: Math.random() * Math.PI * 2,
          w: 7 + Math.random() * 5,
          h: 11 + Math.random() * 6,
          color: palette[Math.floor(Math.random() * palette.length)],
          alpha: 1,
        });
      }
      ensureRunning();
    };

    const spawnOriginBurst = (cx, cy, count = 28) => {
      for (let i = 0; i < count; i++) {
        const angle = -Math.PI + Math.random() * Math.PI * 2;
        const speed = 2.4 + Math.random() * 4.5;
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2.2,
          drag: 0.96,
          gravity: 0.055,
          alpha: 1,
          decay: 0.015,
          size: 2.4 + Math.random() * 2,
          color: i % 2 === 0 ? "#E8D5B7" : "#C98791",
          twinkle: Math.random() * Math.PI * 2,
          symbol: i % 3 === 0 ? "♥" : i % 3 === 1 ? "✦" : null,
        });
      }
      ensureRunning();
    };

    const tick = (now = 0) => {
      if (document.hidden) {
        rafId = requestAnimationFrame(tick);
        return;
      }

      ctx.clearRect(0, 0, logicalW, logicalH);

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 8) r.trail.shift();

        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.14;

        ctx.strokeStyle = r.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        r.trail.forEach((pt, idx) => {
          if (idx === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.stroke();

        ctx.fillStyle = "#FFF9F3";
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.5, 0, Math.PI * 2);
        ctx.fill();

        if (r.vy >= -0.8 || r.y <= r.targetY) {
          detonate(r.x, r.y, r.color);
          rockets.splice(i, 1);
        }
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.vx *= s.drag;
        s.vy = s.vy * s.drag + s.gravity;
        s.x += s.vx;
        s.y += s.vy;
        s.alpha -= s.decay;

        if (s.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        const flicker = 0.72 + 0.28 * Math.sin(now * 0.02 + s.twinkle);
        ctx.save();
        ctx.globalAlpha = Math.max(0, s.alpha * flicker);
        ctx.fillStyle = s.color;
        ctx.shadowColor = s.color;
        ctx.shadowBlur = 8;

        if (s.symbol) {
          ctx.font = `${Math.round(s.size * 5)}px serif`;
          ctx.fillText(s.symbol, s.x, s.y);
        } else {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      for (let i = confettiPieces.length - 1; i >= 0; i--) {
        const c = confettiPieces[i];
        c.x += c.vx + Math.sin(now * 0.004 + c.tilt) * 0.6;
        c.y += c.vy;
        c.rot += c.vrot;
        c.tilt += 0.08;
        if (c.y > logicalH + 30) {
          confettiPieces.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.scale(1, Math.cos(c.tilt));
        ctx.fillStyle = c.color;
        if (c.kind === "heart") {
          ctx.font = "15px serif";
          ctx.fillText("♥", -6, 6);
        } else if (c.kind === "sparkle") {
          ctx.font = "13px serif";
          ctx.fillText("✦", -5, 5);
        } else {
          ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        }
        ctx.restore();
      }

      if (rockets.length || sparks.length || confettiPieces.length || canvas._keepAlive) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
        ctx.clearRect(0, 0, logicalW, logicalH);
      }
    };

    const ensureRunning = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    return {
      spawnRocket,
      spawnConfetti,
      spawnOriginBurst,
      ensureRunning,
      resize,
      clear: () => {
        rockets.length = 0;
        sparks.length = 0;
        confettiPieces.length = 0;
        ctx.clearRect(0, 0, logicalW, logicalH);
      },
    };
  };

  const fxSystem = createFireworkSystem(fxCanvas);
  const finaleSystem = createFireworkSystem(finaleCanvas);

  let finaleTimer = null;
  window.startFinaleCanvas = () => {
    if (!finaleSystem || !finaleCanvas) return;
    finaleCanvas._keepAlive = true;
    finaleSystem.resize();
    finaleSystem.spawnRocket();
    setTimeout(() => finaleSystem.spawnRocket(), 380);
    if (!finaleTimer && !prefersReducedMotion) {
      finaleTimer = setInterval(() => {
        if (!document.hidden) finaleSystem.spawnRocket();
      }, isLowPower ? 1750 : 1250);
    }
  };

  window.stopFinaleCanvas = () => {
    if (finaleTimer) {
      clearInterval(finaleTimer);
      finaleTimer = null;
    }
    if (finaleCanvas) finaleCanvas._keepAlive = false;
    if (finaleSystem) finaleSystem.clear();
  };

  window.launchConfetti = () => {
    if (fxSystem) fxSystem.spawnConfetti(isLowPower ? 42 : 90);
  };

  window.launchFireworks = () => {
    if (!fxSystem) return;
    const count = isLowPower ? 3 : 4;
    for (let i = 0; i < count; i++) {
      setTimeout(() => fxSystem.spawnRocket(), i * 320);
    }
  };

  window.launchCelebrationHeartsAndSparkles = (originEl) => {
    if (!fxSystem) return;
    const rect = originEl
      ? originEl.getBoundingClientRect()
      : { left: window.innerWidth / 2 - 20, top: window.innerHeight / 2, width: 40, height: 40 };
    fxSystem.spawnOriginBurst(
      rect.left + rect.width / 2,
      rect.top + rect.height / 2,
      isLowPower ? 18 : 28,
    );
  };
});
