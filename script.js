const container = document.querySelector("#container");
const button = document.querySelector("#gridBtn");

// Initialize with 16x16 grid
createGrid(16);

button.addEventListener("click", () => {
  let size = prompt("Enter grid size (max 100)");
  size = Number(size);

  if (!size || size <= 0 || size > 100) {
    alert("Please enter a valid number between 1 and 100.");
    return;
  }

  createGrid(size);
});

function createGrid(size) {
  container.innerHTML = "";
  
  // Set grid template on container instead of individual item widths
  container.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
  container.style.gridTemplateRows = `repeat(${size}, 1fr)`;

  for (let i = 0; i < size * size; i++) {
    const square = document.createElement("div");
    square.classList.add("square");
    
    // Using HSL for easier darkening logic
    // We'll store the base Hue and the current Lightness in dataset
    square.dataset.hue = Math.floor(Math.random() * 360);
    square.dataset.lightness = 100; // Start with full lightness (white)
    square.dataset.hasBeenHovered = "false";

    square.addEventListener("mouseenter", () => {
      let lightness = Number(square.dataset.lightness);
      
      if (square.dataset.hasBeenHovered === "false") {
        // First hover: Pick a random vibrant color (lightness 50%)
        lightness = 50;
        square.dataset.hasBeenHovered = "true";
      } else {
        // Subsequent hovers: Decrease lightness by 10%
        lightness = Math.max(0, lightness - 10);
      }
      
      square.dataset.lightness = lightness;
      const hue = square.dataset.hue;
      
      // Update the background color
      square.style.backgroundColor = `hsl(${hue}, 100%, ${lightness}%)`;
    });
    
    container.appendChild(square);
  }
}
