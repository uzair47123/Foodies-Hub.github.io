// Delivery countdown timer (30 minutes)
let totalSeconds = 30 * 60; 
let timerElement = document.getElementById("timeLeft");
let progressFill = document.getElementById("progressFill");
let steps = document.querySelectorAll(".step");

function updateTimer() {
  let minutes = Math.floor(totalSeconds / 60);
  let seconds = totalSeconds % 60;
  timerElement.textContent = `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  
  // Update progress bar
  let progressPercent = ((30 * 60 - totalSeconds) / (30 * 60)) * 100;
  progressFill.style.width = progressPercent + "%";

  // Update step status
  if (progressPercent > 25 && steps[1]) steps[1].classList.add("active");
  if (progressPercent > 50 && steps[2]) steps[2].classList.add("active");
  if (progressPercent > 90 && steps[3]) steps[3].classList.add("active");

  if (totalSeconds <= 0) {
    clearInterval(timer);
    document.getElementById("statusMessage").textContent = "✅ Your Order has been Delivered!";
  }
  totalSeconds--;
}

let timer = setInterval(updateTimer, 1000);


