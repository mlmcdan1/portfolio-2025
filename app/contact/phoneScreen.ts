// Screen UI uses the model's texture coordinates; the GLB itself is untouched.
export function drawPhoneScreen(canvas: HTMLCanvasElement, calling: boolean, portrait?: HTMLImageElement) {
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Phone screen canvas is unavailable.");
  const c = context;
  const background = c.createLinearGradient(0, 0, 900, 1900);
  background.addColorStop(0, "#202b37");
  background.addColorStop(1, "#0e1720");
  c.fillStyle = background;
  c.fillRect(0, 0, 900, 1900);
  function text(value: string, x: number, y: number, size: number, color = "#ffffff", weight = 400) {
    c.fillStyle = color;
    c.font = `${weight} ${size}px system-ui, sans-serif`;
    c.textAlign = "center";
    c.fillText(value, x, y);
  }
  function circle(x: number, y: number, radius: number, fill: string) {
    c.fillStyle = fill;
    c.beginPath(); c.arc(x, y, radius, 0, Math.PI * 2); c.fill();
  }
  text("9:41", 110, 82, 31, "#ffffff", 500);
  c.fillStyle = "#050708";
  c.beginPath(); c.roundRect(325, 34, 250, 73, 40); c.fill();
  for (let bar = 0; bar < 4; bar++) {
    c.fillStyle = "#ffffff";
    c.fillRect(708 + bar * 11, 75 - bar * 9, 7, 10 + bar * 9);
  }
  c.strokeStyle = "#ffffff";
  c.lineWidth = 3;
  c.beginPath(); c.roundRect(775, 47, 68, 32, 7); c.stroke();
  c.fillRect(782, 53, 51, 20); c.fillRect(846, 57, 4, 12);
  text(calling ? "A little hello goes a long way." : "Good conversations start here.", 450, 290, 29, "#b6c8d2");
  text("Matthew", 450, 410, 82, "#ffffff", 500);
  text("McDaniel", 450, 502, 82, "#ffffff", 500);
  text(calling ? "VOICE MAILBOX / LEAVE A MESSAGE" : "DEVELOPER. DAD. YOUR NEXT COLLABORATOR.", 450, 580, 21, "#b6c8d2");
  circle(450, 950, 218, "#2e404b");
  if (portrait) {
    const side = Math.min(portrait.naturalWidth, portrait.naturalHeight);
    const sourceX = (portrait.naturalWidth - side) / 2;
    const sourceY = (portrait.naturalHeight - side) * 0.38;
    c.save();
    c.beginPath(); c.arc(450, 950, 205, 0, Math.PI * 2); c.clip();
    c.drawImage(portrait, sourceX, sourceY, side, side, 245, 745, 410, 410);
    c.restore();
  } else {
    text("MM", 450, 986, 120, "#f9e8ce", 500);
  }
  c.strokeStyle = "#d5ba90"; c.lineWidth = 2;
  c.beginPath(); c.arc(450, 950, 205, 0, Math.PI * 2); c.stroke();
  text(calling ? "Your words. Your voice." : "Something on your mind?", 450, 1275, 32, "#e2e8eb");
  text(calling ? "Record a little hello for Matthew." : "Leave a message. Hear a few hellos.", 450, 1332, 28, "#b6c8d2");
  circle(270, 1590, 94, "#318365");
  circle(630, 1590, 94, "#51758e");
  c.lineWidth = 13; c.strokeStyle = "#ffffff"; c.lineCap = "round"; c.lineJoin = "round";
  {
    c.save(); c.translate(270, 1590); c.rotate(-0.3); c.beginPath();
    c.moveTo(-32, -40); c.lineTo(-14, -43); c.lineTo(-4, -17); c.lineTo(-18, -5);
    c.quadraticCurveTo(-8, 19, 14, 24); c.lineTo(24, 10); c.lineTo(47, 21);
    c.lineTo(44, 40); c.quadraticCurveTo(-22, 50, -39, -18); c.closePath(); c.stroke(); c.restore();
  }
  c.fillStyle = "#ffffff";
  c.beginPath();
  c.moveTo(608, 1551); c.lineTo(668, 1590); c.lineTo(608, 1629);
  c.closePath(); c.fill();
  text("Call", 270, 1735, 33);
  text("Play", 630, 1735, 33);
  c.fillStyle = "#e4e9ed";
  c.beginPath(); c.roundRect(310, 1838, 280, 10, 5); c.fill();
}
