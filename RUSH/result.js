function calculateResult(scores) {
  var semeTotal = 0;
  var ukeTotal = 0;
  var topKey = null;

  for (var key in results) {
    if (results[key].side === "seme") {
      semeTotal += scores[key];
    } else {
      ukeTotal += scores[key];
    }
    if (topKey === null || scores[key] > scores[topKey]) {
      topKey = key;
    }
  }

  var side;
  if (semeTotal > ukeTotal) {
    side = "seme";
  } else if (ukeTotal > semeTotal) {
    side = "uke";
  } else {
    side = results[topKey].side;
  }

  var bestKey = null;
  for (var k in results) {
    if (results[k].side === side) {
      if (bestKey === null || scores[k] > scores[bestKey]) {
        bestKey = k;
      }
    }
  }

  return { key: bestKey, semeTotal: semeTotal, ukeTotal: ukeTotal };
}

function applyTheme(side) {
  document.body.classList.remove("theme-seme", "theme-uke");
  document.body.classList.add("theme-" + side);
}

function showResultPage() {
  var saved = sessionStorage.getItem("scores");

  if (!saved) {
    window.location.href = "quiz.html";
    return;
  }

  var scores = JSON.parse(saved);
  var outcome = calculateResult(scores);
  var r = results[outcome.key];

  document.getElementById("result-emoji").textContent = r.emoji;
  document.getElementById("result-title").textContent = r.name;
  document.getElementById("result-side").textContent =
    r.side === "seme" ? "ฝั่งเมะ" : "ฝั่งเคะ";
  document.getElementById("result-desc").textContent = r.desc;
  document.getElementById("result-score").textContent =
    "คะแนนเมะ " + outcome.semeTotal + " | คะแนนเคะ " + outcome.ukeTotal;

  applyTheme(r.side);
}

function buildTypes() {
  var grid = document.getElementById("types-grid");

  for (var key in results) {
    var r = results[key];
    var card = document.createElement("div");
    card.className = "card";

    var title = document.createElement("h3");
    title.textContent = r.emoji + " " + r.name;

    var tag = document.createElement("div");
    tag.className = "tag";
    tag.textContent = r.side === "seme" ? "ฝั่งเมะ" : "ฝั่งเคะ";

    var desc = document.createElement("p");
    desc.textContent = r.desc;

    card.appendChild(title);
    card.appendChild(tag);
    card.appendChild(desc);
    grid.appendChild(card);
  }
}

if (document.getElementById("result-box")) {
  showResultPage();
}

if (document.getElementById("types-grid")) {
  buildTypes();
}
