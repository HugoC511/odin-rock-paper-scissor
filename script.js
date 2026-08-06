const playerChoice = document.querySelectorAll('.playerChoice');

//Computer choice
//Return a random choice between rock paper and scissor and store in a variable
function getComputerChoice() { 
    let computerChoice = '';
    let choice = Math.random();
    if (choice <= (1/3)) {
        computerChoice = 'rock'
    }
    else if (choice > (1/3) && choice < (2/3)) {
        computerChoice = 'paper'
    }
    else {
        computerChoice = 'scissors'
    }
    return computerChoice;
};

//Human Choice
//Prompt the player to enter 'Rock' 'Paper' or 'Scissor' and store it in a variable.
function getHumanChoice() {
    let humanChoice = prompt('Choose rock, paper or scissors');
    humanChoice = humanChoice.toLowerCase();
    return humanChoice;
};

//Create two variable to keep score for the human and the computer and put their initial value at '0'
let humanScore = 0;
let computerScore = 0;

//Play a round.
//Function to play a single round
function playRound (button, computerChoice) {
    computerChoice = getComputerChoice();
    console.log (button);
    console.log(computerChoice);
    if ((button === 'rock' && computerChoice === 'scissors') || (button === 'paper' && computerChoice === 'rock') || (button === 'scissors' && computerChoice === 'paper')) {
        console.log('You win! ' + button + ' beats ' + computerChoice + '!');
        humanScore += 1;
    }
    else if (button === computerChoice) {
        console.log('Draw!');
    }
    else {
        console.log('You loose! ' + computerChoice + ' beats ' + button + '!');
        computerScore += 1;
    }
};

playerChoice.forEach((button) => {
    button.addEventListener('click', () =>{
        playRound(button.id);
    });
});

//Play a game (5 rounds)
/*function playGame() {
    for (let i=0; i<5; i+=1) {
        console.log('Round ' + (i+1));
        //Call on the choices function and store the choice in two constant to re-use when calling playRound function.
        humanSelection = getHumanChoice();
        computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
        console.log('Your score: ' + humanScore);
        console.log('Computer score: ' + computerScore);
    }

    if (humanScore > computerScore) {
        console.log('The winner is: You!');
    } else {
        console.log('The winner is: The computer!');
    }
};

playGame();*/