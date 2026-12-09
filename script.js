const btnRules = document.querySelector("#btn-rules");

btnRules.addEventListener("click", function () {
    boxRules.hidden = false;
});
const btnClose = document.querySelector("#close");
const boxRules = document.querySelector("#rules");

btnClose.addEventListener("click", function () {
    boxRules.hidden = true;
});

const btnStart = document.querySelector("#btn-start");
const boxProfile = document.querySelector("#profile");
const boxGame = document.querySelector("#game");

btnStart.addEventListener("click", function () {
    boxProfile.hidden = true;
    boxGame.hidden = false;
});

const listAvatars = document.querySelectorAll(".btn-avatar");
let i = 0;

for (; i < listAvatars.length; i++) {
}

const listMoves = document.querySelectorAll("#pierre, #feuille, #ciseaux");
const textChoice = document.querySelector("#player-choice");

for (let i = 0; i < listMoves.length; i++) {
    listMoves[i].addEventListener("click", function () {
        textChoice.textContent = listMoves[i].textContent;
    });
}