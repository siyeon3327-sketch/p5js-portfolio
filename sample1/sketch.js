function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(220);

  stroke(0);
  strokeWeight(2);

  fill(255, 0, 0);
  rect(50, 50, 165, 150);

  fill(0, 0, 255, 150);
  circle(300, 200, 200);

  fill(255, 255, 0);
  triangle(470, 100, 550, 300, 350, 350);

  line(0, 0, 600, 400);
  line(600, 0, 0, 400);

  fill(0, 255, 0);
  rect(400, 50, 80, 40);

  fill(255, 100, 0);
  circle(100, 289, 100);

  strokeWeight(5);
  point(300, 200);
}