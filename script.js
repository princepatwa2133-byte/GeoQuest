
// ===================================
// GEOQUEST - MAIN JAVASCRIPT
// ===================================

console.log("Welcome to GeoQuest! 🌍");

// PLAYER DATA
let currentPlayer = localStorage.getItem("geoquestPlayer") || "";

let currentDifficulty = "";
let currentQuestionIndex = 0;
let currentScore = 0;
let questions = [];
let answered = false;


// ===================================
// QUESTION DATABASE
// ===================================

const quizQuestions = {

  easy: [
    {
      question: "What is the capital of India?",
      options: ["Mumbai", "New Delhi", "Kolkata", "Chennai"],
      answer: 1
    },
    {
      question: "Which is the largest ocean?",
      options: ["Indian Ocean", "Atlantic Ocean", "Pacific Ocean", "Arctic Ocean"],
      answer: 2
    },
    {
      question: "Which country is famous for the Eiffel Tower?",
      options: ["Italy", "France", "Germany", "Spain"],
      answer: 1
    },
    {
      question: "How many continents are there?",
      options: ["5", "6", "7", "8"],
      answer: 2
    },
    {
      question: "Which planet is known as the Red Planet?",
      options: ["Venus", "Mars", "Jupiter", "Saturn"],
      answer: 1
    }
  ],

  medium: [
    {
      question: "What is the capital of Kazakhstan?",
      options: ["Almaty", "Astana", "Tashkent", "Bishkek"],
      answer: 1
    },
    {
      question: "Which river flows through Egypt?",
      options: ["Amazon", "Danube", "Nile", "Yangtze"],
      answer: 2
    },
    {
      question: "What is the currency of Japan?",
      options: ["Won", "Yen", "Yuan", "Baht"],
      answer: 1
    },
    {
      question: "Which country has the city of Marrakech?",
      options: ["Morocco", "Egypt", "Turkey", "Jordan"],
      answer: 0
    },
    {
      question: "Which is the smallest continent by land area?",
      options: ["Europe", "Antarctica", "Australia", "South America"],
      answer: 2
    }
  ],

  hard: [
    {
      question: "Which country is completely surrounded by South Africa?",
      options: ["Botswana", "Lesotho", "Namibia", "Eswatini"],
      answer: 1
    },
    {
      question: "What is the deepest lake in the world?",
      options: ["Lake Victoria", "Lake Superior", "Lake Baikal", "Lake Tanganyika"],
      answer: 2
    },
    {
      question: "Which strait separates Asia and North America?",
      options: ["Strait of Gibraltar", "Bering Strait", "Malacca Strait", "Bosporus"],
      answer: 1
    },
    {
      question: "Mount Kilimanjaro is located in which country?",
      options: ["Kenya", "Uganda", "Tanzania", "Ethiopia"],
      answer: 2
    },
    {
      question: "Which country has the most natural lakes?",
      options: ["Canada", "Russia", "Finland", "Sweden"],
      answer: 0
    }
  ]

};


// POINTS PER DIFFICULTY
const points = {
  easy: 10,
  medium: 20,
  hard: 30
};


// ===================================
// PLAYER REGISTRATION
// ===================================

function registerPlayer() {

  const nicknameInput = document.getElementById("nickname");

  const message = document.getElementById("player-message");

  const nickname = nicknameInput.value.trim();

  if (nickname.length < 3) {
    message.textContent = "Please enter at least 3 characters.";
    return;
  }

  currentPlayer = nickname;

  localStorage.setItem("geoquestPlayer", nickname);

  message.textContent = "Welcome, " + nickname + "! Your adventure begins.";

}


// ===================================
// EXPLORE BUTTON
// ===================================

function exploreWorld() {

  alert("🌍 Welcome, Explorer! Let's discover the world.");

}


// ===================================
// START QUIZ
// ===================================

function startQuiz(difficulty) {

  if (!currentPlayer) {

    alert("Please register your nickname first!");

    document.getElementById("player").scrollIntoView({
      behavior: "smooth"
    });

    return;
  }

  currentDifficulty = difficulty;

  questions = quizQuestions[difficulty];

  currentQuestionIndex = 0;

  currentScore = 0;

  document.getElementById("quiz-box").scrollIntoView({
    behavior: "smooth"
  });

  showQuestion();

}


// ===================================
// DISPLAY QUESTION
// ===================================

function showQuestion() {

  answered = false;

  const question = questions[currentQuestionIndex];

  document.getElementById("question").textContent =
    "Question " + (currentQuestionIndex + 1) +
    " of " + questions.length + ": " + question.question;

  document.getElementById("answers").innerHTML = "";

  document.getElementById("quiz-feedback").textContent = "";

  document.getElementById("quiz-score").textContent =
    "Score: " + currentScore;

  document.getElementById("next-question").hidden = true;

  question.options.forEach(function(option, index) {

    const button = document.createElement("button");

    button.textContent = option;

    button.className = "answer-btn";

    button.onclick = function() {
      checkAnswer(index);
    };

    document.getElementById("answers").appendChild(button);

  });

}


// ===================================
// CHECK ANSWER
// ===================================

function checkAnswer(selectedIndex) {

  if (answered) return;

  answered = true;

  const question = questions[currentQuestionIndex];

  const answerButtons =
    document.querySelectorAll(".answer-btn");

  const feedback = document.getElementById("quiz-feedback");

  if (selectedIndex === question.answer) {

    currentScore += points[currentDifficulty];

    feedback.textContent =
      "🎉 Correct! +" + points[currentDifficulty] + " points";

  } else {

    feedback.textContent =
      "Not quite! Correct answer: " +
      question.options[question.answer];

  }

  answerButtons.forEach(function(button) {
    button.disabled = true;
  });

  document.getElementById("quiz-score").textContent =
    "Score: " + currentScore;

  document.getElementById("next-question").hidden = false;

  if (currentQuestionIndex === questions.length - 1) {

    document.getElementById("next-question").textContent =
      "Finish Quiz 🏆";

  } else {

    document.getElementById("next-question").textContent =
      "Next Question →";

  }

}


// ===================================
// NEXT QUESTION
// ===================================

function nextQuestion() {

  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {

    showQuestion();

  } else {

    finishQuiz();

  }

}


// ===================================
// FINISH QUIZ
// ===================================

function finishQuiz() {

  document.getElementById("question").textContent =
    "🏆 Quiz Completed!";

  document.getElementById("answers").innerHTML = "";

  document.getElementById("quiz-feedback").textContent =
    "Well played, " + currentPlayer + "!";

  document.getElementById("quiz-score").textContent =
    "You earned " + currentScore + " points!";

  document.getElementById("next-question").hidden = true;

  saveScore();

}


// ===================================
// SAVE SCORE - LOCAL DEMO
// ===================================

function saveScore() {

  let leaderboard = JSON.parse(
    localStorage.getItem("geoquestLeaderboard") || "[]"
  );

  let player = leaderboard.find(function(item) {
    return item.nickname.toLowerCase() === currentPlayer.toLowerCase();
  });

  if (player) {

    player.score += currentScore;

  } else {

    leaderboard.push({
      nickname: currentPlayer,
      score: currentScore
    });

  }

  leaderboard.sort(function(a, b) {
    return b.score - a.score;
  });

  localStorage.setItem(
    "geoquestLeaderboard",
    JSON.stringify(leaderboard)
  );

  displayLeaderboard();

}


// ===================================
// DISPLAY LEADERBOARD
// ===================================

function displayLeaderboard() {

  const leaderboardList =
    document.getElementById("leaderboard-list");

  let leaderboard = JSON.parse(
    localStorage.getItem("geoquestLeaderboard") || "[]"
  );

  leaderboardList.innerHTML = "";

  if (leaderboard.length === 0) {

    leaderboardList.textContent =
      "No explorers yet. Be the first to play!";

    return;

  }

  leaderboard.slice(0, 10).forEach(function(player, index) {

    const row = document.createElement("div");

    row.className = "leaderboard-row";

    const rank = document.createElement("span");

    rank.textContent =
      ["🥇", "🥈", "🥉"][index] || "#" + (index + 1);

    const name = document.createElement("span");

    name.textContent = player.nickname;

    const score = document.createElement("strong");

    score.textContent = player.score + " pts";

    row.append(rank, name, score);

    leaderboardList.appendChild(row);

  });

}


// ===================================
// LOAD SAVED PLAYER AND LEADERBOARD
// ===================================

window.addEventListener("DOMContentLoaded", function() {

  const nicknameInput = document.getElementById("nickname");

  if (currentPlayer) {

    nicknameInput.value = currentPlayer;

    document.getElementById("player-message").textContent =
      "Welcome back, " + currentPlayer + "!";

  }

  displayLeaderboard();

});

