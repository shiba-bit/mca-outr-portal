
const slides = document.querySelectorAll(".slides img");
const dotsBox = document.querySelector(".dots");
let current = 0, timer;

// Generate navigation dots
slides.forEach((_, i) => {
  const dot = document.createElement("button");
  dot.setAttribute("aria-label", `Show slide ${i + 1}`);
  dot.onclick = () => {
    showSlide(i);
    restartTimer();
  };
  dotsBox.appendChild(dot);
});

const dots = dotsBox.querySelectorAll("button");

// Display selected slide
function showSlide(index) {
  current = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === current);
    dots[i].classList.toggle("active", i === current);
  });
}

// Previous and next buttons
function move(step) {
  showSlide(current + step);
  restartTimer();
}

// Automatic slideshow
function startTimer() {
  timer = setInterval(() => showSlide(current + 1), 4000);
}

function restartTimer() {
  clearInterval(timer);
  startTimer();
}

// Start slideshow
showSlide(0);
startTimer();
