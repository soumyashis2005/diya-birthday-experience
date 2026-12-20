/* ==========================================
   UI MODULE: PROGRESS, MUSIC PLAYER, POLAROID
   LIGHTBOX, 3D ENVELOPE + LIVE GLIDING FOUNTAIN PEN,
   AND GRAND FINALE LETTER-BY-LETTER REVEAL
========================================== */
document.addEventListener("DOMContentLoaded", () => {
  /* --------------------------------------
     1. Scroll Progress Bar & Back-to-Top
  -------------------------------------- */
  const progressBar = document.querySelector(".progress-bar");
  const backToTop = document.querySelector(".back-to-top");

  const updateScrollUI = () => {
    const scrollTop = window.scrollY;
    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    }
    if (backToTop) {
      backToTop.classList.toggle("show", scrollTop > 480);
    }
  };

  updateScrollUI();
  window.addEventListener("scroll", updateScrollUI, { passive: true });

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* --------------------------------------
     2. Singleton Music Player:
        Graceful Autoplay + Cinematic Fallback Overlay
        + Fade-In/Out + Volume + Mute
  -------------------------------------- */
  const music = document.getElementById("bgMusic");
  const musicPlayer = document.getElementById("musicPlayer");
  const musicBtn = document.querySelector(".music-toggle");
  const musicLabel = document.querySelector(".music-label");
  const musicVolume = document.getElementById("musicVolume");
  const musicMuteBtn = document.getElementById("musicMuteBtn");
  const musicVolToggleBtn = document.getElementById("musicVolToggleBtn");
  const unlockOverlay = document.getElementById("audioUnlockOverlay");
  const unlockBtn = document.getElementById("audioUnlockBtn");
  const skipAudioBtn = document.getElementById("audioSkipBtn");
  const enterStoryBtn = document.getElementById("enterStoryBtn");

  if (music && musicBtn && musicPlayer && !window.__diyaMusicInitialized) {
    window.__diyaMusicInitialized = true;

    let targetVol = musicVolume ? parseFloat(musicVolume.value) : 0.7;
    let fadeRaf = null;
    let autoplayBlocked = false;
    let userPausedOrSkipped = false;
    music.volume = targetVol;

    const fadeVolumeTo = (dest, durationMs, onDone) => {
      if (fadeRaf) cancelAnimationFrame(fadeRaf);
      const start = music.volume;
      const startTime = performance.now();

      const step = (now) => {
        const t = Math.min(1, (now - startTime) / durationMs);
        music.volume = Math.max(0, Math.min(1, start + (dest - start) * t));
        if (t < 1) {
          fadeRaf = requestAnimationFrame(step);
        } else if (onDone) {
          onDone();
        }
      };
      fadeRaf = requestAnimationFrame(step);
    };

    const syncMuteUI = () => {
      if (!musicMuteBtn) return;
      musicMuteBtn.setAttribute("aria-pressed", String(music.muted));
      musicMuteBtn.setAttribute(
        "aria-label",
        music.muted ? "Unmute music" : "Mute music",
      );
      musicMuteBtn.innerHTML = `<i data-lucide="${music.muted ? "volume-x" : "volume-2"}"></i>`;
      if (window.lucide) lucide.createIcons();
    };

    const syncMusicUI = (isPlaying) => {
      musicPlayer.classList.toggle("is-playing", isPlaying);
      musicBtn.setAttribute("aria-pressed", String(isPlaying));
      musicBtn.setAttribute(
        "aria-label",
        isPlaying ? "Pause background music" : "Play background music",
      );
      if (musicLabel) {
        musicLabel.textContent = isPlaying ? "Playing" : "Play Song";
      }
    };

    const showUnlockOverlay = () => {
      if (!unlockOverlay || userPausedOrSkipped || !music.paused) return;
      unlockOverlay.hidden = false;
      unlockOverlay.setAttribute("aria-hidden", "false");
      requestAnimationFrame(() => {
        unlockOverlay.classList.add("is-visible");
        if (unlockBtn) unlockBtn.focus({ preventScroll: true });
      });
    };

    const hideUnlockOverlay = () => {
      if (!unlockOverlay) return;
      unlockOverlay.classList.remove("is-visible");
      unlockOverlay.setAttribute("aria-hidden", "true");
      setTimeout(() => {
        if (!unlockOverlay.classList.contains("is-visible")) {
          unlockOverlay.hidden = true;
        }
      }, 560);
    };

    // Call music.play() synchronously inside user gesture for iOS Safari & Chrome Mobile
    const startPlaybackFromGesture = () => {
      if (!music.paused) {
        hideUnlockOverlay();
        return;
      }
      autoplayBlocked = false;
      userPausedOrSkipped = false;
      music.muted = false;
      music.volume = Math.min(targetVol, 0.15);

      const playPromise = music.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            syncMusicUI(true);
            syncMuteUI();
            hideUnlockOverlay();
            fadeVolumeTo(targetVol, 900);
          })
          .catch(() => {
            syncMusicUI(false);
          });
      } else {
        syncMusicUI(true);
        syncMuteUI();
        hideUnlockOverlay();
      }
    };

    // Attempt standard unmuted autoplay on page load (never bypasses browser policy)
    const attemptInitialAutoplay = () => {
      music.muted = false;
      music.volume = Math.min(targetVol, 0.15);
      const p = music.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          autoplayBlocked = false;
          syncMusicUI(true);
          hideUnlockOverlay();
          fadeVolumeTo(targetVol, 1000);
        }).catch(() => {
          autoplayBlocked = true;
          music.pause();
          music.volume = targetVol;
          syncMusicUI(false);

          // If intro has already finished dismissing, present fallback overlay immediately
          const introEl = document.getElementById("cinematic-intro");
          if (!introEl || introEl.classList.contains("is-dismissed")) {
            showUnlockOverlay();
          }
        });
      }
    };

    attemptInitialAutoplay();

    // When cinematic intro finishes transitioning, show fallback overlay only if autoplay was blocked
    window.addEventListener("birthday:introEntered", () => {
      if (autoplayBlocked && music.paused && !userPausedOrSkipped) {
        setTimeout(() => {
          if (music.paused && !userPausedOrSkipped) {
            showUnlockOverlay();
          }
        }, 420);
      }
    });

    // If visitor manually clicks "Enter Celebration" on the intro overlay, use that gesture to unlock audio
    if (enterStoryBtn) {
      enterStoryBtn.addEventListener("click", () => {
        if (music.paused && !userPausedOrSkipped) {
          startPlaybackFromGesture();
        }
      });
    }

    // Fallback overlay interactions
    if (unlockOverlay) {
      unlockOverlay.addEventListener("click", (e) => {
        if (skipAudioBtn && e.target.closest("#audioSkipBtn")) return;
        startPlaybackFromGesture();
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && unlockOverlay.classList.contains("is-visible")) {
          userPausedOrSkipped = true;
          hideUnlockOverlay();
        }
      });
    }

    if (skipAudioBtn) {
      skipAudioBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        userPausedOrSkipped = true;
        hideUnlockOverlay();
      });
    }

    // Floating Music Player Play/Pause
    musicBtn.addEventListener("click", () => {
      if (music.paused) {
        startPlaybackFromGesture();
      } else {
        userPausedOrSkipped = true;
        syncMusicUI(false);
        fadeVolumeTo(0, 480, () => {
          music.pause();
          music.volume = targetVol;
        });
      }
    });

    // Sync UI if browser/OS media controls pause or play audio externally
    music.addEventListener("play", () => syncMusicUI(true));
    music.addEventListener("pause", () => syncMusicUI(false));

    if (musicMuteBtn) {
      musicMuteBtn.addEventListener("click", () => {
        music.muted = !music.muted;
        syncMuteUI();
      });
    }

    if (musicVolume) {
      musicVolume.addEventListener("input", () => {
        targetVol = parseFloat(musicVolume.value);
        if (music.muted && targetVol > 0) {
          music.muted = false;
          syncMuteUI();
        }
        if (!music.paused) {
          music.volume = targetVol;
        }
      });
    }

    if (musicVolToggleBtn) {
      musicVolToggleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const open = musicPlayer.classList.toggle("is-vol-open");
        musicVolToggleBtn.setAttribute("aria-expanded", String(open));
      });

      document.addEventListener("click", (e) => {
        if (musicPlayer.classList.contains("is-vol-open") && !musicPlayer.contains(e.target)) {
          musicPlayer.classList.remove("is-vol-open");
          musicVolToggleBtn.setAttribute("aria-expanded", "false");
        }
      });
    }
  }

  /* --------------------------------------
     3. Polaroid Reactions & Lightbox
  -------------------------------------- */
  document.querySelectorAll(".polaroid-like").forEach((btn) => {
    btn.addEventListener("click", () => {
      const loved = btn.classList.toggle("is-loved");
      btn.setAttribute("aria-pressed", String(loved));
      if (loved && typeof launchCelebrationHeartsAndSparkles === "function") {
        launchCelebrationHeartsAndSparkles(btn);
      }
    });
  });

  const galleryTriggers = document.querySelectorAll(".polaroid-trigger");
  const galleryImages = document.querySelectorAll(".polaroid-trigger img");
  const lightbox = document.querySelector(".lightbox");
  const lightboxImg = document.querySelector(".lightbox-image");
  const lightboxCounter = document.querySelector(".lightbox-counter");
  const closeBtn = document.querySelector(".lightbox-close");
  const prevBtn = document.querySelector(".lightbox-prev");
  const nextBtn = document.querySelector(".lightbox-next");

  if (galleryImages.length && lightbox && lightboxImg) {
    let currentIndex = 0;
    let lastFocusedElement = null;

    const updateLightbox = (animate = false) => {
      const currentImg = galleryImages[currentIndex];
      const nextSrc = currentImg.getAttribute("src") || currentImg.src;
      const nextAlt = currentImg.alt || `Memory ${currentIndex + 1}`;

      if (animate) {
        lightboxImg.classList.add("is-switching");
        setTimeout(() => {
          lightboxImg.src = nextSrc;
          lightboxImg.alt = nextAlt;
          lightboxImg.classList.remove("is-switching");
        }, 120);
      } else {
        lightboxImg.src = nextSrc;
        lightboxImg.alt = nextAlt;
      }

      if (lightboxCounter) {
        lightboxCounter.textContent = `${currentIndex + 1} / ${galleryImages.length}`;
      }
    };

    const openLightbox = (index) => {
      currentIndex = index;
      lastFocusedElement = document.activeElement;
      updateLightbox(false);
      lightbox.classList.add("show");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("no-scroll");
      if (closeBtn) closeBtn.focus();
    };

    const closeLightbox = () => {
      lightbox.classList.remove("show");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.classList.remove("no-scroll");
      if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
        lastFocusedElement.focus();
      }
    };

    const showNext = () => {
      currentIndex = (currentIndex + 1) % galleryImages.length;
      updateLightbox(true);
    };

    const showPrev = () => {
      currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
      updateLightbox(true);
    };

    galleryTriggers.forEach((trigger, index) => {
      trigger.addEventListener("click", () => openLightbox(index));
    });

    if (nextBtn) nextBtn.addEventListener("click", showNext);
    if (prevBtn) prevBtn.addEventListener("click", showPrev);
    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("show")) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowRight") showNext();
      else if (e.key === "ArrowLeft") showPrev();
    });

    // Touch swipe support for mobile lightbox
    let touchStartX = 0;
    lightbox.addEventListener(
      "touchstart",
      (e) => {
        if (e.changedTouches[0]) touchStartX = e.changedTouches[0].clientX;
      },
      { passive: true },
    );
    lightbox.addEventListener(
      "touchend",
      (e) => {
        if (!lightbox.classList.contains("show") || !e.changedTouches[0]) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 45) {
          if (dx < 0) showNext();
          else showPrev();
        }
      },
      { passive: true },
    );
  }

  /* --------------------------------------
     4. Interactive "Why I Love You" Cards
  -------------------------------------- */
  document.querySelectorAll(".reason-card").forEach((card) => {
    card.addEventListener("click", () => {
      const fav = card.classList.toggle("is-favorite");
      card.setAttribute("aria-pressed", String(fav));
      if (fav && typeof launchCelebrationHeartsAndSparkles === "function") {
        launchCelebrationHeartsAndSparkles(card);
      }
    });
  });

  /* --------------------------------------
     5. 3D Envelope + Live Moving Fountain Pen Letter
  -------------------------------------- */
  const envelopeStage = document.getElementById("envelopeStage");
  const envelopeWrapper = document.getElementById("envelopeWrapper");
  const letterContainer = document.getElementById("letterContainer");
  const letterPaper = document.getElementById("letterPaper");
  const typedLetter = document.getElementById("typed-letter");
  const penCaret = document.getElementById("penCaret");
  const writingPen = document.getElementById("writingPen");
  const letterSignature = document.getElementById("letterSignature");
  const signaturePath = document.getElementById("signaturePath");
  const replayLetterBtn = document.getElementById("replayLetterBtn");

  const originalLetter = `Dear Diya,

Happy Birthday, My Love. ❤️

Today is one of the happiest days of my life because it's your birthday. I hope this year brings you endless happiness, good health, success, and everything you've ever dreamed of.

It's still amazing to think that our story began with a simple Instagram follow request. A small "Hi" slowly turned into endless conversations, beautiful memories, and finally the most precious relationship of my life.

I'll never forget the day you told me I was your crush, or the moment you accepted my proposal. And of course, our first meeting on 15th March 2026 will always remain one of my favorite memories. Seeing you in your beautiful pink churidar and our funny search for a black poly bag are moments I'll always smile remembering.

Thank you for loving me, caring for me, supporting me, and making my life so much brighter. Your smile, your kindness, your cute little anger, and the way you always make me feel special are just a few of the countless reasons why I love you.

On your birthday, I have only one promise—to stand beside you through every happiness and every challenge. No matter what life brings, I'll always choose you.

Happy Birthday once again, Babyyyyyy. ❤️

Keep smiling, keep shining, and always stay the wonderful person you are.

Forever Yours,

Soumyashis ❤️`;

  let letterTypingTimer = null;
  let signatureRaf = null;
  let envelopeTimers = [];
  let envelopeBusy = false;

  const clearLetterTimers = () => {
    envelopeTimers.forEach((t) => clearTimeout(t));
    envelopeTimers = [];
    if (letterTypingTimer) {
      clearTimeout(letterTypingTimer);
      letterTypingTimer = null;
    }
    if (signatureRaf) {
      cancelAnimationFrame(signatureRaf);
      signatureRaf = null;
    }
  };

  const positionPenAtCaret = (strokeAngle = 0) => {
    if (!writingPen || !penCaret || !letterPaper) return;
    const pRect = letterPaper.getBoundingClientRect();
    const cRect = penCaret.getBoundingClientRect();
    // Pen tip sits at (7, 35) inside the 42x42 SVG
    const x = cRect.left - pRect.left - 7;
    const y = cRect.top - pRect.top - 22;
    writingPen.style.left = `${x.toFixed(1)}px`;
    writingPen.style.top = `${y.toFixed(1)}px`;
    writingPen.style.transform = `rotate(${strokeAngle.toFixed(1)}deg)`;
  };

  const animateSignatureStroke = () => {
    if (!letterSignature || !signaturePath || !letterPaper) return;
    letterSignature.classList.add("is-visible");

    const svg = signaturePath.ownerSVGElement;
    const totalLen = signaturePath.getTotalLength();
    signaturePath.style.strokeDasharray = `${totalLen}`;
    signaturePath.style.strokeDashoffset = `${totalLen}`;
    signaturePath.style.animation = "none";

    const duration = 1400;
    const startTime = performance.now();

    const stepSig = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 2.2);
      signaturePath.style.strokeDashoffset = `${(totalLen * (1 - eased)).toFixed(1)}`;

      if (writingPen && svg) {
        const pt = signaturePath.getPointAtLength(totalLen * eased);
        const svgRect = svg.getBoundingClientRect();
        const paperRect = letterPaper.getBoundingClientRect();
        const px = svgRect.left - paperRect.left + (pt.x / 140) * svgRect.width - 7;
        const py = svgRect.top - paperRect.top + (pt.y / 54) * svgRect.height - 34;
        writingPen.style.left = `${px.toFixed(1)}px`;
        writingPen.style.top = `${py.toFixed(1)}px`;
        writingPen.style.transform = `rotate(${(Math.sin(now * 0.03) * 6).toFixed(1)}deg)`;
      }

      if (progress < 1) {
        signatureRaf = requestAnimationFrame(stepSig);
      } else {
        if (writingPen) writingPen.classList.remove("is-active");
        if (penCaret) penCaret.classList.add("is-hidden");
      }
    };

    signatureRaf = requestAnimationFrame(stepSig);
  };

  const resetLetterExperience = () => {
    clearLetterTimers();
    envelopeBusy = false;

    if (envelopeWrapper) {
      envelopeWrapper.classList.remove("seal-broken", "flap-open", "letter-emerging");
      envelopeWrapper.setAttribute("aria-expanded", "false");
    }
    if (envelopeStage) envelopeStage.classList.remove("is-hidden");
    if (letterContainer) {
      letterContainer.classList.remove("is-visible");
      letterContainer.setAttribute("aria-hidden", "true");
    }
    if (typedLetter) typedLetter.textContent = "";
    if (penCaret) penCaret.classList.remove("is-hidden");
    if (writingPen) {
      writingPen.classList.remove("is-active");
      writingPen.style.transform = "";
    }
    if (letterSignature) letterSignature.classList.remove("is-visible");
    if (signaturePath) {
      const totalLen = signaturePath.getTotalLength();
      signaturePath.style.strokeDasharray = `${totalLen}`;
      signaturePath.style.strokeDashoffset = `${totalLen}`;
    }
  };

  const startHandwrittenTyping = () => {
    if (!typedLetter) return;
    let index = 0;

    if (penCaret) penCaret.classList.remove("is-hidden");
    if (writingPen) {
      writingPen.classList.add("is-active");
      positionPenAtCaret(0);
    }

    const stepType = () => {
      if (index < originalLetter.length) {
        const ch = originalLetter.charAt(index);
        typedLetter.textContent += ch;
        index++;

        const nibWiggle = Math.sin(index * 0.85) * 7;
        positionPenAtCaret(nibWiggle);

        let delay = 20 + Math.random() * 14;
        if (ch === "," || ch === "—") delay = 105;
        else if (ch === "." || ch === "!" || ch === "?") delay = 200;
        else if (ch === "\n") delay = 140;

        letterTypingTimer = setTimeout(stepType, delay);
      } else {
        animateSignatureStroke();
      }
    };

    stepType();
  };

  const openEnvelopeSequence = () => {
    if (!envelopeWrapper || !letterContainer || envelopeBusy) return;
    envelopeBusy = true;
    envelopeWrapper.setAttribute("aria-expanded", "true");

    // Step 1: Crack golden heart seal
    envelopeWrapper.classList.add("seal-broken");

    // Step 2: Rotate 3D flap open
    envelopeTimers.push(
      setTimeout(() => {
        envelopeWrapper.classList.add("flap-open");
      }, 360),
    );

    // Step 3: Slide folded letter upward out of pocket
    envelopeTimers.push(
      setTimeout(() => {
        envelopeWrapper.classList.add("letter-emerging");
      }, 880),
    );

    // Step 4: Expand into full stationery sheet & start live fountain-pen writing
    envelopeTimers.push(
      setTimeout(() => {
        if (envelopeStage) envelopeStage.classList.add("is-hidden");
        letterContainer.classList.add("is-visible");
        letterContainer.setAttribute("aria-hidden", "false");
        envelopeTimers.push(setTimeout(startHandwrittenTyping, 220));
      }, 1580),
    );
  };

  if (envelopeWrapper) {
    envelopeWrapper.addEventListener("click", openEnvelopeSequence);
    envelopeWrapper.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openEnvelopeSequence();
      }
    });
  }

  if (replayLetterBtn) {
    replayLetterBtn.addEventListener("click", () => {
      resetLetterExperience();
      const letterSection = document.getElementById("birthday-letter");
      if (letterSection) {
        letterSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      setTimeout(openEnvelopeSequence, 500);
    });
  }

  /* --------------------------------------
     6. Scroll Storytelling Reveals
  -------------------------------------- */
  const reveals = document.querySelectorAll(".reveal");
  if (reveals.length) {
    if (!("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("active"));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("active");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -36px 0px" },
      );
      reveals.forEach((el) => revealObserver.observe(el));
    }
  }

  /* --------------------------------------
     7. Grand Finale Dark Burgundy Ending
  -------------------------------------- */
  const endingSection = document.getElementById("cinematic-ending");
  const endingTitle = document.getElementById("endingTitle");
  const endingSubtitle = document.getElementById("endingSubtitle");
  const endingForever = document.getElementById("endingForever");

  let endingTriggered = false;
  let endingTimers = [];

  const prepareEndingChars = () => {
    if (!endingTitle) return [];
    const text = endingTitle.getAttribute("data-text") || "Happy Birthday, Diya";
    endingTitle.innerHTML = "";
    const chars = [];
    for (const ch of text) {
      const span = document.createElement("span");
      span.className = ch === " " ? "ending-char is-space" : "ending-char";
      span.textContent = ch === " " ? "\u00A0" : ch;
      endingTitle.appendChild(span);
      chars.push(span);
    }
    return chars;
  };

  let endingChars = prepareEndingChars();

  const resetEndingSequence = () => {
    endingTriggered = false;
    endingTimers.forEach((t) => clearTimeout(t));
    endingTimers = [];

    if (endingSection) endingSection.classList.remove("is-active");
    if (endingSubtitle) endingSubtitle.classList.remove("is-shown");
    if (endingForever) endingForever.classList.remove("is-shown");
    endingChars = prepareEndingChars();

    if (typeof window.stopFinaleCanvas === "function") {
      window.stopFinaleCanvas();
    }
  };

  const playEndingSequence = () => {
    if (endingTriggered || !endingSection) return;
    endingTriggered = true;
    endingSection.classList.add("is-active");

    if (typeof window.startFinaleCanvas === "function") {
      window.startFinaleCanvas();
    }

    endingChars.forEach((span, idx) => {
      endingTimers.push(
        setTimeout(() => {
          span.classList.add("is-shown");
        }, 280 + idx * 68),
      );
    });

    const titleDoneMs = 280 + endingChars.length * 68 + 320;
    endingTimers.push(
      setTimeout(() => {
        if (endingSubtitle) endingSubtitle.classList.add("is-shown");
      }, titleDoneMs),
    );

    endingTimers.push(
      setTimeout(() => {
        if (endingForever) endingForever.classList.add("is-shown");
      }, titleDoneMs + 680),
    );
  };

  if (endingSection && "IntersectionObserver" in window) {
    const endingObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          playEndingSequence();
        }
      },
      { threshold: 0.25 },
    );
    endingObserver.observe(endingSection);
  }

  window.addEventListener("birthday:resetStory", () => {
    resetLetterExperience();
    resetEndingSequence();
  });
});
