const board = document.querySelector(".board");
const blockHeight = 50;
const blockWidth = 50;

const cols = Math.floor(board.clientHeight / blockHeight);
const rows = Math.floor(board.clientWidth / blockWidth);

const blocks = []
const snack = [
   { x: 1, y: 3 }, { x: 1, y: 4 }, { x: 1, y: 5 }]

for (let row = 0; row < rows; row++) {
   for (let col = 0; col < cols; col++) {
      const block = document.createElement("div");
      block.classList.add("daba");
      block.innerText = `${row},${col}`; // ✅ FIX
      board.appendChild(block);
      blocks[`${row}-${col}`] = block;
   }
}

function renderSnack() {
   snack.forEach(segment => {
      blocks[`${segment.x}-${segment.y}`].classList.add("fill");
   })
}

renderSnack();