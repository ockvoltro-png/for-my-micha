// ===== CUSTOMIZE YOUR SETTINGS HERE =====
const SECRET_PASSWORD = "1224"; // Change this to your password (e.g., monthsary date)

const questions = [
  {
    q: "What is my favorite color?",
    options: ["Pink", "Black", "Blue"],
    answer: "Pink",
    correctMsg: "Correct! You really know me, baby! 🎀",
    wrongMsg: "Aww wrong! It's Pink hehe, try to remember next time 💕"
  },
  {
    q: "Who is my favorite person in the whole world?",
    options: ["My cat", "You", "Sleep"],
    answer: "You",
    correctMsg: "Yes! Always and forever you! 🥰",
    wrongMsg: "Hey! The right answer is obviously YOU! 😤💗"
  }
];
// ========================================

let currentQ = 0;

function checkPassword() {
  const input = document.getElementById("passInput").value;
  if (input === SECRET_PASSWORD) {
    document.getElementById("lockScreen").classList.remove("active");
    document.getElementById("quizScreen").classList.add("active");
    loadQuestion();
  } else {
    document.getElementById("passError").innerText = "Wrong password! Only for my baby.";
  }
}

function toggleEditMode() {
  document.getElementById("editPanel").classList.toggle("hidden");
}

function setTheme(themeName) {
  document.body.className = themeName;
}

function loadQuestion() {
  const data = questions[currentQ];
  document.getElementById("questionTitle").innerText = `Question ${currentQ + 1}`;
  document.getElementById("questionText").innerText = data.q;
  document.getElementById("quizComment").innerText = "";
  document.getElementById("nextBtn").classList.add("hidden");

  const container = document.getElementById("optionsContainer");
  container.innerHTML = "";
  data.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.innerText = opt;
    btn.onclick = () => checkAnswer(opt);
    container.appendChild(btn);
  });
}

function checkAnswer(choice) {
  const data = questions[currentQ];
  const comment = document.getElementById("quizComment");
  if (choice === data.answer) {
    comment.innerText = data.correctMsg;
  } else {
    comment.innerText = data.wrongMsg;
  }
  document.getElementById("nextBtn").classList.remove("hidden");
}

function nextQuestion() {
  currentQ++;
  if (currentQ < questions.length) {
    loadQuestion();
  } else {
    startStory();
  }
}

function startStory() {
  document.getElementById("quizScreen").classList.remove("active");
  document.getElementById("storyScreen").classList.add("active");

  // Play Paraluman
  const music = document.getElementById("bgMusic");
  music.play().catch(() => {});

  // Trigger character animation
  const scene = document.querySelector(".scene");
  scene.classList.remove("animate-walk");
  document.getElementById("letterPaper").classList.remove("show");

  setTimeout(() => {
    scene.classList.add("animate-walk");
    document.getElementById("storyCaption").innerText = "Closer to you, always...";
  }, 500);

  // Smoothly show letter paper after 4.5 seconds
  setTimeout(() => {
    document.getElementById("letterPaper").classList.add("show");
    document.getElementById("storyCaption").innerText = "I made this for you 💕";
  }, 4500);
}

function replayStory() {
  startStory();
}