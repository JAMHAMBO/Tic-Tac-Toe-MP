let boxes = document.querySelectorAll(".xo");
let winnerMsg = document.querySelector(".winner-msg");
let reset = document.querySelector(".reset");
let turnX = true;
let moveCount = 0;

winnerMsg.textContent = "Start Playing - X's Turn";

const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]
];

function checkWinner() {
    for (let i = 0; i < winPatterns.length; i++) {

        let pos1 = boxes[winPatterns[i][0]].textContent;
        let pos2 = boxes[winPatterns[i][1]].textContent;
        let pos3 = boxes[winPatterns[i][2]].textContent;

        if (pos1 !== "" && pos2 !== "" && pos3 !== "") {
            if (pos1 === pos2 && pos2 === pos3) {
                console.log(pos1 + " Is the WINNER!!");
                winnerMsg.textContent = `${pos1} is the WINNER!!`;

                boxes.forEach((xo) => {
                    xo.disabled = true;
                });
                return true;
            }
        }

    }
    return false;
}

boxes.forEach((xo) => {
    xo.addEventListener("click", () => {
        if (turnX) {
            xo.textContent = "X";
            turnX = false;
            winnerMsg.textContent = "O's Turn"
        }
        else {
            xo.textContent = "O";
            turnX = true;
            winnerMsg.textContent = "X's Turn"
        }
        xo.disabled = true;

        checkWinner();
        moveCount++;

        let winner = checkWinner();
        if (!winner) {
            if (moveCount === 9) {
                winnerMsg.textContent = "Game Draw!!"
            }
        }
    })

});

reset.addEventListener("click", () => {
    location.reload()
})