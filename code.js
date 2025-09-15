function validChoice(choice) {
    switch (choice) {
        case "rock":
        case "paper":
        case "scissors":
            return true;
        default:
            return false;
    }
}

function getHumanChoice() {
    let choice = prompt("Type either 'Rock', 'Paper', or 'Scissors'").toLowerCase();
    if (!validChoice(choice)) {
        console.log(`${choice} is not a valid choice!`);
        return getHumanChoice();
    }
    return choice;
}

function getComputerChoice() {
    let r = Math.random() * 3;
    if (r <= 1) return "rock";
    if (r <= 2) return "paper";
    if (r <= 3) return "scissors";
    return "poo";
}

let humanScore, computerScore;
humanScore = computerScore = 0;

function playRound() {
    const humanChoice = getHumanChoice();
    const computerChoice = getComputerChoice();
    console.log(`   Human chose ${humanChoice}`);
    console.log(`   Computer chose ${computerChoice}`);
    if (humanChoice === computerChoice) {
        console.log("   Tie!");
        return;
    }
    if ((humanChoice === "rock" && computerChoice === "paper") ||
        (humanChoice === "paper" && computerChoice === "scissors") ||
        (humanChoice === "scissors" && computerChoice === "rock")
    ) {
        console.log("   Computer won!");
        computerScore++;
    }
    else {
        console.log("   Human won!");
        humanScore++;
    }
}

function printResult() {
    console.log("Game Finished!");
    console.log(`   Human ${humanScore} - ${computerScore} Computer`);
    if (humanScore === computerScore) console.log("   Game is a tie!");
    else if (humanScore <= computerScore) console.log("   Computer Wins!");
    else console.log("   Human Wins!");
}

function playGame(rounds) {
    for (i = 0; i < rounds; i++) {
        console.log(`Round ${i + 1}:`);
        playRound();
    }
    printResult();
}

//playGame(5);