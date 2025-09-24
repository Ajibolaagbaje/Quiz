// DOM Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

const quizQuestions = [
  {
    question: "Who is the last prophet in Islam?",
    answers: [
      { text: "Musa(AS)", correct: false },
      { text: "Muhammad(SAW)", correct: true },
      { text: "Isa (AS)", correct: false },
      { text: "Ibrahim(AS)", correct: false },
    ],
  },
  {
    question: "What is The name of the ptophet (SAW) first wife?",
    answers: [
      { text: "Aisha(RA)", correct: false },
      { text: "Khadijah(RA)", correct: true },
      { text: "Fatimah (RA)", correct: false },
      { text: "Hafsa (RA)", correct: false },
    ],
  },
  {
    question: "How many times do Muslims pray?",
    answers: [
      { text: "0", correct: false },
      { text: "3", correct: false },
      { text: "7", correct: false },
      { text: "5", correct: true },
    ],
  },
  {
    question: "Which city was Prophet Muhammad (SAW) born?",
    answers: [
      { text: "Ta'if", correct: false },
      { text: "Medina", correct: false },
      { text: "Mecca", correct: true },
      { text: "Jerusalem", correct: false },
    ],
  },
  {
    question: "What is Laylatul Qadr also called?",
    answers: [
      { text: "The night of forgivness", correct: false },
      { text: "The night of mercy", correct: false },
      { text: "The night of power", correct: true },
      { text: "The night of peace", correct: false },
    ],
  },
  {
    question: "Which Surah is the heart of the Quran?",
    answers: [
      { text: "Surah Fatiha", correct: false },
      { text: "Surah Baqarah", correct: false },
      { text: "Surah Yasin", correct: true },
      { text: "Surah Qalam", correct: false },
    ],
  },
   {
    question: "All this are part of the 5 pilar of Islam except?",
    answers: [
      { text: "Zakkat", correct: false },
      { text: "Salah", correct: false },
      { text: "Salam", correct: true },
      { text: "Forgivness", correct: false },
    ],
  },
];



// QUIZ STATE VARS
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// event listeners
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz() {
  // reset vars
  currentQuestionIndex = 0;
  score = 0;
  scoreSpan.textContent = 0;

  startScreen.classList.remove("active");
  quizScreen.classList.add("active");

  showQuestion();
}

function showQuestion() {
  // reset state
  answersDisabled = false;

  const currentQuestion = quizQuestions[currentQuestionIndex];

  currentQuestionSpan.textContent = currentQuestionIndex + 1;

  const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
  progressBar.style.width = progressPercent + "%";

  questionText.textContent = currentQuestion.question;

  answersContainer.innerHTML = "";

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");

    // what is dataset? it's a property of the button element that allows you to store custom data
    button.dataset.correct = answer.correct;

    button.addEventListener("click", selectAnswer);

    answersContainer.appendChild(button);
  });
}

function selectAnswer(event) {
  // optimization check
  if (answersDisabled) return;

  answersDisabled = true;

  const selectedButton = event.target;
  const isCorrect = selectedButton.dataset.correct === "true";

  // Here Array.from() is used to convert the NodeList returned by answersContainer.children into an array, this is because the NodeList is not an array and we need to use the forEach method
  Array.from(answersContainer.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else if (button === selectedButton) {
      button.classList.add("incorrect");
    }
  });

  if (isCorrect) {
    score++;
    scoreSpan.textContent = score;
  }

  setTimeout(() => {
    currentQuestionIndex++;

    // check if there are more questions or if the quiz is over
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 1000);
}

function showResults() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");

  finalScoreSpan.textContent = score;

  const percentage = (score / quizQuestions.length) * 100;

  if (percentage === 100) {
    resultMessage.textContent = "MashAllah! Perfect Score!";
  } else if (percentage >= 80) {
    resultMessage.textContent = " Welldone!";
  } else if (percentage >= 60) {
    resultMessage.textContent = "Good effort! Keep learning!";
  } else if (percentage >= 40) {
    resultMessage.textContent = "Not bad! Try again to improve!";
  } else {
    resultMessage.textContent = "Try studying again!";
  }
}

function restartQuiz() {
  resultScreen.classList.remove("active");

  startQuiz();
}