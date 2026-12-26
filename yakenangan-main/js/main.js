const openBtn = document.getElementById("openBtn");
const bgMusic = document.getElementById("bgMusic");

openBtn.addEventListener("click", () => {
  document.getElementById("welcome").style.display = "none";
  document.getElementById("envelopePage").style.display = "flex";

  if (bgMusic) {
    bgMusic.play().catch(() => {});
  }
});

/* Falling Soft Hearts */
function createHeart() {
  const container = document.getElementById("heart-container");
  if (!container) return;

  const heart = document.createElement("div");
  heart.classList.add("heart");

  const icons = ["❤", "♥", "♡", "🌸"];
  heart.textContent = icons[Math.floor(Math.random() * icons.length)];
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = 14 + Math.random() * 16 + "px";
  heart.style.color = Math.random() > 0.4 ? "#ffd6df" : "#f5e2c1";
  heart.style.animationDuration = Math.random() * 4 + 4 + "s";

  container.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 8500);
}

setInterval(createHeart, 550);
