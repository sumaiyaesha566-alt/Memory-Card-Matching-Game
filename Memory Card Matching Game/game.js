
const emojis = [
    "🐱", "🐶", "🐰", "🐼",
    "🦋", "🌸", "🍓", "🍒"
];

let cards = [];
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let moves = 0;
let matchedPairs = 0;
let seconds = 0;
let timer = null;
let started = false;

const gameBoard = document.getElementById("gameBoard");
const movesDisplay = document.querySelector(".game-info span");
const timeDisplay = document.querySelectorAll(".game-info span")[1];
const winMessage = document.getElementById("winMessage");
const scoreDisplay = document.getElementById("scoreDisplay");
const playerNameInput = document.getElementById("playerName");

const restartBtn = document.getElementById("restartBtn");
const startBtn = document.getElementById("startBtn");
const levelSelect = document.getElementById("level");
const bestDisplay = document.querySelectorAll(".game-info span")[2];
let pairCount = 4;


function getBestScore() {
    return localStorage.getItem("best_" + levelSelect.value);
}

function updateBestDisplay() {

    const best = getBestScore();

    if (best === null) {
        bestDisplay.textContent = "Best: --";
    } else {
        bestDisplay.textContent = "Best: " + best;
    }

}

// Start Timer
function startTimer() {

    if (started) return;

    started = true;

    timer = setInterval(() => {

        seconds++;

        let minutes = Math.floor(seconds / 60);
        let remainingSeconds = seconds % 60;

        timeDisplay.textContent =
            "Time: " +
            String(minutes).padStart(2, "0") + ":" +
            String(remainingSeconds).padStart(2, "0");

    }, 1000);
}

// Create Cards
function createCards() {

    gameBoard.innerHTML = "";

    pairCount = Number(levelSelect.value);

const selectedEmojis = emojis.slice(0, pairCount);

cards = [...selectedEmojis, ...selectedEmojis];

    cards.sort(() => Math.random() - 0.5);

    cards.forEach((emoji) => {

        const card = document.createElement("div");

        card.classList.add("card");
        card.textContent = "❓";
        card.dataset.emoji = emoji;

        card.addEventListener("click", () => flipCard(card));

        gameBoard.appendChild(card);

    });
}

// Flip Card
function flipCard(card) {

    if (lockBoard) return;
    if (card === firstCard) return;
    if (card.classList.contains("matched")) return;

    startTimer();

    card.textContent = card.dataset.emoji;

    if (firstCard === null) {

        firstCard = card;

    } else {

        secondCard = card;

        moves++;

        movesDisplay.textContent = "Moves: " + moves;

        checkMatch();

    }
}

// Check Matching
function checkMatch() {

    if (firstCard.dataset.emoji === secondCard.dataset.emoji) {

        firstCard.classList.add("matched");
        secondCard.classList.add("matched");

        matchedPairs++;

        resetCards();

       
if (matchedPairs === pairCount) {

    clearInterval(timer);

    const oldBest = getBestScore();

    if (oldBest === null || moves < Number(oldBest)) {

        localStorage.setItem(
            "best_" + levelSelect.value,
            moves
        );

       winMessage.textContent =
    "🎉 " + playerNameInput.value +
    ", Congratulations! New Best Score! 🎉";

    } else {

       winMessage.textContent =
    "🎉 " + playerNameInput.value +
    ", Congratulations! You Won! 🎉";
    }

    updateBestDisplay();
    const finalScore = Math.max(0, 1000 - moves * 20 - seconds * 2);

scoreDisplay.textContent = "Your Final Score: " + finalScore;

}


    } else {

        lockBoard = true;

        setTimeout(() => {

            firstCard.textContent = "❓";
            secondCard.textContent = "❓";

            resetCards();

        }, 800);

    }
}

// Reset Selected Cards
function resetCards() {

    firstCard = null;
    secondCard = null;
    lockBoard = false;

}

// Restart Game
function restartGame() {

    clearInterval(timer);

    firstCard = null;
    secondCard = null;
    lockBoard = false;

    moves = 0;
    matchedPairs = 0;
    seconds = 0;
    started = false;

    movesDisplay.textContent = "Moves: 0";
    timeDisplay.textContent = "Time: 00:00";
    updateBestDisplay();
    winMessage.textContent = "";
    scoreDisplay.textContent = "";

    createCards();

}

restartBtn.addEventListener("click", restartGame);

startBtn.addEventListener("click", () => {
    startBtn.style.display = "none";
    restartGame();
});
levelSelect.addEventListener("change", restartGame);