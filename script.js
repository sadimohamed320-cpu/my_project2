document.addEventListener("DOMContentLoaded", () => {
  // Year
  document.getElementById("year").textContent = new Date().getFullYear();

  // ---------------------------
  // Mobile menu
  // ---------------------------
  const menuBtn = document.getElementById("menuBtn");
  const navMobile = document.getElementById("navMobile");

  menuBtn.addEventListener("click", () => {
    const open = navMobile.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    navMobile.setAttribute("aria-hidden", open ? "false" : "true");
  });

  navMobile.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      navMobile.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
      navMobile.setAttribute("aria-hidden", "true");
    });
  });

  // ---------------------------
  // Modal
  // ---------------------------
  const modal = document.getElementById("modal");
  const openLetter = document.getElementById("openLetter");
  const openLetter2 = document.getElementById("openLetter2");
  const close = document.getElementById("close");
  const close2 = document.getElementById("close2");
  const copy = document.getElementById("copy");

  function openModal() {
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  openLetter.addEventListener("click", openModal);
  openLetter2.addEventListener("click", openModal);
  close.addEventListener("click", closeModal);
  close2.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target.dataset.close === "true") closeModal();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // Copy letter
  copy.addEventListener("click", async () => {
    const text = document.getElementById("letter").innerText.trim();

    try {
      await navigator.clipboard.writeText(text);
      copy.textContent = "Copied ❤️";
      setTimeout(() => (copy.textContent = "Copy Letter"), 1400);
    } catch {
      copy.textContent = "Copy failed";
      setTimeout(() => (copy.textContent = "Copy Letter"), 1400);
    }
  });

  // ---------------------------
  // Scroll reveal
  // ---------------------------
  const revealEls = document.querySelectorAll(".reveal");

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const el = entry.target;
        const delay = Number(el.dataset.revealDelay || 0);

        setTimeout(() => el.classList.add("is-visible"), delay);
        obs.unobserve(el);
      });
    },
    { threshold: 0.12 }
  );

  revealEls.forEach((el) => obs.observe(el));

  // ---------------------------
  // Floating hearts canvas
  // ---------------------------
  const canvas = document.getElementById("hearts");
  const ctx = canvas.getContext("2d");

  let W = 0, H = 0;
  let hearts = [];

  function resize() {
    W = canvas.width = window.innerWidth * devicePixelRatio;
    H = canvas.height = window.innerHeight * devicePixelRatio;
  }

  window.addEventListener("resize", resize);
  resize();

  function rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  function createHeart(x = rand(0, W), y = H + rand(0, H * 0.2), burst = false) {
    const size = burst ? rand(14, 28) : rand(10, 20);
    return {
      x,
      y,
      size,
      speed: burst ? rand(1.2, 2.8) : rand(0.6, 1.6),
      drift: rand(-0.7, 0.7),
      alpha: burst ? rand(0.65, 0.95) : rand(0.25, 0.55),
      rot: rand(0, Math.PI * 2),
      rotSpeed: rand(-0.02, 0.02),
    };
  }

  // Start hearts
  for (let i = 0; i < 28; i++) hearts.push(createHeart(rand(0, W), rand(0, H)));

  function drawHeart(x, y, size, rotation, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.globalAlpha = alpha;

    const g = ctx.createLinearGradient(-size, -size, size, size);
    g.addColorStop(0, "rgba(255,77,125,0.95)");
    g.addColorStop(1, "rgba(215,178,109,0.90)");
    ctx.fillStyle = g;

    ctx.beginPath();
    const s = size;
    ctx.moveTo(0, s * 0.25);
    ctx.bezierCurveTo(s * 0.5, -s * 0.35, s * 1.15, s * 0.25, 0, s);
    ctx.bezierCurveTo(-s * 1.15, s * 0.25, -s * 0.5, -s * 0.35, 0, s * 0.25);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);

    hearts.forEach((p) => {
      p.y -= p.speed * devicePixelRatio;
      p.x += p.drift * devicePixelRatio;
      p.rot += p.rotSpeed;

      drawHeart(p.x, p.y, p.size * devicePixelRatio, p.rot, p.alpha);
    });

    hearts = hearts.filter((p) => p.y > -60 * devicePixelRatio);

    if (hearts.length < 34 && Math.random() < 0.18) hearts.push(createHeart());

    requestAnimationFrame(animate);
  }

  animate();

  // ---------------------------
  // Heart burst button
  // ---------------------------
  const sparkBtn = document.getElementById("sparkBtn");

  sparkBtn.addEventListener("click", () => {
    const x = W * 0.5;
    const y = H * 0.72;

    for (let i = 0; i < 20; i++) {
      hearts.push(
        createHeart(
          x + rand(-160, 160) * devicePixelRatio,
          y + rand(-60, 60) * devicePixelRatio,
          true
        )
      );
    }

    sparkBtn.textContent = "Hearts sent ❤️";
    setTimeout(() => (sparkBtn.textContent = "Send Hearts"), 1400);
  });
});
