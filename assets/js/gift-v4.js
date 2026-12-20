/* ==========================================
   3D GIFT BOX INTERACTION
   Untie Ribbon & Tails -> Bow Lifts Away ->
   3D Lid Rotates Open -> Golden Glow + Physics
   Hearts/Fireworks -> Message Card -> Close/Reopen
========================================== */
document.addEventListener("DOMContentLoaded", () => {
  const gift = document.getElementById("giftBox");
  const wrapper = document.getElementById("giftWrapper");
  const btn = document.getElementById("giftToggleBtn");

  if (!gift || !wrapper || !btn) return;

  let isOpen = false;
  let openTimer = null;

  const openGift = () => {
    if (isOpen) return;
    isOpen = true;
    if (openTimer) clearTimeout(openTimer);

    gift.setAttribute("aria-expanded", "true");
    btn.classList.add("open");
    btn.textContent = "Close Gift ❤️";

    // Step 1: Dynamically untie ribbon & uncurl tails + lift bow
    gift.classList.add("untying");

    // Step 2: Rotate 3D lid open, reveal volumetric glow & launch particles
    openTimer = setTimeout(() => {
      gift.classList.add("open");
      wrapper.classList.add("open");

      if (typeof launchCelebrationHeartsAndSparkles === "function") {
        launchCelebrationHeartsAndSparkles(gift);
      }
      if (typeof launchConfetti === "function") {
        launchConfetti();
      }
      if (typeof launchFireworks === "function") {
        setTimeout(() => launchFireworks(), 280);
      }
    }, 260);
  };

  const closeGift = () => {
    if (!isOpen) return;
    isOpen = false;
    if (openTimer) clearTimeout(openTimer);

    gift.setAttribute("aria-expanded", "false");
    gift.classList.remove("open");
    wrapper.classList.remove("open");
    btn.classList.remove("open");
    btn.textContent = "Open My Gift ❤️";

    setTimeout(() => {
      if (!isOpen) gift.classList.remove("untying");
    }, 620);
  };

  const toggleGift = () => {
    if (isOpen) closeGift();
    else openGift();
  };

  btn.addEventListener("click", toggleGift);
  gift.addEventListener("click", toggleGift);
  gift.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleGift();
    }
  });

  window.addEventListener("birthday:resetStory", closeGift);
});
