// SIDEBAR
const sidebar = document.getElementById("sidebar");
const sidebarToggle = document.getElementById("sidebarToggle");
const mainContent = document.getElementById("mainContent");

// SECTION
const sections = {
    profile: document.getElementById("profile"),
    game: document.getElementById("game"),
    highScore: document.getElementById("high-score")
};

// MENU1
const menuData = [
    { name: "-", section: "profile" },
    { name: "Profile", section: "profile" },
    { name: "Play Game", section: "game" },
    { name: "High Scores", section: "highScore" }
];

//MENU
const menuList = document.getElementById("menuList");
menuData.forEach(item => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = "#";
    a.textContent = item.name;
    a.addEventListener("click", () => showSection(item.section));
    li.appendChild(a);
    menuList.appendChild(li);
});

// SIDEBAR
sidebarToggle.addEventListener("click", () => {
    sidebar.classList.toggle("active");
    mainContent.classList.toggle("sidebarOpen");
});

// SECTIONCHANGE
function showSection(sectionName) {
    Object.values(sections).forEach(sec => sec.classList.add("hidden"));

    if(sectionName === "game" && !localStorage.getItem("playerName")) {
        alert("Please enter your name first!");
        sections.profile.classList.remove("hidden");
        return;
    }

    sections[sectionName].classList.remove("hidden");

    if(sectionName === "game") initGame();
    if(sectionName === "highScore") listHighScore();
}

// USER
const saveProfileBtn = document.getElementById("saveProfileBtn");
const playerNameInput = document.getElementById("playerName");

saveProfileBtn.addEventListener("click", () => {
    const name = playerNameInput.value.trim();
    if(!name) return alert("Please enter a name!");
    localStorage.setItem("playerName", name);
    sections.profile.classList.add("hidden");
    sections.game.classList.remove("hidden");
    initGame();
});


if(localStorage.getItem("playerName")) {
    sections.profile.classList.remove("hidden");
} else {
    sections.profile.classList.remove("hidden");
}

//GAME
const grid = document.getElementById("grid");
const startBut = document.getElementById("start");
const caughtCountEl = document.getElementById("caughtCount");
const eatenCountEl = document.getElementById("eatenCount");
const timeLeftEl = document.getElementById("timeLeft");
const endResult = document.getElementById("endResult");

let hidePics, interval = null, timerInterval = null;
let caught = 0, eaten = 0, gameTime = 20, activeFrenchie = null;

function initGame() {
    const greeting = document.getElementById("greeting");
    greeting.textContent = `Welcome, ${localStorage.getItem("playerName")}!`;
    greeting.classList.add("hidden"); 

    hidePics = document.querySelectorAll(".game");

    hidePics.forEach(game => {
        const frenchie = game.querySelector(".frenchie");
        frenchie.addEventListener("click", () => {
            if(frenchie === activeFrenchie) {
                caught++;
                updateScoreboard();
                showResult(game, "CAUGHT!");
                frenchie.style.opacity = 0;
                activeFrenchie = null;
            }
        });
    });
}

function updateScoreboard() {
    caughtCountEl.textContent = caught;
    eatenCountEl.textContent = eaten;
}

function randomFrenchiePopUp() {
    if(activeFrenchie) {
        eaten++;
        updateScoreboard();
        showResult(activeFrenchie.parentElement, "EATEN!");
        activeFrenchie.style.opacity = 0;
        activeFrenchie = null;
    }
    const r = Math.floor(Math.random() * hidePics.length);
    activeFrenchie = hidePics[r].querySelector(".frenchie");
    activeFrenchie.style.opacity = 1;
}

function showResult(game, text) {
    const message = document.createElement("div");
    message.textContent = text;
    message.classList.add("resultText");
    message.style.color = text === "CAUGHT!" ? "green" : "red";
    game.appendChild(message);
    setTimeout(() => message.remove(), 800);
}

startBut.addEventListener("click", () => {
    //STARTOFGAME
    sections.profile.classList.add("hidden");
    sections.game.classList.remove("hidden");

    caught = 0; eaten = 0;
    updateScoreboard();
    clearInterval(interval);
    clearInterval(timerInterval);

    interval = setInterval(randomFrenchiePopUp, 1500);

    let remainingTime = gameTime;
    timeLeftEl.textContent = remainingTime;

    timerInterval = setInterval(() => {
        remainingTime--;
        timeLeftEl.textContent = remainingTime;
        if(remainingTime <= 0) stopGame();
    }, 1000);
});

function stopGame() {
    clearInterval(interval);
    clearInterval(timerInterval);
    if(activeFrenchie) activeFrenchie.style.opacity = 0;

    const score = caught + eaten;
    const scorePrc = score ? Math.round((caught / score)*100) : 0;

    endResult.innerHTML = `
        <strong>${localStorage.getItem("playerName")}</strong><br>
        Score: ${scorePrc}%<br>
        Saved: ${caught}<br>
        Missed: ${eaten}
    `;

    saveHighScore(scorePrc);
}

//SCORE
function saveHighScore(score) {
    const name = localStorage.getItem("playerName");
    const history = JSON.parse(localStorage.getItem("frenchieScores")) || [];
    history.push({ name, score, date: new Date().toLocaleString() });
    localStorage.setItem("frenchieScores", JSON.stringify(history));
}

function listHighScore() {
    const history = JSON.parse(localStorage.getItem("frenchieScores")) || [];
    history.sort((a,b) => b.score - a.score);
    const listEl = document.getElementById("highScoreList");
    listEl.innerHTML = "";
    history.forEach(item => {
        const li = document.createElement("li");
        li.textContent = `${item.name} - ${item.score}% - ${item.date}`;
        listEl.appendChild(li);
    });
}



