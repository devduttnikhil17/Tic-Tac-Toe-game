//Decleration
let clickSound = document.getElementById("clickSound");
let winSound = document.getElementById("winSound");
let resetSound = document.getElementById("resetSound");

let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true;

// Winning Patterns
const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];


//Reset Game
const resetGame = () => {
  resetSound.play();
  turnO = true;
  enableBoxes();
  msgContainer.classList.add("hide");
};

//Inner Text of "O" and "X" inside every boxes
boxes.forEach((box) => {
  box.addEventListener("click", () => {
    clickSound.play();
    if (turnO) {
      box.innerText = "O";
      box.style.color = "#4dd2ff";
      turnO = false;
    } else {
      box.innerText = "X";
      box.style.color = "#ff4d4d";
      turnO = true;
    }
    box.disabled = true;

    checkWinner();
  });
});

// After click to one box - Disable it
const disableBoxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

// After completing of Player2 - Enable it again
const enableBoxes = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};

// Winner message according to the game winner
const showWinner = (winner) => {
  msg.innerText = `Congratulations, Winner is ${winner}`;
  msgContainer.classList.remove("hide");
  confetti({
    particleCount: 150,
    spread: 100,
    origin: { y: 0.6 },
  });
  winSound.play();
  disableBoxes();
};

// Winner according to the winning patterns
const checkWinner = () => {
  for (let pattern of winPatterns) {
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;

    if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
      if (pos1Val === pos2Val && pos2Val === pos3Val) {
        showWinner(pos1Val);
      }
    }
  }
};

//buttons for reset and new game
newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);

//Particles animation on Page
particlesJS("particles-js", {
  particles: {
    number: { value: 80 },
    opacity: { value: 0.15 },
    size: { value: 3 },
    move: { speed: 2 },
    line_linked: {
      enable: true,
      distance: 150,
      opacity: 0.4,
    },
  },
});
