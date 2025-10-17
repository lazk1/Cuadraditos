const SQUARES = 396;

const COLORS = [
  "#9FD356",
  "#720026",
  "#03012C",
  "#FF312E",
  "#007FFF",
  "#EA638C",
  "#2A0800",
  "#06D6A0",
  "#A7A2A9",
  "#F4F7F5",
];

const $main = document.getElementById("container");

const $chkTheme = document.getElementById("theme");

$chkTheme.addEventListener("change", () => {
  document.body.classList.toggle("light");
});

function generateSquares(squares = 400) {
  for (let i = 0; i < squares; i++) {
    const $square = document.createElement("div");
    $square.classList.add("square");

    $square.addEventListener("mouseover", () => setColor($square));
    $square.addEventListener("mouseout", () => removeColor($square));

    $main.appendChild($square);
  }
}

function setColor(element) {
  const color = getRandomColor();
  element.style.backgroundColor = color;
  element.style.boxShadow = `0 0 2px ${color}, 0 0 10px ${color}`;
}
function removeColor(element) {
  element.style.backgroundColor = "var(--secondary-color)";
  element.style.boxShadow = "0 0 2px var(--tertiary-color)";
}

function getRandomColor() {
  const random = Math.floor(Math.random() * COLORS.length);
  return COLORS[random];
}

generateSquares(SQUARES);
