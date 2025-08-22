let homeScore = 0;
let homeDisplay = document.getElementById("home-display")
let awayScore = 0;
let awayDisplay = document.getElementById("away-display")


function onePointHome() {
    homeScore += 1
    homeDisplay.textContent = homeScore

}
function onePointAway() {
    awayScore += 1
    awayDisplay.textContent = awayScore
}
function twoPointHome() {
    homeScore += 2
    homeDisplay.textContent = homeScore

}
function twoPointAway() {
    awayScore += 2
    awayDisplay.textContent = awayScore
}
function threePointHome() {
    homeScore += 3
    homeDisplay.textContent = homeScore

}
function threePointAway() {
    awayScore += 3
    awayDisplay.textContent = awayScore
}

function newGame() {
    homeScore = 0
    homeDisplay.textContent = homeScore
    awayScore = 0
    awayDisplay.textContent = awayScore
}