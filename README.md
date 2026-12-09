# Ex07 Smiley Drawing using HTML5 Canvas
## Date: 09-12-2026
## AIM:
To design a web application to draw a smiley face using HTML5 Canvas and JavaScript.
## DESIGN STEPS:
### Step 1:
Create an HTML5 web page with a Canvas element for drawing the smiley face.

### Step 2:
Set the width and height of the Canvas and define its drawing area.

### Step 3:
Use JavaScript to obtain the Canvas context and draw the circular face using the arc() method.

### Step 4:
Use different colors and drawing methods to create the face, eyes, nose and smiling mouth.

### Step 5:
Use CSS to create an attractive webpage and properly align the Canvas.

### Step 6:
Validate the HTML and CSS code and execute the web application in Localhost.

## PROGRAM
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>NeonCanvas â€” HTML5 Smiley &amp; Sketch Studio</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main class="studio">
    <header class="studio-head">
      <div>
        <span class="tag">EX.07 &bull; HTML5 CANVAS</span>
        <h1>NeonCanvas Smiley &amp; Sketch Studio</h1>
      </div>
      <div class="head-actions">
        <button id="btn-smiley" class="action-btn primary" type="button">Draw Smiley</button>
        <button id="btn-clear" class="action-btn" type="button">Clear</button>
        <button id="btn-save" class="action-btn" type="button">Save PNG</button>
      </div>
    </header>

    <section class="toolbar" aria-label="Drawing tools">
      <div class="tool-group">
        <button id="tool-brush" class="tool-btn active" type="button">Brush</button>
        <button id="tool-eraser" class="tool-btn" type="button">Eraser</button>
      </div>

      <div class="tool-group swatches" aria-label="Color palette">
        <button class="swatch active" data-color="#2563eb" style="--c:#2563eb" title="Cobalt Blue" type="button"></button>
        <button class="swatch" data-color="#ec4899" style="--c:#ec4899" title="Neon Pink" type="button"></button>
        <button class="swatch" data-color="#10b981" style="--c:#10b981" title="Emerald" type="button"></button>
        <button class="swatch" data-color="#f59e0b" style="--c:#f59e0b" title="Amber" type="button"></button>
        <button class="swatch" data-color="#7c3aed" style="--c:#7c3aed" title="Violet" type="button"></button>
        <button class="swatch" data-color="#111827" style="--c:#111827" title="Charcoal" type="button"></button>
        <input id="color-picker" type="color" value="#2563eb" aria-label="Custom color">
      </div>

      <div class="tool-group size-wrap">
        <label for="brush-size">Size: <strong id="size-val">5px</strong></label>
        <input id="brush-size" type="range" min="2" max="24" value="5">
      </div>
    </section>

    <div class="canvas-stage">
      <canvas id="sketch-canvas" width="760" height="460"></canvas>
    </div>

    <footer class="studio-foot">
      <span>Draw freely with your mouse or click <strong>Draw Smiley</strong> to render the HTML5 Canvas smiley face.</span>
      <span id="status-readout">Tool: Brush &bull; 5px</span>
    </footer>
  </main>

  <script src="script.js"></script>
</body>
</html>
```

### style.css
```css
:root {
  --bg: #0b1020;
  --panel: #131a2e;
  --surface: #1b2440;
  --accent: #38bdf8;
  --accent-strong: #0ea5e9;
  --violet: #818cf8;
  --text: #f1f5f9;
  --muted: #94a3b8;
  --border: rgba(148, 163, 184, 0.16);
}

*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: "Space Grotesk", system-ui, sans-serif;
  min-height: 100vh;
  background: radial-gradient(circle at top right, #1e1b4b 0%, var(--bg) 58%);
  color: var(--text);
  display: grid;
  place-items: center;
  padding: 1.5rem;
}

.studio {
  width: min(100%, 840px);
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: 22px;
  padding: 1.5rem;
  box-shadow: 0 28px 65px rgba(0, 0, 0, 0.5);
}

.studio-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 1.15rem;
}

.tag {
  display: inline-block;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--accent);
  margin-bottom: 0.25rem;
}

.studio-head h1 {
  font-size: 1.45rem;
  font-weight: 700;
}

.head-actions {
  display: flex;
  gap: 0.6rem;
  flex-wrap: wrap;
}

.action-btn {
  padding: 0.55rem 1rem;
  border-radius: 10px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  font: inherit;
  font-size: 0.88rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.12s ease, background-color 0.15s ease;
}

.action-btn:hover {
  background: #253156;
  transform: translateY(-1px);
}

.action-btn.primary {
  background: linear-gradient(135deg, var(--accent-strong), var(--violet));
  border-color: transparent;
  color: #fff;
}

.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 0.75rem 1rem;
  margin-bottom: 1.15rem;
}

.tool-group {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.tool-btn {
  padding: 0.42rem 0.9rem;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: transparent;
  color: var(--muted);
  font: inherit;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
}

.tool-btn.active {
  background: var(--accent);
  color: #0b1020;
  border-color: transparent;
}

.swatch {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 2px solid transparent;
  background: var(--c);
  cursor: pointer;
  transition: transform 0.12s ease;
}

.swatch.active {
  border-color: #fff;
  transform: scale(1.16);
}

#color-picker {
  width: 28px;
  height: 28px;
  border: none;
  background: transparent;
  cursor: pointer;
}

.size-wrap {
  font-size: 0.84rem;
  color: var(--muted);
}

.size-wrap strong {
  color: var(--text);
}

.canvas-stage {
  background: #ffffff;
  border-radius: 16px;
  overflow: hidden;
  border: 2px solid rgba(56, 189, 248, 0.35);
  box-shadow: 0 0 32px rgba(56, 189, 248, 0.12);
}

#sketch-canvas {
  display: block;
  width: 100%;
  height: auto;
  cursor: crosshair;
  touch-action: none;
}

.studio-foot {
  margin-top: 0.9rem;
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
  font-size: 0.82rem;
  color: var(--muted);
}
```

### script.js
```javascript
const canvas = document.getElementById("sketch-canvas");
const ctx = canvas.getContext("2d");

const btnSmiley = document.getElementById("btn-smiley");
const btnClear = document.getElementById("btn-clear");
const btnSave = document.getElementById("btn-save");
const toolBrush = document.getElementById("tool-brush");
const toolEraser = document.getElementById("tool-eraser");
const colorPicker = document.getElementById("color-picker");
const brushSizeInput = document.getElementById("brush-size");
const sizeValEl = document.getElementById("size-val");
const statusReadout = document.getElementById("status-readout");
const swatches = document.querySelectorAll(".swatch");

let isDrawing = false;
let currentTool = "brush";
let brushColor = "#2563eb";
let brushSize = 5;

function resetCanvasBackground() {
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function drawSmileyFace() {
  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  const radius = 128;

  // Soft shadow behind face
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy + 6, radius, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(15, 23, 42, 0.08)";
  ctx.fill();
  ctx.restore();

  // Main circular yellow face using arc()
  const grad = ctx.createRadialGradient(cx - 35, cy - 40, 20, cx, cy, radius);
  grad.addColorStop(0, "#fef08a");
  grad.addColorStop(0.7, "#facc15");
  grad.addColorStop(1, "#eab308");

  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#854d0e";
  ctx.stroke();

  // Rosy cheeks
  ctx.fillStyle = "rgba(244, 114, 182, 0.35)";
  ctx.beginPath();
  ctx.arc(cx - 64, cy + 20, 22, 0, Math.PI * 2);
  ctx.arc(cx + 64, cy + 20, 22, 0, Math.PI * 2);
  ctx.fill();

  // Eyes
  const drawEye = (ex, ey) => {
    ctx.beginPath();
    ctx.arc(ex, ey, 16, 0, Math.PI * 2);
    ctx.fillStyle = "#1e293b";
    ctx.fill();

    // Eye catchlight
    ctx.beginPath();
    ctx.arc(ex - 5, ey - 5, 5, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
  };
  drawEye(cx - 46, cy - 34);
  drawEye(cx + 46, cy - 34);

  // Cute button nose
  ctx.beginPath();
  ctx.arc(cx, cy + 2, 7, 0, Math.PI * 2);
  ctx.fillStyle = "#d97706";
  ctx.fill();

  // Smiling mouth arc
  ctx.beginPath();
  ctx.arc(cx, cy + 12, 66, 0.18 * Math.PI, 0.82 * Math.PI);
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.strokeStyle = "#1e293b";
  ctx.stroke();
}

function getCanvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  return {
    x: (event.clientX - rect.left) * scaleX,
    y: (event.clientY - rect.top) * scaleY,
  };
}

function startDrawing(event) {
  isDrawing = true;
  const pt = getCanvasPoint(event);
  ctx.beginPath();
  ctx.moveTo(pt.x, pt.y);
}

function drawMove(event) {
  if (!isDrawing) return;
  const pt = getCanvasPoint(event);
  ctx.lineTo(pt.x, pt.y);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.lineWidth = currentTool === "eraser" ? brushSize * 2.5 : brushSize;
  ctx.strokeStyle = currentTool === "eraser" ? "#ffffff" : brushColor;
  ctx.stroke();
}

function stopDrawing() {
  if (!isDrawing) return;
  isDrawing = false;
  ctx.closePath();
}

function updateStatus() {
  const label = currentTool === "eraser" ? "Eraser" : "Brush";
  statusReadout.textContent = `Tool: ${label} â€¢ ${brushSize}px`;
}

canvas.addEventListener("pointerdown", startDrawing);
canvas.addEventListener("pointermove", drawMove);
window.addEventListener("pointerup", stopDrawing);

toolBrush.addEventListener("click", () => {
  currentTool = "brush";
  toolBrush.classList.add("active");
  toolEraser.classList.remove("active");
  updateStatus();
});

toolEraser.addEventListener("click", () => {
  currentTool = "eraser";
  toolEraser.classList.add("active");
  toolBrush.classList.remove("active");
  updateStatus();
});

swatches.forEach((btn) => {
  btn.addEventListener("click", () => {
    swatches.forEach((s) => s.classList.remove("active"));
    btn.classList.add("active");
    brushColor = btn.dataset.color;
    colorPicker.value = brushColor;
    currentTool = "brush";
    toolBrush.classList.add("active");
    toolEraser.classList.remove("active");
    updateStatus();
  });
});

colorPicker.addEventListener("input", (e) => {
  brushColor = e.target.value;
  swatches.forEach((s) => s.classList.remove("active"));
  currentTool = "brush";
  toolBrush.classList.add("active");
  toolEraser.classList.remove("active");
  updateStatus();
});

brushSizeInput.addEventListener("input", (e) => {
  brushSize = Number(e.target.value);
  sizeValEl.textContent = `${brushSize}px`;
  updateStatus();
});

btnSmiley.addEventListener("click", () => {
  drawSmileyFace();
});

btnClear.addEventListener("click", () => {
  resetCanvasBackground();
});

btnSave.addEventListener("click", () => {
  const link = document.createElement("a");
  link.download = "smiley-sketch.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
});

resetCanvasBackground();
drawSmileyFace();
```


## OUTPUT
![alt text](output.png)


## RESULT
Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.
