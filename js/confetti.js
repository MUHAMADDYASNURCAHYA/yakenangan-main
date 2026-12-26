const giftStage = document.getElementById("giftStage") || document.getElementById("giftBox");
const surpriseContent = document.getElementById("surpriseContent");
const canvas = document.getElementById("confetti");

if (giftStage) {
  giftStage.addEventListener("click", () => {
    giftStage.style.display = "none";
    surpriseContent.classList.remove("hidden");
    surpriseContent.style.display = "block";
    startConfetti();
  });
}

function startConfetti() {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  const colors = ["#e6c28b", "#f5e2c1", "#d85a7f", "#ff9ebb", "#fff8f4", "#b84267"];
  const pieces = [];

  for (let i = 0; i < 130; i++) {
    pieces.push({
      x: Math.random() * canvas.width,
      y: Math.random() * -canvas.height,
      w: 6 + Math.random() * 8,
      h: 4 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedY: 2.2 + Math.random() * 3.4,
      speedX: (Math.random() - 0.5) * 2.2,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.14,
      opacity: 0.75 + Math.random() * 0.25,
      isCircle: Math.random() > 0.65,
    });
  }

  let running = true;
  setTimeout(() => {
    running = false;
  }, 9000);

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    let alive = 0;
    pieces.forEach((p) => {
      p.y += p.speedY;
      p.x += p.speedX + Math.sin(p.angle) * 0.5;
      p.angle += p.spin;

      if (p.y > canvas.height + 20) {
        if (running) {
          p.y = -15;
          p.x = Math.random() * canvas.width;
          alive++;
        }
      } else {
        alive++;
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.color;

      if (p.isCircle) {
        ctx.beginPath();
        ctx.arc(0, 0, p.w * 0.45, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      }
      ctx.restore();
    });

    if (alive > 0) {
      requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  animate();
}
