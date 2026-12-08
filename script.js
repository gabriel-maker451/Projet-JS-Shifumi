const btnRules = document.querySelector("#btn-rules");

btnRules.addEventListener("click", function () {
    rulesModal.hidden = false;
});
const closeRules = document.querySelector("#close");
const rulesModal = document.querySelector("#rules");

closeRules.addEventListener("click", function () {
    rulesModal.hidden = true;
});

const btnStart = document.querySelector("#btn-start");
const profileSection = document.querySelector("#profile");
const gameSection = document.querySelector("#game");

btnStart.addEventListener("click", function () {
    profileSection.hidden = true;
    gameSection.hidden = false;
});

const avatars = document.querySelectorAll(".btn-avatar");
let i = 0;

for (; i < avatars.length; i++) {
    console.log(avatars[i]);
}

const coups = document.querySelectorAll("#pierre, #feuille, #ciseaux");
const playerChoiceSpan = document.querySelector("#player-choice");

for (let i = 0; i < coups.length; i++) {
    coups[i].addEventListener("click", function () {
        playerChoiceSpan.textContent = coups[i].textContent;
    });
}




