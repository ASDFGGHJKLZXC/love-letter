
const letter = document.getElementById("letter");
const message = document.getElementById("message");
const music = document.getElementById("bgMusic");

letter.addEventListener("click", () => {

  // Play music
  music.play();

  // Hide letter slowly
  letter.style.transform = "scale(0)";
  setTimeout(() => {
    letter.style.display = "none";
  }, 500);

  // Show message after delay (slow-mo effect)
  setTimeout(() => {
    message.classList.add("show-message");
  }, 1200);

  createPetals();
  createSparkles();
});

function createPetals() {
  for (let i = 0; i < 40; i++) {
    let petal = document.createElement("div");
    petal.classList.add("petal");
    petal.innerHTML = "🌸";

    let x = (Math.random() - 0.5) * 600 + "px";
    let y = (Math.random() - 0.5) * 600 + "px";

    petal.style.setProperty("--x", x);
    petal.style.setProperty("--y", y);

    petal.style.left = "50%";
    petal.style.top = "50%";

    document.body.appendChild(petal);

    setTimeout(() => {
      petal.remove();
    }, 3000);
  }
}

function createSparkles() {
  for (let i = 0; i < 30; i++) {
    let sparkle = document.createElement("div");
    sparkle.classList.add("sparkle");

    sparkle.style.left = Math.random() * window.innerWidth + "px";
    sparkle.style.top = Math.random() * window.innerHeight + "px";

    document.body.appendChild(sparkle);

    setTimeout(() => {
      sparkle.remove();
    }, 2000);
  }
}
