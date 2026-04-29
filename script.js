let user_score = 0;
let computer_score = 0;

const userScoreEl = document.getElementById('user-score');
const compScoreEl = document.getElementById('comp-score');
const resultText = document.getElementById('result-text');
const buttons = document.querySelectorAll('.choice-btn');
const resetBtn = document.getElementById('reset-btn');

function getComputerChoice() {
    const choices = ['rock', 'paper', 'scissor'];
    const randomIndex = Math.floor(Math.random() * 3);
    return choices[randomIndex];
}   

function play(userChoice) {
    const compChoice = getComputerChoice();
    if (userChoice === compChoice) {
        resultText.textContent = `It's a tie! You both chose ${userChoice}.`;
    }
    else if ((userChoice === 'rock' && compChoice === 'scissor') ||
             (userChoice === 'paper' && compChoice === 'rock') ||
             (userChoice === 'scissor' && compChoice === 'paper')) 
            {  
                user_score++;
                userScoreEl.innerText = user_score;
                resultText.innerText = `You win! ${userChoice} beats ${compChoice}.`;
            }
    else {
        computer_score++;
        compScoreEl.innerText = computer_score;
        resultText.innerText = `You lose! ${compChoice} beats ${userChoice}.`;
    }
}

buttons.forEach(button => {
    button.addEventListener('click', () => {
        play(button.id);
    });
});

resetBtn.addEventListener('click', () => {
    user_score = 0;
    computer_score = 0;
    userScoreEl.innerText = "0";
    compScoreEl.innerText = "0";
    resultText.innerText = "Choose your move!";
});