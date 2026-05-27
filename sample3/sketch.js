let eyeS = 15;
let mH = 20;
let yOff = 0;

function setup() {
  createCanvas(600, 400);
}

function draw() {
  let bgB = map(mouseX, 0, width, 150, 255);
  background(200, 220, bgB);

  let mx = map(mouseX, 0, width, -20, 20);
  let my = map(mouseY, 0, height, -15, 15);

  if (keyIsPressed && key === ' ') {
    eyeS = 30;
    mH = 45;
    yOff = -10;
  } else {
    eyeS = 15;
    mH = 20;
    yOff = 0;
  }

  stroke(0);
  strokeWeight(3);
  fill(0, 0, 255);
  rect(200 + mx, 320 + my + yOff, 200, 100);

  fill(255, 200, 150);
  rect(270 + mx, 280 + my + yOff, 60, 50);

  stroke(255, 215, 0);
  line(270 + mx, 300 + my + yOff, 330 + mx, 300 + my + yOff);
  fill(255, 0, 0);
  noStroke();
  ellipse(300 + mx, 315 + my + yOff, 20, 20);

  fill(255, 200, 150);
  stroke(0);
  strokeWeight(3);
  ellipse(300 + mx, 150 + my + yOff, 250, 300);

  fill(0);
  rect(200 + mx, 0 + my + yOff, 200, 100);
  rect(180 + mx, 50 + my + yOff, 40, 200);
  rect(380 + mx, 50 + my + yOff, 40, 200);

  fill(255);
  ellipse(260 + mx, 130 + my + yOff, 40, 40);
  ellipse(340 + mx, 130 + my + yOff, 40, 40);

  if (mouseIsPressed) {
    fill(255, 255, 0);
  } else {
    fill(0);
  }
  ellipse(260 + mx, 130 + my + yOff, eyeS, eyeS);
  ellipse(340 + mx, 130 + my + yOff, eyeS, eyeS);

  noFill();
  stroke(0);
  line(300 + mx, 160 + my + yOff, 300 + mx, 200 + my + yOff);
  line(300 + mx, 200 + my + yOff, 320 + mx, 200 + my + yOff);

  fill(255, 100, 100);
  rect(270 + mx, 230 + my + yOff, 60, mH);

  noFill();
  stroke(0);
  strokeWeight(4);
  rect(230 + mx, 110 + my + yOff, 60, 50);
  rect(310 + mx, 110 + my + yOff, 60, 50);
  line(290 + mx, 135 + my + yOff, 310 + mx, 135 + my + yOff);
}

function keyPressed() {
  if (key === 's' || key === 'S') {
    saveGif('result.gif', 5); 
  }
}