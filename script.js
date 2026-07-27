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

//Call on the choices function and store the choice in two constant to reuse when calling playRound function.
const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

console.log (humanSelection);
console.log(computerSelection);

//Function to play a single round
function playRound (humanChoice, computerChoice) {
    if ((humanChoice === 'rock' && computerChoice === 'scissors') || (humanChoice === 'paper' && computerChoice === 'rock') || (humanChoice === 'scissors' && computerChoice === 'paper')) {
        console.log('You win! ' + humanChoice + ' beats ' + computerChoice + '!');
        humanScore += 1;
    }
    else if (humanChoice === computerChoice) {
        console.log('Draw!');
    }
    else {
        console.log('You loose! ' + computerChoice + ' beats ' + humanChoice + '!');
        computerScore += 1;
    }
    console.log('Your score: ' + humanScore);
    console.log('Computer score: ' + computerScore);
};

//Play a round.
playRound(humanSelection, computerSelection);
