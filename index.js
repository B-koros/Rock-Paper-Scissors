const choices = ["rock", "paper", "scissors"];
const playerDisplay = document.getElementById("playerDisplay");
const computerDisplay = document.getElementById("computerDisplay");
const resultDisplay = document.getElementById("resultsDisplay");

const playerScoreDisplay = document.getElementById("playerScore");
const computerScoreDisplay = document.getElementById("computerScore");
let playerScore = 0;
let computerScore = 0;

function playGame(playerChoice) {
  const computerChoice = choices[Math.floor(Math.random() * 3)];
  console.log(computerChoice);
  let results = "";
  if (playerChoice === computerChoice) {
    results = "ITS A TIE!";
  } else {
    switch (playerChoice) {
      case "rock":
        results = computerChoice === "scissors" ? "YOU WIN!" : "YOU LOSE!";
        break;
        scissors;

      case "paper":
        results = computerChoice === "rock" ? "YOU WIN!" : "YOU LOSE!";
        break;

      case "scissors":
        results = computerChoice === "paper" ? "YOU WIN!" : "YOU LOSE!";
        break;
    }
  }
  playerDisplay.textContent = `PLAYER: ${playerChoice}`;
  computerDisplay.textContent = `COMPUTER:${computerChoice}`;
  resultDisplay.textContent = results;
  resultDisplay.classList.remove("greenText", "redText");
  switch (results) {
    case "YOU WIN!":
      resultDisplay.classList.add("greenText");
      playerScore++; //adds the players score
      playerScoreDisplay.textContent = playerScore; //displays it
      break;

    case "YOU LOSE!":
      resultDisplay.classList.add("redText");
      computerScore++; //tracks the computer score
      computerScoreDisplay.textContent = computerScore; //displays it
      break;
  }
}
