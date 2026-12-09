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
  statusReadout.textContent = `Tool: ${label} • ${brushSize}px`;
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

// Initialize canvas with white background and HTML5 Canvas Smiley Face
resetCanvasBackground();
drawSmileyFace();