"use strict";
const canvas = document.getElementById("claw-canvas");
const ctx = canvas.getContext("2d");
const button = name => document.getElementById("btn-" + name);
let connected = true;
let opened = false;
const events = [];

function drawClaw(isOpen) {
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = "#00f0ff";
  ctx.lineWidth = 6;

  ctx.beginPath();
  ctx.moveTo(200, 150);
  ctx.lineTo(200, 250);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(200, 150);
  ctx.lineTo(isOpen ? 140 : 180, 100);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(200, 150);
  ctx.lineTo(isOpen ? 260 : 220, 100);
  ctx.stroke();

  ctx.shadowBlur = 15;
  ctx.shadowColor = "#00f0ff";
  ctx.stroke();
  ctx.shadowBlur = 0;
}


function render(message) {
  const position = opened ? "open" : "closed";
  document.getElementById("status").textContent =
    "Simulation only · " + (connected ? "Connected" : "Disconnected") + " · Gripper " + position;
  button("toggle").textContent = connected ? "Disconnect" : "Reconnect";
  button("open").disabled = !connected || opened;
  button("close").disabled = !connected || !opened;
  events.unshift(new Date().toLocaleTimeString() + " | " + message);
  events.splice(20);
  document.getElementById("log").textContent = events.join("\n");
  drawClaw(opened);
}

button("toggle").onclick = () => {
  connected = !connected;
  render(connected ? "Reconnected" : "Disconnected");
};
button("reset").onclick = () => {
  connected = true;
  opened = false;
  events.length = 0;
  render("Reset");
};
for (const name of ["open", "close"]) {
  button(name).onclick = () => {
    if (!connected) return;
    opened = name === "open";
    render(opened ? "Opened" : "Closed");
  };
}
render("Simulator ready");
