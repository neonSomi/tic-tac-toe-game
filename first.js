
const boxes = document.querySelectorAll(".box");
const resetBtn = document.querySelector("#reset-btn");
const newBtn = document.querySelector("#new-btn");

const popup = document.querySelector("#popup");
const winnerMsg = document.querySelector("#winner-msg");
const turnText = document.querySelector("#turn");

const oScoreText = document.querySelector("#o-score");
const xScoreText = document.querySelector("#x-score");
const drawScoreText = document.querySelector("#draw-score");

let turnO = true;
let firstPlayerO = true;
let moveCount = 0;

let oScore = 0;
let xScore = 0;
let drawScore = 0;

const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

function disableBoxes(){
    boxes.forEach((box)=>{
        box.disabled = true;
    });
}

function enableBoxes(){
    boxes.forEach((box)=>{
        box.disabled = false;
        box.innerText = "";
    });
}

function updateTurn(){
    turnText.innerText = `Current Turn : ${turnO ? "O" : "X"}`;
}

function showPopup(message){
    winnerMsg.innerText = message;
    popup.classList.remove("hide");
}

function hidePopup(){
    popup.classList.add("hide");
}


// Winner Check
function checkWinner() {

    for (let pattern of winPatterns) {

        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if (pos1 !== "" && pos2 !== "" && pos3 !== "") {

            if (pos1 === pos2 && pos2 === pos3) {

                disableBoxes();

                if (pos1 === "O") {
                    oScore++;
                    oScoreText.innerText = oScore;
                } else {
                    xScore++;
                    xScoreText.innerText = xScore;
                }

                showPopup(`🏆 Winner is ${pos1}`);

                return true;
            }
        }
    }

    return false;
}

// Box Click
boxes.forEach((box) => {

    box.addEventListener("click", () => {

        if (turnO) {
            box.innerText = "O";
        } else {
            box.innerText = "X";
        }

        box.disabled = true;

        moveCount++;

        let winnerFound = checkWinner();

        if (!winnerFound) {

            if (moveCount === 9) {

                drawScore++;
                drawScoreText.innerText = drawScore;

                showPopup("🤝 Match Draw!");

            } else {

                turnO = !turnO;
                updateTurn();

            }
        }

    });

});

// Reset Game
function resetGame() {

    enableBoxes();

    hidePopup();

    moveCount = 0;

    // Next game starts with alternate player
    firstPlayerO = !firstPlayerO;
    turnO = firstPlayerO;

    updateTurn();

}

// Buttons
resetBtn.addEventListener("click", resetGame);

newBtn.addEventListener("click", resetGame);

// First Load
updateTurn();