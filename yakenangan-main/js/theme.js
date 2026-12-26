/* =========================
   SHARED AMBIENT & MUSIC
========================= */

(function () {
  /* 1. Ambient Floating Sparkles & Rose Hearts */
  let layer = document.getElementById("ambient-layer");
  if (!layer) {
    layer = document.createElement("div");
    layer.id = "ambient-layer";
    document.body.prepend(layer);
  }

  const symbols = ["✨", "♡", "·", "❀", "♥"];

  function spawnParticle() {
    const el = document.createElement("span");
    el.className = "ambient-particle";
    const symbol = symbols[Math.floor(Math.random() * symbols.length)];
    el.textContent = symbol;

    const isDot = symbol === "·";
    const size = isDot ? 18 + Math.random() * 14 : 11 + Math.random() * 12;
    const duration = 9 + Math.random() * 9;
    const drift = (Math.random() - 0.5) * 90;

    el.style.left = Math.random() * 100 + "vw";
    el.style.fontSize = size + "px";
    el.style.color =
      Math.random() > 0.45 ? "rgba(245, 226, 193, 0.85)" : "rgba(255, 200, 214, 0.8)";
    el.style.setProperty("--drift", drift + "px");
    el.style.animationDuration = duration + "s";

    layer.appendChild(el);
    setTimeout(() => el.remove(), (duration + 0.5) * 1000);
  }

  for (let i = 0; i < 8; i++) {
    setTimeout(spawnParticle, i * 400);
  }
  setInterval(spawnParticle, 1100);

  /* 2. Floating Background Music Control Across Pages */
  const isSubPage = window.location.pathname.includes("/pages/");
  const audioSrc = isSubPage ? "../assets/music/lagu.mp3" : "assets/music/lagu.mp3";

  let audio = document.getElementById("bgMusic");
  if (!audio) {
    audio = document.createElement("audio");
    audio.id = "bgMusic";
    audio.loop = true;
    const source = document.createElement("source");
    source.src = audioSrc;
    source.type = "audio/mpeg";
    audio.appendChild(source);
    document.body.appendChild(audio);
  }

  audio.volume = 0.65;

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "music-toggle";
  btn.setAttribute("aria-label", "Putar atau jeda musik");
  btn.innerHTML = `<span class="music-disc">♪</span><span class="music-label">Musik</span>`;
  document.body.appendChild(btn);

  function syncUI() {
    const label = btn.querySelector(".music-label");
    if (!audio.paused) {
      btn.classList.add("playing");
      label.textContent = "Playing";
    } else {
      btn.classList.remove("playing");
      label.textContent = "Musik";
    }
  }

  // Restore position & state across page navigation
  const savedTime = parseFloat(sessionStorage.getItem("loveMusicTime") || "0");
  const shouldPlay = sessionStorage.getItem("loveMusicPlaying") === "true";

  if (!isNaN(savedTime) && savedTime > 0) {
    audio.addEventListener(
      "loadedmetadata",
      () => {
        try {
          audio.currentTime = savedTime % (audio.duration || 1);
        } catch (e) {}
      },
      { once: true }
    );
  }

  if (shouldPlay && isSubPage) {
    audio
      .play()
      .then(syncUI)
      .catch(() => {
        // Fallback: resume on first click if browser blocks autoplay
        const resume = () => {
          if (sessionStorage.getItem("loveMusicPlaying") === "true") {
            audio.play().then(syncUI).catch(() => {});
          }
          document.removeEventListener("click", resume);
        };
        document.addEventListener("click", resume, { once: true });
      });
  }

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (audio.paused) {
      audio
        .play()
        .then(() => {
          sessionStorage.setItem("loveMusicPlaying", "true");
          syncUI();
        })
        .catch(() => {});
    } else {
      audio.pause();
      sessionStorage.setItem("loveMusicPlaying", "false");
      syncUI();
    }
  });

  audio.addEventListener("play", () => {
    sessionStorage.setItem("loveMusicPlaying", "true");
    syncUI();
  });
  audio.addEventListener("pause", syncUI);

  setInterval(() => {
    if (!audio.paused) {
      sessionStorage.setItem("loveMusicTime", String(audio.currentTime));
    }
  }, 500);

  window.addEventListener("beforeunload", () => {
    sessionStorage.setItem("loveMusicTime", String(audio.currentTime));
  });

  syncUI();
})();
