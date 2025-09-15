let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector(".reset");
let newGame = document.querySelector(".newGame");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

//let turnO = true;
let turnx = true;
let count = 0;

const winPattern = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
];

const resetGame = () => {
    turnO = true;
    count = 0;
    enableBoxes();
    msgContainer.classList.add("hide");
    
}

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("box clicked");
        if(turnx) {
            box.innerText = "X";
            turnx = false;
        } else {
            box.innerText = "O";
            turnx = true;
        }
        box.disabled = true;
         checkWinner();
        count++;
        let isWinner = checkWinner();

        if(count === 9 && !isWinner) {
            drawGame();
        }
       
    });
});

const drawGame = () => {
    msg.innerText = `Game draw, Try again`;
    disableBoxes();
    msgContainer.classList.remove("hide");
}

const disableBoxes = () => {
    for(let box of boxes){
        box.disabled = true;
    }
};

const enableBoxes = () => {
    for(let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
}

const showWinner = (Winner) => {
    msg.innerText = `Congratulations, Winner is ${Winner}`;
    msgContainer.classList.remove("hide");
    
}

const checkWinner = () => {
    for(let pattern of winPattern) {
    let pos1 =  boxes[pattern[0]].innerText;
    let pos2 =  boxes[pattern[1]].innerText;
    let pos3 =  boxes[pattern[2]].innerText;

    if(pos1 != "" && pos2 != "" && pos3 != "") {
        if(pos1 === pos2 && pos2 === pos3) {
            console.log("Winner", pos1);
            showWinner(pos1);
            return true;
        }
    }

    }
};

newGame.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);


