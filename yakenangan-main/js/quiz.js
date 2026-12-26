const quizData = [
  {
    question: "Siapa yang paling lucu? 😆",
    answers: ["Aku", "Kamu", "Kita berdua ❤️", "Ga ada"],
    correct: 2,
  },
  {
    question: "Apa yang paling penting? ❤️",
    answers: ["Uang", "Mobil", "Kamu", "Game"],
    correct: 2,
  },
  {
    question: "Kalau jalan-jalan maunya ke mana? 🌹",
    answers: ["Pantai", "Gunung", "Mall", "Yang penting sama kamu ❤️"],
    correct: 3,
  },
  {
    question: "Siapa yang paling spesial? 💕",
    answers: ["Aku", "Kamu ❤️", "Teman", "Tetangga"],
    correct: 1,
  },
  {
    question: "Apa yang bikin bahagia? 😊",
    answers: ["Tidur", "Makan", "Kamu ❤️", "Nonton"],
    correct: 2,
  },
];

let currentQuestion = 0;
let score = 0;
let locked = false;

const question = document.getElementById("question");
const answers = document.getElementById("answers");
const progressFill = document.getElementById("progressFill");
const questionCounter = document.getElementById("questionCounter");
const scoreCounter = document.getElementById("scoreCounter");

function loadQuestion() {
  locked = false;
  const q = quizData[currentQuestion];
  question.textContent = q.question;
  answers.innerHTML = "";

  if (questionCounter) {
    questionCounter.textContent = `Pertanyaan ${currentQuestion + 1} dari ${quizData.length}`;
  }
  if (scoreCounter) {
    scoreCounter.textContent = `Skor: ${score}`;
  }
  if (progressFill) {
    progressFill.style.width = `${((currentQuestion + 1) / quizData.length) * 100}%`;
  }

  q.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.classList.add("answer-btn");
    button.innerHTML = `<span>${answer}</span><span>♡</span>`;

    button.onclick = () => {
      if (locked) return;
      locked = true;

      if (index === q.correct) {
        score++;
        button.classList.add("correct");
      } else {
        button.style.borderColor = "#c94c6f";
        button.style.background = "#ffe6ec";
      }

      setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < quizData.length) {
          loadQuestion();
        } else {
          showResult();
        }
      }, 480);
    };

    answers.appendChild(button);
  });
}

function showResult() {
  const perfect = score === quizData.length;
  const note = perfect
    ? "Sempurna! Kamu memang paling mengerti hati ini."
    : "Terima kasih sudah bermain! Berapa pun skornya, kamu tetap pemenangnya di hatiku.";

  document.querySelector(".quiz-box").innerHTML = `
    <span class="eyebrow eyebrow-dark">Yeay Selesai!</span>
    <div class="result-score">${score}/${quizData.length}</div>
    <h2>Skor Cinta Kita ❤️</h2>
    <p class="result-text">${note}</p>
    <button class="btn-primary" onclick="window.location.href='surprise.html'">
      Buka Surprise 🎁
    </button>
  `;
}

loadQuestion();
