// countdown
const targetInput = document.getElementById("targetInput");
const setBtn = document.getElementById("setBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const timeDisplay = document.getElementById("timeDisplay");


let targetTime = null;
let timer = null;
let paused = false;
let remainingTime = 0;

function updateTime() {
  const now = new Date();
  const diff = targetTime - now;

  if (diff <= 0) {
    clearInterval(timer);
    timeDisplay.innerText = "🎉 Time reached!";
    return;
  }


  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  timeDisplay.innerText =
    `${days}d ${hours.toString().padStart(2, "0")}:` +
    `${minutes.toString().padStart(2, "0")}:` +
    `${seconds.toString().padStart(2, "0")}`;
}


setBtn.addEventListener("click", () => {
  if (!targetInput.value) {
    alert("Select date & time first");
    return;
  }

  targetTime = new Date(targetInput.value);
  clearInterval(timer);
  timer = setInterval(updateTime, 1000);
  updateTime();
});



pauseBtn.addEventListener("click", () => {
  if (!targetTime) return;

  if (!paused) {
    remainingTime = targetTime - new Date();
    clearInterval(timer);
    pauseBtn.innerText = "Resume";
    paused = true;
  } else {
    targetTime = new Date(Date.now() + remainingTime);
    timer = setInterval(updateTime, 1000);
    pauseBtn.innerText = "Pause";
    paused = false;
  }
});

resetBtn.addEventListener("click", () => {
  clearInterval(timer);
  targetTime = null;
  paused = false;
  timeDisplay.innerText = "—";
  targetInput.value = "";
  pauseBtn.innerText = "Pause";
});




const quotes = [
  { text: "The only way to do great work is to love what you do.", author: " " },
  { text: "Life is what happens when you're busy making other plans.", author: "John Lennon" },
  { text: "Be yourself; everyone else is already taken.", author: "Oscar Wilde" },
  { text: "Simplicity is the ultimate sophistication.", author: "Leonardo da Vinci" }
];

const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");
const newQuoteBtn = document.getElementById("newQuoteBtn");
const autoCheckbox = document.getElementById("autoCheckbox");

let quoteInterval = null;

function showRandomQuote() {
  const q = quotes[Math.floor(Math.random() * quotes.length)];
  quoteText.innerText = `"${q.text}"`;
  quoteAuthor.innerText = `— ${q.author}`;
}

newQuoteBtn.addEventListener("click", showRandomQuote);

autoCheckbox.addEventListener("change", () => {
  if (autoCheckbox.checked) {
    quoteInterval = setInterval(showRandomQuote, 5000);
  } else {
    clearInterval(quoteInterval);
  }
});


showRandomQuote();
