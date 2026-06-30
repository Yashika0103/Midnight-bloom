// ==============================
// MIDNIGHT BLOOM - CHAPTER 1
// Cinematic Night Sky
// ==============================

let stars = [];
let shootingStars = [];
let grass = [];
let flowerBed = [];
let quoteText = "Every bloom begins unseen, but becomes\nbeautiful when it finally opens to the world.";
let quoteAlpha = 0;
let showQuote = false;

function setup() {
  createCanvas(windowWidth, windowHeight);

  // Generate stars
  for (let i = 0; i < 350; i++) {
    stars.push({
      x: random(width),
      y: random(height),
      size: random(0.5, 2),
      alpha: random(100, 255),
      speed: random(0.01, 0.05)
    });
  }

  noStroke();

  setInterval(() => {
  shootingStars.push({
    x: random(width),
    y: random(height / 2),
    vx: random(-8, -4),
    vy: random(2, 5),
    life: 255
  });
}, 4000);

for (let i = 0; i < 900; i++) {

  grass.push({
    x: random(width),
    h: random(12, 30),
    offset: random(TWO_PI),
    color: color(
      random(20, 45),
      random(80, 130),
      random(20, 50)
    )
  });

}

let groundY = height - 50;
flowerBed = createFlowerBed(groundY);
}

function draw() {

  drawBackground();
  drawNebula();
  drawStars();
  drawMoon();
  drawShootingStars();
  drawGround();
  drawGrass();

  for (let f of flowerBed) {
    f.update();
    f.display();
  }

  if (!showQuote) {
    let bloomedCount = flowerBed.filter(f => f.bloomProgress >= 1).length;
    if (bloomedCount >= 3) showQuote = true;
  }

  if (showQuote) {
    drawQuote();
  }

}

// ----------------------------
// Background
// ----------------------------

function drawBackground() {

  background(3, 3, 8);

}

// ----------------------------
// Nebula
// ----------------------------

function drawNebula() {

  noStroke();

  for (let i = 0; i < 180; i++) {

    fill(140,110,180,2);

    ellipse(
      noise(i)*width,
      noise(i+1000)*height,
      random(120,260),
      random(60,140)
    );

  }

}

// ----------------------------
// Stars
// ----------------------------

function drawStars() {

  noStroke();

  for (let s of stars) {
    s.x += s.speed * 0.2;

if (s.x > width) s.x = 0;

    let a = s.alpha + sin(frameCount*s.speed)*50;

    fill(255,255,255,a);

    circle(s.x,s.y,s.size);

  }

}

function drawShootingStars() {
  for (let i = shootingStars.length - 1; i >= 0; i--) {
    let s = shootingStars[i];

    stroke(255, 255, 255, s.life);
    line(s.x, s.y, s.x + 10, s.y + 3);

    s.x += s.vx;
    s.y += s.vy;
    s.life -= 5;

    if (s.life <= 0) shootingStars.splice(i, 1);
  }

  noStroke();
}
// ----------------------------
// Moon
// ----------------------------

function drawMoon() {

  let x = width - 220;
  let y = 140;

  push();

  translate(x, y);
  rotate(radians(35));

  noStroke();

  // ---------- Glow ----------
  drawingContext.shadowBlur = 22;
  drawingContext.shadowColor = "#FFE6A0";

  // Bright Moon
  fill(255, 249, 235);

  beginShape();

  vertex(-10, -42);

  bezierVertex(
    30, -28,
    34, 28,
    -10, 42
  );

  bezierVertex(
    8, 22,
    8, -22,
    -10, -42
  );

  endShape(CLOSE);

  // Stop Glow
  drawingContext.shadowBlur = 0;

  pop();
let pulse = sin(frameCount * 0.02) * 2;
scale(1 + pulse * 0.001);
}
function drawGround() {

  noStroke();

  // Main grassy hill
  fill(18, 45, 22);

  beginShape();

  vertex(0, height);

  curveVertex(0, height);

  curveVertex(0, height - 40);

  curveVertex(width * 0.20, height - 55);

  curveVertex(width * 0.45, height - 45);

  curveVertex(width * 0.70, height - 60);

  curveVertex(width, height - 50);

  curveVertex(width, height);

  vertex(width, height);

  endShape(CLOSE);

  // Soft highlight
  fill(35, 75, 35, 70);

  beginShape();

  vertex(0, height);

  curveVertex(0, height);

  curveVertex(0, height - 42);

  curveVertex(width * 0.20, height - 57);

  curveVertex(width * 0.45, height - 47);

  curveVertex(width * 0.70, height - 62);

  curveVertex(width, height - 52);

  curveVertex(width, height);

  vertex(width, height);

  endShape(CLOSE);

}

function drawGrass() {

  strokeWeight(1.4);

  for (let g of grass) {

    let wind = sin(frameCount * 0.03 + g.offset) * 2;

    // Each grass object becomes a small tuft
    for (let i = -2; i <= 2; i++) {

      let bladeHeight = g.h + random(-3, 3);

      stroke(
        red(g.color),
        green(g.color),
        blue(g.color),
        220
      );

      line(
        g.x,
        height,
        g.x + wind + i * 2,
        height - bladeHeight
      );

    }

  }

  noStroke();

}

function drawQuote() {
  if (quoteAlpha < 255) {
    quoteAlpha += 1.5;
  }

  push();
  textAlign(CENTER, CENTER);
  textFont('Dancing Script');
  textSize(40);
  textLeading(50);

  drawingContext.shadowBlur = 20;
  drawingContext.shadowColor = "rgba(255, 230, 200, 0.6)";

  fill(255, 250, 240, quoteAlpha);
  text(quoteText, width / 2, height * 0.35);

  drawingContext.shadowBlur = 0;
  pop();
}


// ----------------------------

function windowResized() {

  resizeCanvas(windowWidth, windowHeight);
  let groundY = height - 50;
  flowerBed = createFlowerBed( groundY);

}