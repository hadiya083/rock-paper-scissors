const choices = ["rock", "paper", "scissors"];

let playerScore = 0;
let cpuScore = 0;
let ties = 0;
let round = 1;
const maxRounds = 5;

const status = document.getElementById("status");
const result = document.getElementById("result");
const score = document.getElementById("score");

document.getElementById("rock").addEventListener("click", () => play("rock"));
document.getElementById("paper").addEventListener("click", () => play("paper"));
document.getElementById("scissors").addEventListener("click", () => play("scissors"));
document.getElementById("reset").addEventListener("click", resetGame);

function getComputerChoice() {
  return choices[Math.floor(Math.random() * 3)];
}

function getWinner(player, cpu) {
  if (player === cpu) return "tie";

  if (
    (player === "rock" && cpu === "scissors") ||
    (player === "paper" && cpu === "rock") ||
    (player === "scissors" && cpu === "paper")
  ) {
    return "win";
  }

  return "lose";
}

function play(playerChoice) {
  if (round > maxRounds) return;

  const cpuChoice = getComputerChoice();
  const outcome = getWinner(playerChoice, cpuChoice);

  if (outcome === "win") playerScore++;
  else if (outcome === "lose") cpuScore++;
  else ties++;

  result.textContent = `You chose ${playerChoice}, CPU chose ${cpuChoice}`;

  score.textContent = `You: ${playerScore} | CPU: ${cpuScore} | Ties: ${ties}`;

  round++;

  if (round > maxRounds) {
    if (playerScore > cpuScore) status.textContent = "Game Over: You win!";
    else if (cpuScore > playerScore) status.textContent = "Game Over: CPU wins!";
    else status.textContent = "Game Over: Draw!";
  } else {
    status.textContent = `Round ${round} of ${maxRounds}`;
  }
}

function resetGame() {
  playerScore = 0;
  cpuScore = 0;
  ties = 0;
  round = 1;

  status.textContent = "Round 1 of 5";
  result.textContent = "";
  score.textContent = "You: 0 | CPU: 0 | Ties: 0";
}