//Computer choice
//Return a random choice between rock paper and scissor and store in a variable
let computerChoice = '';
function getComputerChoice() { 
    let choice = Math.random();
    if (choice <= (1/3)) {
        computerChoice = 'Rock'
    }
    else if (choice > (1/3) && choice < (2/3)) {
        computerChoice = 'Paper'
    }
    else {
        computerChoice = 'Scissor'
    }
}
getComputerChoice();

//Human Choice
//Prompt the player to enter 'Rock' 'Paper' or 'Scissor' and store it in a variable.
let humanChoice = '';
function getHumanChoice() {
    humanChoice = prompt('Choose Rock Paper or Scissor');
}
getHumanChoice();
