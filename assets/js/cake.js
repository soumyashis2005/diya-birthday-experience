/* ==========================================
   3D BIRTHDAY CAKE REAL-TIME ENGINE:
   - Five Independently Animated Flames (RAF)
   - Cursor Wind Deflection on Flames
   - Blow Candles (+ Optional Mic Detection)
   - Curling Smoke Particles
   - 3D Knife Slice & Physical Cake Wedge Separation
   - Replay & Reset
========================================== */
document.addEventListener("DOMContentLoaded", () => {
  const cake = document.getElementById("birthdayCake");
  const cakeScene = document.querySelector(".cake-scene");
  const cakeStatus = document.getElementById("cakeStatusMessage");
  const blowBtn = document.getElementById("blowCandlesBtn");
  const micBtn = document.getElementById("micBlowBtn");
  const cutBtn = document.getElementById("cutCakeBtn");
  const replayBtn = document.getElementById("replayCakeBtn");
  const knife = document.getElementById("cakeKnife");
  const banner = document.getElementById("cakeCelebrationBanner");
  const flames = [...document.querySelectorAll(".flame")];

  if (!cake || !blowBtn || !cutBtn || !replayBtn) return;

  let blown = false;
  let cutDone = false;
  let timers = [];
  let micStream = null;
  let audioCtx = null;
  let micMonitorRaf = null;
  let windTilt = 0;

  /* --------------------------------------
     1. Five Independent Live Flame Physics (RAF)
  -------------------------------------- */
  const flameSeeds = flames.map((_, i) => ({
    phaseA: i * 1.37 + Math.random() * 2,
    phaseB: i * 2.11 + Math.random() * 2,
    freqA: 0.006 + i * 0.0009,
    freqB: 0.011 + i * 0.0011,
  }));

  if (cakeScene) {
    cakeScene.addEventListener(
      "mousemove",
      (e) => {
        const rect = cakeScene.getBoundingClientRect();
        const rel = (e.clientX - rect.left) / rect.width - 0.5;
        windTilt = rel * 14;
      },
      { passive: true },
    );
    cakeScene.addEventListener("mouseleave", () => {
      windTilt = 0;
    });
  }

  const animateFlames = (now) => {
    requestAnimationFrame(animateFlames);
    if (blown || document.hidden) return;

    flames.forEach((flame, idx) => {
      const s = flameSeeds[idx];
      const sway =
        Math.sin(now * s.freqA + s.phaseA) * 5.5 +
        Math.cos(now * s.freqB + s.phaseB) * 3.2 +
        windTilt;
      const scaleY = 0.92 + 0.16 * Math.sin(now * (s.freqA * 1.4) + s.phaseB);
      const scaleX = 0.94 + 0.08 * Math.cos(now * s.freqB + s.phaseA);
      const glowRadius = 12 + 6 * Math.sin(now * 0.009 + s.phaseA);

      flame.style.transform = `translateX(-50%) rotate(${sway.toFixed(2)}deg) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`;
      flame.style.boxShadow = `0 0 ${glowRadius.toFixed(1)}px rgba(246, 201, 94, 0.92), 0 0 ${(glowRadius * 1.9).toFixed(1)}px rgba(217, 130, 43, 0.55)`;
    });
  };

  requestAnimationFrame(animateFlames);

  /* --------------------------------------
     2. Smoke Trail Particles
  -------------------------------------- */
  const spawnSmoke = (flame) => {
    const rect = flame.getBoundingClientRect();
    const baseX = rect.left + window.scrollX + rect.width / 2;
    const baseY = rect.top + window.scrollY;

    for (let i = 0; i < 3; i++) {
      setTimeout(() => {
        const smoke = document.createElement("span");
        smoke.className = "smoke";
        smoke.style.left = `${baseX + (Math.random() - 0.5) * 4}px`;
        smoke.style.top = `${baseY}px`;
        document.body.appendChild(smoke);

        const driftX = (Math.random() - 0.25) * 24;
        const anim = smoke.animate(
          [
            { opacity: 0.85, transform: "translate(0, 0) scale(0.5)" },
            { opacity: 0.45, transform: `translate(${driftX * 0.5}px, -28px) scale(1.3)` },
            { opacity: 0, transform: `translate(${driftX}px, -62px) scale(2.4)` },
          ],
          { duration: 1550, easing: "ease-out" },
        );
        anim.onfinish = () => smoke.remove();
      }, i * 110);
    }
  };

  /* --------------------------------------
     3. Optional Microphone Blow Helper
  -------------------------------------- */
  const stopMicMonitor = () => {
    if (micMonitorRaf) {
      cancelAnimationFrame(micMonitorRaf);
      micMonitorRaf = null;
    }
    if (micStream) {
      micStream.getTracks().forEach((t) => t.stop());
      micStream = null;
    }
    if (audioCtx && audioCtx.state !== "closed") {
      audioCtx.close().catch(() => {});
      audioCtx = null;
    }
    if (micBtn) {
      micBtn.classList.remove("is-listening");
      const span = micBtn.querySelector("span");
      if (span) span.textContent = "Use Mic to Blow";
    }
  };

  if (
    micBtn &&
    navigator.mediaDevices &&
    typeof navigator.mediaDevices.getUserMedia === "function" &&
    (window.AudioContext || window.webkitAudioContext)
  ) {
    micBtn.hidden = false;
  }

  /* --------------------------------------
     4. Blow Candles -> Cut Cake -> Replay
  -------------------------------------- */
  const blowOutCandles = () => {
    if (blown) return;
    blown = true;
    stopMicMonitor();

    if (micBtn) micBtn.hidden = true;
    blowBtn.hidden = true;

    flames.forEach((flame, idx) => {
      timers.push(
        setTimeout(() => {
          flame.style.opacity = "0";
          flame.style.transform = "translateX(-50%) scale(0.2)";
          spawnSmoke(flame);
        }, idx * 125),
      );
    });

    timers.push(
      setTimeout(() => {
        if (cakeStatus) {
          cakeStatus.textContent = "Your wish deserves to come true.";
        }
        cutBtn.hidden = false;
      }, 780),
    );
  };

  const cutTheCake = () => {
    if (!blown || cutDone) return;
    cutDone = true;
    cutBtn.hidden = true;

    if (knife) {
      knife.classList.remove("is-done");
      knife.classList.add("is-cutting");
    }

    timers.push(
      setTimeout(() => {
        cake.classList.add("is-cut");
        if (knife) {
          knife.classList.remove("is-cutting");
          knife.classList.add("is-done");
        }
        if (typeof launchCelebrationHeartsAndSparkles === "function") {
          launchCelebrationHeartsAndSparkles(cake);
        }
      }, 650),
    );

    timers.push(
      setTimeout(() => {
        if (typeof launchConfetti === "function") launchConfetti();
        if (typeof launchFireworks === "function") launchFireworks();
        if (banner) banner.classList.add("is-visible");
        replayBtn.hidden = false;
      }, 1150),
    );
  };

  const resetCake = () => {
    timers.forEach((t) => clearTimeout(t));
    timers = [];
    stopMicMonitor();

    blown = false;
    cutDone = false;

    cake.classList.remove("is-cut");
    if (knife) knife.classList.remove("is-cutting", "is-done");
    if (banner) banner.classList.remove("is-visible");

    flames.forEach((flame) => {
      flame.style.opacity = "1";
    });

    if (cakeStatus) cakeStatus.textContent = "Make a wish, Diya!";

    blowBtn.hidden = false;
    cutBtn.hidden = true;
    replayBtn.hidden = true;

    if (
      micBtn &&
      navigator.mediaDevices &&
      typeof navigator.mediaDevices.getUserMedia === "function"
    ) {
      micBtn.hidden = false;
    }
  };

  blowBtn.addEventListener("click", blowOutCandles);
  cutBtn.addEventListener("click", cutTheCake);
  replayBtn.addEventListener("click", resetCake);

  if (micBtn) {
    micBtn.addEventListener("click", async () => {
      if (blown) return;
      if (micStream) {
        stopMicMonitor();
        return;
      }
      try {
        micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const Ctx = window.AudioContext || window.webkitAudioContext;
        audioCtx = new Ctx();
        const source = audioCtx.createMediaStreamSource(micStream);
        const analyser = audioCtx.createAnalyser();
        analyser.fftSize = 256;
        source.connect(analyser);

        const data = new Uint8Array(analyser.frequencyBinCount);
        micBtn.classList.add("is-listening");
        const label = micBtn.querySelector("span");
        if (label) label.textContent = "Blow gently now...";

        const checkBlow = () => {
          if (blown || !micStream) return;
          analyser.getByteFrequencyData(data);
          let sum = 0;
          for (let i = 0; i < 24; i++) sum += data[i];
          if (sum / 24 > 62) {
            blowOutCandles();
            return;
          }
          micMonitorRaf = requestAnimationFrame(checkBlow);
        };
        micMonitorRaf = requestAnimationFrame(checkBlow);
      } catch {
        stopMicMonitor();
        if (cakeStatus) {
          cakeStatus.textContent = "Make a wish, Diya! Click Blow Candles when ready.";
        }
      }
    });
  }

  window.addEventListener("birthday:resetStory", resetCake);
});
