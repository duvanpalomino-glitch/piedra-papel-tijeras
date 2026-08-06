console.log("hello world");

let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
  let numeroAleatorio = Math.floor(Math.random() * 3);
  if (numeroAleatorio === 0) {
    return "rock";
  } else if (numeroAleatorio === 1) {
    return "paper";
  } else {
    return "scissors";
  }
}

function getHumanChoice() {
  let eleccion = prompt("Escribe tu opción: rock, paper o scissors");
  return eleccion;
}

function playRound(humanChoice, computerChoice) {
  if (!humanChoice) {
    console.log("Skipped round! Invalid or empty choice.");
    return;
  }

  let humano = humanChoice.toLowerCase();
  let computadora = computerChoice;

  if (humano === computadora) {
    console.log(`Tie! Both chose ${humano}`);
  } else if (
    (humano === "rock" && computadora === "scissors") ||
    (humano === "paper" && computadora === "rock") ||
    (humano === "scissors" && computadora === "paper")
  ) {
    humanScore++;
    console.log(`You win this round! ${humano} beats ${computadora}`);
  } else {
    computerScore++;
    console.log(`You lose this round! ${computadora} beats ${humano}`);
  }

  console.log(
    `Score -> Human: ${humanScore} | Computer: ${computerScore}\n-------------------`,
  );
}

function playGame() {
  console.log("--- ¡STARTING THE GAME (5 ROUNDS) ---");

  playRound(getHumanChoice(), getComputerChoice());

  playRound(getHumanChoice(), getComputerChoice());

  playRound(getHumanChoice(), getComputerChoice());

  playRound(getHumanChoice(), getComputerChoice());

  playRound(getHumanChoice(), getComputerChoice());

  console.log("=== FINAL RESULTS ===");
  console.log(
    `Final Score -> Human: ${humanScore} | Computer: ${computerScore}`,
  );

  if (humanScore > computerScore) {
    console.log("🎉 Congratulations! You won the game!");
  } else if (computerScore > humanScore) {
    console.log("🤖 The computer wins the game. Better luck next time!");
  } else {
    console.log("🤝 It's a complete tie game!");
  }
}

playGame();
