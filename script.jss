let x = 0;
let y = 0;
const speed = 20;

const world = document.getElementById("world");
const toggle = document.getElementById("modeToggle");
const game = document.getElementById("game");
const normal = document.getElementById("normal");

/* Movement */
document.addEventListener("keydown", (e) => {
  if (game.style.display === "none") return; // disable movement in normal mode

  if (e.key === "ArrowUp") y += speed;
  if (e.key === "ArrowDown") y -= speed;
  if (e.key === "ArrowLeft") x += speed;
  if (e.key === "ArrowRight") x -= speed;

  world.style.transform = `translate(${x}px, ${y}px)`;
});

/* Toggle switch */
toggle.addEventListener("change", () => {
  if (toggle.checked) {
    // Normal mode
    game.style.display = "none";
    normal.style.display = "block";
    document.body.style.overflow = "auto";
  } else {
    // Game mode
    game.style.display = "block";
    normal.style.display = "none";
    document.body.style.overflow = "hidden";
  }
});