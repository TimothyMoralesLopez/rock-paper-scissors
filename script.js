function getRandomNumber(min, max) {
    return Math.floor((Math.random() * max) + min);
}

function getComputerChoice() {
    let compChoice = getRandomNumber(1, 3);
    switch (compChoice) {
        case 1: 
            return "rock";
        case 2:
            return "paper";
        case 3:
            return "scissors";
    }
}

function getHumanChoice() {
    let humanChoice = prompt("What will you play this round?", "Rock, Paper, or Scissors");
    return humanChoice.toLowerCase();
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0; 

    function playRound(humanSelection, computerSelection) {
        switch (humanSelection) {
            case "rock":
            if (computerSelection === "rock")
            {
                console.log("It's a draw!");
            }
            else if (computerSelection === "paper")
            {
                console.log("You lose! Paper beats rock!");
                humanScore--;
                computerScore++;
            }
            else if (computerSelection === "scissors")
            {
                console.log("You win! Rock beats scissors!"); 
                humanScore++;
                computerScore--;
            }
            break; 

            case "paper":
            if (computerSelection === "rock")
            {
                console.log("You win! Paper beats rock!");
                humanScore++;
                computerScore--;
            }
            else if (computerSelection === "paper")
            {
                console.log("It's a draw!");
            }
            else if (computerSelection === "scissors")
            {
                console.log("You lose! Scissors beats paper!"); 
                humanScore--;
                computerScore++;
            }
            break;

            case "scissors":
            if (computerSelection === "rock")
            {
                console.log("You lose! Rock beats scissors!");
                humanScore--;
                computerScore++;
            }
            else if (computerSelection === "paper")
            {
                console.log("You win! Scissors beats paper!");
                humanScore++;
                computerScore--; 
            }
            else if (computerSelection === "scissors")
            {
                console.log("It's a draw!"); 
            }
            break;
        }
    }
    
    for (let i = 0; i < 5; i++)
    {
        playRound(getHumanChoice(), getComputerChoice()); 
    }
}

playGame();