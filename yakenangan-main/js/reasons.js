const reasons = [
  "Karena senyummu selalu membuat hariku jauh lebih baik.",
  "Karena kamu selalu ada di saat aku membutuhkanmu.",
  "Karena perhatian kecilmu selalu berarti begitu besar.",
  "Karena kamu membuatku merasa dicintai dan dihargai.",
  "Karena kamu selalu mendukung setiap impianku.",
  "Karena tawamu adalah suara favoritku setiap hari.",
  "Karena kamu begitu sabar menghadapi kekuranganku.",
  "Karena bersamamu selalu terasa seperti pulang ke rumah.",
  "Karena cara berpikirmu unik dan mengagumkan.",
  "Karena kamu adalah seseorang yang sangat spesial.",
  "Karena kamu tidak pernah berhenti berusaha.",
  "Karena kebahagiaanku sederhana: melihatmu tersenyum.",
  "Karena kamu menerima diriku apa adanya.",
  "Karena pengertianmu membuatku selalu merasa tenang.",
  "Karena hatimu begitu baik dan lembut.",
  "Karena tingkah lucumu selalu menghibur hatiku.",
  "Karena kamu membuat hidupku jauh lebih berwarna.",
  "Karena kejujuranmu membuatku percaya sepenuhnya.",
  "Karena ketulusanmu selalu terasa di setiap kata.",
  "Karena di antara jutaan orang, aku bersyukur memilih kamu.",
];

const reasonText = document.getElementById("reasonText");
const reasonBadge = document.getElementById("reasonBadge");
const button = document.getElementById("showReason");

let remaining = [...reasons.keys()];
let count = 0;

button.addEventListener("click", () => {
  if (remaining.length === 0) {
    remaining = [...reasons.keys()];
  }

  const pickIdx = Math.floor(Math.random() * remaining.length);
  const reasonIndex = remaining.splice(pickIdx, 1)[0];
  count++;

  reasonText.classList.add("changing");

  setTimeout(() => {
    reasonText.textContent = reasons[reasonIndex];
    if (reasonBadge) {
      reasonBadge.textContent = `Alasan #${reasonIndex + 1} dari ${reasons.length}`;
    }
    reasonText.classList.remove("changing");
  }, 280);
});
