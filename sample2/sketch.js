function setup() {
  createCanvas(400, 600);
}

function draw() {
  background(200, 220, 255); 

  fill(0, 0, 255); 
  strokeWeight(3);
  rect(100, 400, 200, 200);
  fill(255, 200, 150);
  rect(170, 350, 60, 50);

  stroke(255, 215, 0); 
  line(170, 370, 230, 370); 
  
  fill(255, 0, 0);
  noStroke();
  ellipse(200, 385, 20, 20);

  fill(255, 200, 150);
  stroke(0);
  strokeWeight(3);
  ellipse(200, 200, 250, 300);

  fill(0);
  rect(100, 50, 200, 100); 
  rect(80, 100, 40, 200);
  rect(280, 100, 40, 200);

  fill(255);
  ellipse(160, 180, 40, 40);
  ellipse(240, 180, 40, 40);
  fill(0);
  ellipse(160, 180, 15, 15);
  ellipse(240, 180, 15, 15);

  noFill();
  stroke(0);
  line(200, 210, 200, 250);
  line(200, 250, 220, 250); 

  fill(255, 100, 100);
  rect(170, 280, 60, 20);

  noFill();
  stroke(0);
  strokeWeight(4);
  rect(130, 160, 60, 50);
  rect(210, 160, 60, 50);
  line(190, 185, 210, 185);

  noLoop(); 
}