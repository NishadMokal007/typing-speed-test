const text = [
    "The quick brown fox jumps over the lazy dog. Typing every day helps improve speed and accuracy. Consistent practice builds muscle memory and confidence while using a keyboard. Focus on accuracy first, then increase your speed gradually.",

    "Front-end development combines creativity and logic to build engaging user experiences. Developers use HTML, CSS, and JavaScript to create responsive websites that work smoothly across devices. Learning through projects is one of the fastest ways to improve coding skills.",

    "Modern web applications rely heavily on performance optimization, accessibility standards, and responsive design principles. Developers must carefully structure components, manage application state efficiently, and ensure compatibility across multiple browsers and operating systems.",

    "A skilled front-end developer creates responsive layouts, smooth animations, and interactive user interfaces using modern technologies like React, Tailwind CSS, and JavaScript. Writing clean and maintainable code improves collaboration and project scalability.",

    "Efficient software engineers continuously refine their problem-solving abilities through experimentation, debugging, and optimization. Understanding asynchronous programming, component architecture, and user-centered design patterns enables developers to build scalable and maintainable digital products for diverse audiences."
];


// ================= VARIABLES =================

let currentText = "";
let currentIndex = 0;
let startTime = null;
let timeLeft = 60;
let timer = null;
let errors = 0;
let isActive = false;


// ================= DOM ELEMENTS =================

const textContent = document.getElementById("textContent");
const typingInput = document.getElementById("typingInput");

const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");
const tryAgainBtn = document.getElementById("tryAgainBtn");

const wpmElement = document.getElementById("wpm");
const accuracyElement = document.getElementById("accuracy");
const errorsElement = document.getElementById("errors");

const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");

const timerElement = document.getElementById("time");

const resultsModal = document.getElementById("resultsModal");


// ================= LOAD RANDOM TEXT =================

function loadNewText() {

    currentText = text[Math.floor(Math.random() * text.length)];

    displayText();
}


// ================= DISPLAY TEXT =================

function displayText() {

    textContent.innerHTML = currentText
        .split("")
        .map((char, index) =>
            `<span class="char pending" data-index="${index}">${char}</span>`
        )
        .join("");

    // Set first character as current
    const firstChar = textContent.querySelector(".char");

    if (firstChar) {
        firstChar.classList.add("current");
    }
}


// ================= START TEST =================

function startTest() {

    if (isActive) return;

    isActive = true;

    startTime = new Date();

    typingInput.disabled = false;
    typingInput.focus();

    typingInput.placeholder = "Start typing now...";

    startBtn.style.display = "none";

    progressText.textContent = "Test In Progress...";

    startTimer();
}


// ================= TIMER =================

function startTimer() {

    timer = setInterval(() => {

        timeLeft--;

        timerElement.querySelector("span").textContent = timeLeft;

        if (timeLeft <= 0) {

            endTest();
        }

    }, 1000);
}


// ================= HANDLE INPUT =================

function handleInput(e) {

    if (!isActive) return;

    const inputValue = e.target.value;

    currentIndex = inputValue.length;

    updateDisplay(inputValue);

    updateStats();

    updateProgress();

    // End if text completed
    if (currentIndex >= currentText.length) {

        endTest();
    }
}


// ================= UPDATE DISPLAY =================

function updateDisplay(inputValue) {

    const chars = textContent.querySelectorAll(".char");

    errors = 0;

    chars.forEach((char, index) => {

        char.className = "char";

        if (index < inputValue.length) {

            if (inputValue[index] === currentText[index]) {

                char.classList.add("correct");

            } else {

                char.classList.add("incorrect");

                errors++;
            }

        }

        else if (index === inputValue.length) {

            char.classList.add("current");

        }

        else {

            char.classList.add("pending");
        }
    });

    errorsElement.textContent = errors;
}


// ================= UPDATE STATS =================

function updateStats() {

    const timeElapsed = (new Date() - startTime) / 1000 / 60;

    const wordsTyped = currentIndex / 5;

    let wpm = Math.round(wordsTyped / timeElapsed);

    if (!isFinite(wpm) || wpm < 0) {

        wpm = 0;
    }

    const accuracy =
        currentIndex > 0
            ? Math.round(((currentIndex - errors) / currentIndex) * 100)
            : 100;

    wpmElement.textContent = wpm;

    accuracyElement.textContent = `${accuracy}%`;
}


// ================= UPDATE PROGRESS =================

function updateProgress() {

    const progress = (currentIndex / currentText.length) * 100;

    progressFill.style.width = `${progress}%`;
}


// ================= END TEST =================

function endTest() {

    if (!isActive) return;

    isActive = false;

    clearInterval(timer);

    typingInput.disabled = true;

    showResults();
}


// ================= SHOW RESULTS =================

function showResults() {

    document.getElementById("finalWPM").textContent =
        wpmElement.textContent;

    document.getElementById("finalAccuracy").textContent =
        accuracyElement.textContent;

    document.getElementById("finalErrors").textContent =
        errorsElement.textContent;

    resultsModal.classList.add("show");
}


// ================= RESET TEST =================

function resetTest() {

    isActive = false;

    clearInterval(timer);

    currentIndex = 0;
    errors = 0;
    timeLeft = 60;
    startTime = null;

    typingInput.value = "";

    typingInput.disabled = true;

    typingInput.placeholder = "Click 'Start Test' to begin";

    timerElement.querySelector("span").textContent = "60";

    wpmElement.textContent = "0";

    accuracyElement.textContent = "100%";

    errorsElement.textContent = "0";

    progressFill.style.width = "0%";

    progressText.textContent = "Ready to Start";

    startBtn.style.display = "inline-flex";

    resultsModal.classList.remove("show");

    loadNewText();
}


// ================= CLOSE RESULT =================

function closeResult() {

    resultsModal.classList.remove("show");

    resetTest();
}


// ================= EVENT LISTENERS =================

startBtn.addEventListener("click", startTest);

resetBtn.addEventListener("click", resetTest);

tryAgainBtn.addEventListener("click", closeResult);

typingInput.addEventListener("input", handleInput);

// Prevent paste cheating
typingInput.addEventListener("paste", (e) => {
    e.preventDefault();
});


// ================= INITIAL LOAD =================

document.addEventListener("DOMContentLoaded", () => {

    typingInput.disabled = true;

    loadNewText();
});