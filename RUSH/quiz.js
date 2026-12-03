var current = 0;
var scores = {};

var questionText = document.getElementById("question-text");
var answersDiv = document.getElementById("answers");
var progressBar = document.getElementById("progress-bar");
var progressText = document.getElementById("progress-text");

function resetScores() {
  scores = {};
  for (var key in results) {
    scores[key] = 0;
  }
}

function updateProgress() {
  progressText.textContent = "ข้อ " + (current + 1) + " / " + questions.length;
  progressBar.style.width = (current / questions.length) * 100 + "%";
}

function showQuestion() {
  var q = questions[current];
  questionText.textContent = q.text;
  answersDiv.innerHTML = "";
  updateProgress();

  for (var i = 0; i < q.answers.length; i++) {
    var button = document.createElement("button");
    button.textContent = q.answers[i].text;
    button.addEventListener("click", makeHandler(q.answers[i].trait));
    answersDiv.appendChild(button);
  }
}

function makeHandler(trait) {
  return function () {
    chooseAnswer(trait);
  };
}

function chooseAnswer(trait) {
  scores[trait]++;
  current++;

  if (current < questions.length) {
    showQuestion();
  } else {
    sessionStorage.setItem("scores", JSON.stringify(scores));
    window.location.href = "result.html";
  }
}

resetScores();
showQuestion();
