function setup() {
  createCanvas(600, 400);
  colorMode(HSL);
  
  let startFrame = frameCount;
}

function draw() { 
  backgroundColour();
  let xPos = 40;

  // 바닥1
  strokeWeight(0);
  fill("#FFBF00");
  arc(0, 400, 500, 200, PI, PI+PI);
  
  // 다리
  bridgeMove();

  // 바닥2
  strokeWeight(0);
  fill("#FF7E00");
  arc(600, 400, 800, 400, PI, PI+PI);
  strokeWeight(3);
  noFill();
  arc(600, 400, 800, 420, PI, PI+PI);
  strokeWeight(0);
  fill("#FF7E00");
  triangle(266, 289, 128, 400, 254, 400);
  strokeWeight(3);
  line(239, 310, 158, 400);
  
  // 자유의 여신상
  strokeWeight(0);
  fill("#7bd2aa");
  quad(446, 250, 524, 250, 500, 100, 460, 100); 
  quad(482, 105, 442, 78, 434, 102, 466, 124);
  quad(444, 82, 426, 40, 415, 40, 440, 93);
  ellipse(420, 40, 30, 10);
  fill("#54c591");
  quad(500, 128, 517, 114, 527, 132, 505, 155);
  quad(500, 100, 524, 250, 524, 250, 476, 100);
  ellipse(485, 80, 30, 50);
  triangle(472, 80, 472, 70, 450, 74);
  triangle(476, 70, 480, 60, 458, 52);
  triangle(480, 56, 490, 56, 485, 35);
  triangle(490, 62, 500, 68, 513, 54);
  triangle(497, 70, 498, 80, 520, 74);
  
  // 자유의 여신상 base
  strokeWeight(0);
  fill("#8C5A3C");
  quad(420, 400, 550, 400, 530, 250, 440, 250);
  quad(400, 400, 570, 400, 560, 380, 410, 380);  
  quad(430, 255, 540, 255, 540, 245, 430, 245);
  fill("#7b4f35");
  quad(540, 332, 450, 332, 450, 380, 548, 380);
  fill("#6b452e");
  quad(530, 380, 520, 255, 540, 255, 550, 380);
  
  moveCircles()
}

function backgroundColour() {
  frameRate(3)
  let bg = random(100, 240);
  background(bg, 60, 40);
}

function bridgeMove() {
  let s = sin(frameCount * 5) * 30;
  
  fill("#8698A1");
  quad(250, 200, 510 + s, 230 + s, 510 + s, 260 + s, 250, 230);
  fill("#6F8590");
  quad(190 - s/4, 130 - s/4, 280 + s/4, 100 - s/4, 300 + s/4, 400, 170 - s/4, 400);
  fill("#0081FF");
  arc(207, 196, 20 + s/5, 90 + s/5, PI, PI+PI);  
  arc(240, 200, 20 + s/5, 100 + s/5, PI, PI+PI);  
  fill("#bababa");
  quad(0, 160, 250, 200, 250, 230, 0, 200);
  strokeWeight(2);
  stroke(250);
  line(0, 160, 450 + s, 250 + s);
  noFill();
  quad(180 - s/4, 130 - s/4, 270 + s/4, 100 - s/4, 290 + s/4, 400, 160 - s/4, 400);
  arc(220, 195, 40 + s/5, 100 + s/5, PI, PI+PI);  
}

function moveCircles() {
  let move = 0;
  
  if (frameCount % 2 == 0) 
    move += 10;
  else
    move -= 10;
  
  fill("#C8376C");
  circle(30+move, 15+move, 100);
  circle(120+move, 80+move, 100);
  circle(380+move, 190+move, 100);
  fill("#FF0087");
  circle(600+move, 0+move, 100);
  circle(150+move, 280+move, 100);
  fill("#E21D4B");
  circle(190+move, 310+move, 60);
  circle(330+move, 90+move, 60);
  circle(600+move, 70+move, 60)
  strokeWeight(3);
  noFill();
  circle(340+move, 130+move, 100);
  circle(80+move, 300+move, 100);
  circle(540+move, 250+move, 100);
  circle(50+move, 30+move, 60);
}

function keyPressed() {
  if (key === 's') {
    saveGif('mySketch', 10);
  }
}