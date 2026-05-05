let x = 0;
let y = 0;
const speed = 20;

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp") y += speed;
  if (e.key === "ArrowDown") y -= speed;
  if (e.key === "ArrowLeft") x += speed;
  if (e.key === "ArrowRight") x -= speed;

  document.getElementById("world").style.transform =
    `translate(${x}px, ${y}px)`;
});

function toggleMode() {
  const game = document.getElementById("game");
  const normal = document.getElementById("normal");

  if (game.style.display === "none") {
    game.style.display = "block";
    normal.style.display = "none";
  } else {
    game.style.display = "none";
    normal.style.display = "block";
  }
}   