let playerScore = 0;
let computerScore = 0; 
let winnerDeclared = false; 

const myRockButton = document.querySelector(".rockButton"); 
const myPaperButton = document.querySelector(".paperButton");
const myScissorsButton = document.querySelector(".scissorsButton"); 

const myPlayerScorePara = document.querySelector(".playerScorePara");
const myComputerScorePara = document.querySelector(".computerScorePara");

const myPlayerChoicePara = document.querySelector(".playerChoicePara"); 
const myComputerChoicePara = document.querySelector(".computerChoicePara"); 
const myRoundResultsPara = document.querySelector(".roundResultsPara"); 
const myWinnerPara = document.querySelector(".winnerPara"); 

const myNewGamePara = document.querySelector(".newGamePara"); 
const myNewGameButton = document.createElement("button");

function updateDisplay(playerChoice, computerChoice) {
    displayScores();
    displayChoices(playerChoice, computerChoice); 
    displayRoundResults(playerChoice, computerChoice); 

    if (playerScore == 5) {
        displayPlayerWin();
    }
    else if (computerScore == 5) {
        displayComputerWin();
    }
}

function resetDisplay() {
    updateDisplay();
    myRockButton.disabled = false;
    myPaperButton.disabled = false;
    myScissorsButton.disabled = false; 
    myPlayerChoicePara.textContent = "";
    myComputerChoicePara.textContent = "";
    myRoundResultsPara.textContent = "";
    myWinnerPara.textContent = "";
    myNewGamePara.textContent = ""; 
}

function updateScores(playerChange, computerChange) {
    if (playerScore + playerChange >= 0) {
        playerScore += playerChange;
    }
    if (computerScore + computerChange >= 0) {
        computerScore += computerChange; 
    }
}

function displayScores() {
    myPlayerScorePara.textContent = "Player Score: " + playerScore;
    myComputerScorePara.textContent = "Computer Score: " + computerScore;
}

function displayChoices(playerChoice, computerChoice) {
    myPlayerChoicePara.textContent = "You chose: " + playerChoice + "!"; 
    myComputerChoicePara.textContent = "The Computer chose: " + computerChoice + "!"; 
}

function displayRoundResults(playerChoice, computerChoice) {
    if (playerChoice === computerChoice) {
        myRoundResultsPara.textContent = "It's a draw!";
    }
    else {
        switch (playerChoice) {
            case "rock":
                if (computerChoice === "paper") {
                    myRoundResultsPara.textContent = "You lose this round! Paper beats rock!";
                }
                else if (computerChoice === "scissors") {
                    myRoundResultsPara.textContent = "You win this round! Rock beats scissors!";
                }
                break;
            case "paper":
                if (computerChoice === "rock") {
                    myRoundResultsPara.textContent = "You win this round! Paper beats rock!";
                }
                else if (computerChoice === "scissors") {
                    myRoundResultsPara.textContent = "You lose this round! Scissors beats paper!";
                }
                break;
            case "scissors":
                if (computerChoice === "rock") {
                    myRoundResultsPara.textContent = "You lose this round! Rock beats scissors!";
                }
                else if (computerChoice === "paper") {
                    myRoundResultsPara.textContent = "You win this round! Scissors beats paper!";
                }
                break;
        }
    }
}

function displayPlayerWin() {
    myWinnerPara.textContent = "Congratulations, Player! You won!";
    myNewGameButton.textContent = "Play Again"; 
    myNewGamePara.textContent = "Would you like to play again? ";
    myNewGamePara.appendChild(myNewGameButton); 
}

function displayComputerWin() {
    myWinnerPara.textContent = "Better luck next time, Player! You lost!";
    myNewGameButton.textContent = "Play Again"; 
    myNewGamePara.textContent = "Would you like to play again? ";
    myNewGamePara.appendChild(myNewGameButton); 
}

function checkIfWon() {
    if (playerScore == 5 || computerScore == 5)
    {
        winnerDeclared = true; 
        myRockButton.disabled = true;
        myPaperButton.disabled = true;
        myScissorsButton.disabled = true; 
    }
}

function resetGame() {
    playerScore = 0;
    computerScore = 0;
    winnerDeclared = false;
    resetDisplay();
}

function getRandomNumber(min, max) {
    return Math.floor((Math.random() * max) + min);
}

function getComputerChoice() {
    let compChoice = getRandomNumber(1, 3);
    switch (compChoice) {
        case 1: 
            return "rock";
            break;
        case 2:
            return "paper";
            break;
        case 3:
            return "scissors";
            break; 
    }
}

function playRound(playerSelection, computerSelection) {
    if (playerSelection === computerSelection) {
    }
    else {
        switch (playerSelection) {
            case "rock":
                if (computerSelection === "paper") {
                    updateScores(-1, 1);
                }
                else if (computerSelection === "scissors") {
                    updateScores(1, -1);
                }
                break; 

            case "paper":
                if (computerSelection === "rock") {
                    updateScores(1, -1);
                }
                else if (computerSelection === "scissors") {
                    updateScores(-1, 1);
                }
                break;

            case "scissors":
                if (computerSelection === "rock") {
                    updateScores(-1, 1);
                }
                else if (computerSelection === "paper") {
                    updateScores(1, -1);
                }
                break;
        }
    }

    updateDisplay(playerSelection, computerSelection); 
    checkIfWon();
}

myRockButton.addEventListener("click", () => {
    playRound("rock", getComputerChoice());
});   
myPaperButton.addEventListener("click", () => {
    playRound("paper", getComputerChoice());
});   
myScissorsButton.addEventListener("click", () => {
    playRound("scissors", getComputerChoice());
});   
myNewGameButton.addEventListener("click", resetGame);
