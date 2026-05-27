let angle = 0;
let cStep = 0;

function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(220);

  angle = frameCount * 0.05;
  cStep = (sin(angle) + 1) / 2;

  stroke(0);
  strokeWeight(2);

  fill(255, 0, 0);
  let rWidth = 165 + cos(millis() * 0.003) * 30;
  rect(50, 50, rWidth, 150);

  fill(0, 0, 255, 150);
  circle(300, 200, 200);

  fill(255, 255, 0);
  triangle(470, 100, 550, 300, 350, 350);

  line(0, 0, 600, 400);
  line(600, 0, 0, 400);

  colorMode(RGB);
  let c1 = color(0, 255, 0);
  let c2 = color(0, 100, 255);
  let myColor = lerpColor(c1, c2, cStep);
  fill(myColor);
  rect(400, 50, 80, 40);

  fill(255, 100, 0);
  let circleY = 289 + sin(angle) * 40;
  circle(100, circleY, 100);

  strokeWeight(5);
  let rx = 300 + random(-1, 1);
  let ry = 200 + random(-1, 1);
  point(rx, ry);
}

function mousePressed() {
  saveGif('my_art_v2', 3); 
}