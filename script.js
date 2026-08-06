const playerChoice = document.querySelectorAll('.playerChoice');
const compScore = document.querySelector('#compScore');
const playScore = document.querySelector('#playScore');
const clash = document.querySelector('#clash');
const winner = document.querySelector('#winner');


//Create two variable to keep score for the human and the computer and put their initial value at '0'
let humanScore = 0;
let computerScore = 0;

playScore.textContent = ('Player Score: '+ humanScore);
compScore.textContent = ('Computer Score: '+ computerScore);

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


//Play a round.
//Function to play a single round
function playRound (button, computerChoice) {
    computerChoice = getComputerChoice();
    if ((button === 'rock' && computerChoice === 'scissors') || (button === 'paper' && computerChoice === 'rock') || (button === 'scissors' && computerChoice === 'paper')) {
        clash.textContent = ('You win! '+(button[0].toUpperCase()+button.slice(1))+' beats '+(computerChoice[0].toUpperCase()+computerChoice.slice(1))+'!');
        humanScore += 1;
    }
    else if (button === computerChoice) {
        clash.textContent = ('Draw!');
    }
    else {
        clash.textContent = ('You loose! ' +(computerChoice[0].toUpperCase()+computerChoice.slice(1))+ ' beats ' +(button[0].toUpperCase()+button.slice(1))+ '!');
        computerScore += 1;
    }

    if (computerScore == 5){
        winner.textContent = ('The computer is the final winner!');
        computerScore = 0;
        humanScore = 0;
    } else if (humanScore == 5) {
        winner.textContent = ('You are the final winner!');
        computerScore = 0;
        humanScore = 0;
    } else {
        winner.textContent = ('');
    }

    playScore.textContent = ('Player Score: '+ humanScore);
    compScore.textContent = ('Computer Score: '+ computerScore);

};



playerChoice.forEach((button) => {
    button.addEventListener('click', () =>{
    playRound(button.id);
    });
});