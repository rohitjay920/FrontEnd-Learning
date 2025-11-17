// fetches locally stored data, if key is not present then it returns null
let score = JSON.parse(localStorage.getItem("score"));

if (score === null) {
  score = {
    wins: 0,
    losses: 0,
    tie: 0,
  };
}

updateScoreElement();

function pickComputerMove() {
  const randomNumber = Math.random();
  let computerChoice = "";

  if (randomNumber >= 0 && randomNumber < 1 / 3) {
    computerChoice = "rock";
  } else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3) {
    computerChoice = "paper";
  } else {
    computerChoice = "scissors";
  }

  return computerChoice;
}

function playGame(playerMove) {
  const computerChoice = pickComputerMove();

  let result = "";

  if (playerMove === "rock") {
    if (computerChoice === "rock") {
      result = "Tie.";
    } else if (computerChoice === "paper") {
      result = "You lose.";
    } else {
      result = "You win.";
    }
  } else if (playerMove === "paper") {
    if (computerChoice === "paper") {
      result = "Tie.";
    } else if (computerChoice === "scissors") {
      result = "You lose.";
    } else {
      result = "You win.";
    }
  } else {
    if (computerChoice === "scissors") {
      result = "Tie.";
    } else if (computerChoice === "rock") {
      result = "You lose.";
    } else {
      result = "You win.";
    }
  }

  if (result === "You win.") {
    score.wins += 1;
  } else if (result === "You lose.") {
    score.losses += 1;
  } else {
    score.tie += 1;
  }

  // saves json object locally so that the data is still preserved even after refreshing the page or re-opening the browser.
  localStorage.setItem("score", JSON.stringify(score));

  // i am unhiding the element after resetting the score, even if the score was not reset this statement wont throw any error if it is executed.
  document.querySelector(".js-result").style.display = "block";

  document.querySelector(".js-result").innerHTML = result;

  document.querySelector(".js-moves").style.display = "block";

  document.querySelector(
    ".js-moves"
  ).innerHTML = ` You <img class="move-icon" src="images/${playerMove}-emoji.png" alt="">
            <img class="move-icon" src="images/${computerChoice}-emoji.png" alt=""> 
            Computer`;

  updateScoreElement();
}

function updateScoreElement() {
  document.querySelector(
    ".js-score"
  ).innerHTML = `Wins: ${score.wins}, Losses: ${score.losses}, Tie: ${score.tie}`;
}
