const bubbleCount = 40;
const palette = ["#e7c6ff", "#bde0fe", "#ffc8dd", "#caffbf", "#fdffb6"];

function setup() {
  const canvas = createCanvas(500, 500);
  canvas.parent("bubble-art");
  canvas.elt.setAttribute("aria-hidden", "true");
  background("#fff5f8");
  stroke("#c8b6ff");

  for (let i = 0; i < bubbleCount; i++) {
    const size = random(10, 80);
    const x = random(size / 2, width - size / 2);
    const y = random(size / 2, height - size / 2);
    fill(random(palette));
    circle(x, y, size);
  }

  document.getElementById("bubble-preview").hidden = true;
  noLoop();
}
