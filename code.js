// function validChoice(choice) {
//     switch (choice) {
//         case "rock":
//         case "paper":
//         case "scissors":
//             return true;
//         default:
//             return false;
//     }
// }

// function getHumanChoice() {
//     let choice = prompt("Type either 'Rock', 'Paper', or 'Scissors'").toLowerCase();
//     if (!validChoice(choice)) {
//         console.log(`${choice} is not a valid choice!`);
//         return getHumanChoice();
//     }
//     return choice;
// }

const rounds = 5;

let humanScore, computerScore, currRound;
humanScore = computerScore = 0;
currRound = 1;

function setupButtons() {
    const buttons = document.querySelectorAll("button");
    buttons.forEach((button) => {
        button.addEventListener("click", (e) => {
            play(button.textContent.toLowerCase());
        });
    });
}

function play(humanChoice) {
    if (currRound > rounds) return;
    const computerChoice = getComputerChoice();
    
    updateImg(computerChoice, ".comp-image");
    updateImg(humanChoice, ".human-image");
    if (humanChoice === computerChoice) {
        computerScore++;
        humanScore++;
        printRound("Tie!");
    }
    else if ((humanChoice === "rock" && computerChoice === "paper") ||
        (humanChoice === "paper" && computerChoice === "scissors") ||
        (humanChoice === "scissors" && computerChoice === "rock")
    ) {
        computerScore++;
        printRound("Comp won!");
    }
    else {
        humanScore++;
        printRound("You won!");
    }
    updateScore();
    currRound++;
}

function updateScore() {
    const scoreP = document.querySelector(".score");
    scoreP.innerHTML = `<strong>Score:</strong> You ${humanScore} - ${computerScore} Comp`;
}

function updateImg(choice, cls) {
    const image = document.querySelector(cls);
    let img_path = `./images/${choice}`;
    img_path += choice === "paper" ? ".jpg" : ".png";
    image.src = img_path;
}

function getComputerChoice() {
    let r = Math.random() * 3;
    if (r <= 1) return "rock";
    if (r <= 2) return "paper";
    if (r <= 3) return "scissors";
    return "poo";
}

function printRound(str) {
    const roundP = document.querySelector(`.game-${currRound}`);
    roundP.textContent += ` ${str}`;
}

setupButtons();