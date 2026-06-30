class Flower {
  constructor(x, groundY, type, petalColor, centerColor) {
    this.x = x;
    this.groundY = groundY;
    this.type = type; // "rose", "daisy", "sunflower", "tulip"
    this.petalColor = petalColor;
    this.centerColor = centerColor;

    this.stemHeight = random(140, 220);
    this.stemProgress = 0;   // 0 -> 1
    this.leafProgress = 0;   // 0 -> 1
    this.bloomProgress = 0;  // 0 -> 1

    this.stemSpeed = random(0.006, 0.01);
    this.leafSpeed = random(0.01, 0.015);
    this.bloomSpeed = random(0.008, 0.014);

    this.sway = random(1000); // noise offset for gentle wind
    this.numPetals = this.type === "daisy" ? 10 : this.type === "sunflower" ? 16 : 6;
    this.leafPairs = floor(random(2, 4));
    this.delay = random(60); // frames before this flower starts growing
    this.age = 0;
  }

  update() {
    this.age++;
    if (this.age < this.delay) return;

    if (this.stemProgress < 1) {
      this.stemProgress += this.stemSpeed;
    } else if (this.leafProgress < 1) {
      this.leafProgress += this.leafSpeed;
    } else if (this.bloomProgress < 1) {
      this.bloomProgress += this.bloomSpeed;
    }
    this.stemProgress = constrain(this.stemProgress, 0, 1);
    this.leafProgress = constrain(this.leafProgress, 0, 1);
    this.bloomProgress = constrain(this.bloomProgress, 0, 1);
  }

  display() {
    if (this.age < this.delay) return;

    let windAngle = sin(frameCount * 0.02 + this.sway) * 2; // gentle sway in degrees
    let currentStemH = this.stemHeight * easeOutCubic(this.stemProgress);
    let topX = this.x + sin(radians(windAngle)) * currentStemH * 0.3;
    let topY = this.groundY - currentStemH;

    push();
    translate(this.x, this.groundY);

    // STEM (curved using bezier for natural look)
    stroke(40, 110, 40);
    strokeWeight(5);
    noFill();
    let midX = sin(radians(windAngle)) * currentStemH * 0.15;
    bezier(0, 0, midX, -currentStemH * 0.4, topX - this.x, topY - this.groundY + currentStemH*0.1, topX - this.x, topY - this.groundY);
    pop();

    // LEAVES
    if (this.stemProgress >= 1) {
      this.drawLeaves(topX, topY, currentStemH, windAngle);
    }

    // FLOWER HEAD
    if (this.leafProgress >= 1) {
      this.drawBloom(topX, topY);
    }
  }

  drawLeaves(topX, topY, stemH, windAngle) {
    let leafScale = easeOutCubic(this.leafProgress);
    if (leafScale <= 0) return;

    for (let i = 0; i < this.leafPairs; i++) {
      let t = map(i, 0, this.leafPairs, 0.25, 0.85);
      let lx = this.x + (topX - this.x) * t;
      let ly = this.groundY - stemH * t;
      let side = i % 2 === 0 ? 1 : -1;

      push();
      translate(lx, ly);
      rotate(radians(windAngle * 0.5 + side * 35));
      noStroke();
      fill(34, 120, 45);
      let leafLen = 35 * leafScale;
      let leafWid = 14 * leafScale;
      beginShape();
      vertex(0, 0);
      bezierVertex(leafLen * side * 0.3, -leafWid, leafLen * side * 0.8, -leafWid * 0.5, leafLen * side, 0);
      bezierVertex(leafLen * side * 0.8, leafWid * 0.5, leafLen * side * 0.3, leafWid, 0, 0);
      endShape(CLOSE);
      // leaf vein
      stroke(20, 80, 30);
      strokeWeight(1);
      line(0, 0, leafLen * side, 0);
      pop();
    }
  }

  drawBloom(topX, topY) {
    let bloomScale = easeOutBack(this.bloomProgress);
    if (bloomScale <= 0) return;

    push();
    translate(topX, topY);

    switch (this.type) {
      case "rose":     this.drawRose(bloomScale); break;
      case "daisy":    this.drawDaisy(bloomScale); break;
      case "sunflower":this.drawSunflower(bloomScale); break;
      case "tulip":    this.drawTulip(bloomScale); break;
    }
    pop();
  }

  drawRose(s) {
    noStroke();
    let layers = 5;
    for (let l = layers; l > 0; l--) {
      let layerScale = (l / layers) * 22 * s;
      fill(red(this.petalColor) - l*4, green(this.petalColor) - l*4, blue(this.petalColor), 230);
      let petalsInLayer = 5;
      for (let i = 0; i < petalsInLayer; i++) {
        let a = (360 / petalsInLayer) * i + l * 15;
        push();
        rotate(radians(a));
        ellipse(0, -layerScale * 0.5, layerScale * 0.9, layerScale * 1.3);
        pop();
      }
    }
    fill(red(this.petalColor)+20, green(this.petalColor)+10, blue(this.petalColor)+10);
    ellipse(0, 0, 10 * s, 10 * s);
  }

  drawDaisy(s) {
    noStroke();
    fill(this.petalColor);
    for (let i = 0; i < this.numPetals; i++) {
      let a = (360 / this.numPetals) * i;
      push();
      rotate(radians(a));
      ellipse(0, -16 * s, 8 * s, 20 * s);
      pop();
    }
    fill(this.centerColor);
    ellipse(0, 0, 16 * s, 16 * s);
  }

  drawSunflower(s) {
    noStroke();
    fill(this.petalColor);
    for (let i = 0; i < this.numPetals; i++) {
      let a = (360 / this.numPetals) * i;
      push();
      rotate(radians(a));
      ellipse(0, -20 * s, 10 * s, 26 * s);
      pop();
    }
    fill(80, 50, 20);
    ellipse(0, 0, 22 * s, 22 * s);
    fill(60, 35, 15);
    for (let i = 0; i < 12; i++) {
      let a = random(360);
      let r = random(9 * s);
      ellipse(cos(a)*r, sin(a)*r, 2*s, 2*s);
    }
  }

  drawTulip(s) {
    noStroke();
    fill(this.petalColor);
    let w = 14 * s, h = 28 * s;
    beginShape();
    vertex(0, 0);
    bezierVertex(-w, -h*0.3, -w*0.8, -h, 0, -h);
    bezierVertex(w*0.8, -h, w, -h*0.3, 0, 0);
    endShape(CLOSE);
    fill(red(this.petalColor)-20, green(this.petalColor)-20, blue(this.petalColor)-10);
    beginShape();
    vertex(0, -h*0.2);
    bezierVertex(-w*0.5, -h*0.5, -w*0.4, -h*0.9, 0, -h*0.95);
    bezierVertex(w*0.4, -h*0.9, w*0.5, -h*0.5, 0, -h*0.2);
    endShape(CLOSE);
  }
}

// easing helpers
function easeOutCubic(t) {
  return 1 - pow(1 - t, 3);
}
function easeOutBack(t) {
  const c1 = 1.70158, c3 = c1 + 1;
  return 1 + c3 * pow(t - 1, 3) + c1 * pow(t - 1, 2);
}

// create the full flower bed
function createFlowerBed(groundY) {
  let flowers = [];
  let types = ["rose", "daisy", "sunflower", "tulip"];
  let palettes = {
    rose: [color(190, 30, 40), color(220, 90, 110)],
    daisy: [color(255), color(220, 160, 220)],
    sunflower: [color(240, 180, 30)],
    tulip: [color(230, 100, 150), color(200, 120, 220), color(240, 130, 170)]
  };

  let spacing = 55;
  let count = floor(width / spacing);

  for (let i = 0; i < count; i++) {
    let x = i * spacing + random(-10, 10) + spacing / 2;
    let type = random(types);
    let petalColor = random(palettes[type]);
    let centerColor = color(255, 200, 60);
    flowers.push(new Flower(x, groundY, type, petalColor, centerColor));
  }
  return flowers;
}