/******************************************************
1. mouse:
    - 마우스 왼쪽 버튼 클릭하지 않았을 때는 낮, 
      클릭하면 밤으로 배경이 전환된다.
2. keyboard:
  - 키보드의 오른쪽 키를 누른뒤 다시 왼쪽 키를 눌러보면,
    선글라스가 오른쪽 방향으로 움직였다가 다시 사라진다
******************************************************/
function setup() {
  createCanvas(600, 400);
  xPos = -80;
  isMovingRight = false;
  isMovingLeft = false;
}

function draw() {
  if (mouseIsPressed === false) background('#fffccb');
  if (mouseIsPressed) background('#000889');
  
  noStroke()

  // 머리카락
  fill('#3c2d01')
  ellipse(310,173,100,100)
  ellipse(340,255,130,130)
  ellipse(380,365,150,150)
  // 목
  fill('#f5dcb8')
  quad(305,173,305,320,280,320,285,213)
  quad(290,198,240,298,281,320,285,213)
  if (mouseIsPressed === false) fill('#fffccb')
  if (mouseIsPressed) fill('#000889')
  ellipse(136,199,300,300)
  // 낮 배경
  if (mouseIsPressed === false) {
    fill('#f2cc35');
    ellipse(0,0,150,150);
    triangle(-20,90,20,90,0,110);
    triangle(30,86,54,66,55,95);
    triangle(63,61,81,36,90,65);
    triangle(87,29,90,-10,112,15);
  }
  // 밤 배경
  if (mouseIsPressed) {
    fill('#f2cc35');
    ellipse(525,60,100,100);
    fill('#000889');
    ellipse(550,30,100,100);
  }
  // 귀걸이1
  stroke('#dad9dc')
  strokeWeight(2)
  noFill()
  ellipse(234,208,60,60)
  noStroke()
  // 얼굴 & 귀
  fill('#f7e1c3')
  ellipse(270,140,80,150)
  ellipse(310,150,30,50)
  stroke(100)
  strokeWeight(1)
  line(318,143,313,153)
  line(315,148,320,150)
  noStroke()
  // 눈
  fill(0)
  arc(238,154,20,7,-PI,0)
  arc(278,154,23,7,-PI,0)
  strokeWeight(2)
  stroke(0)
  line(282,151,285,148)
  line(288,152,291,150)
  line(230,153,225,150)
  line(234,151,231,147)
  noStroke()
  // 선글라스
  if (keyCode === RIGHT_ARROW) {
    isMovingLeft = false;
    isMovingRight = true;
  }
  if(isMovingRight === true && xPos < 220) {
    xPos = xPos + 10;
  }
  if (keyCode === LEFT_ARROW) {
    isMovingRight = false;
    isMovingLeft = true;
  }
  if (isMovingLeft === true && xPos > -80) {
    xPos = xPos - 10;
  }
  fill('#fdf4ed')
  quad(xPos+30,150,xPos+45,150,xPos+45,155,xPos+30,155);
  ellipse(xPos+6,143,10,10);
  ellipse(xPos,152,10,10);
  ellipse(xPos,162,10,10);
  ellipse(xPos+8,169,10,10);
  ellipse(xPos+20,170,10,10);
  ellipse(xPos+29,164,10,10);
  ellipse(xPos+30,153,10,10);
  ellipse(xPos+27,145,10,10);
  ellipse(xPos+17,140,10,10);
  ellipse(xPos+46,143,10,10);
  ellipse(xPos+40,152,10,10);
  ellipse(xPos+40,162,10,10);
  ellipse(xPos+48,169,10,10);
  ellipse(xPos+59,170,10,10);
  ellipse(xPos+69,164,10,10);
  ellipse(xPos+71,154,10,10);
  ellipse(xPos+67,145,10,10);
  ellipse(xPos+57,140,10,10);
  fill('#efb94f')
  ellipse(xPos+15,155,25,25);
  ellipse(xPos+57,155,25,25);
  // 코
  fill(0)
  triangle(254,166,256,168,250,164)
  // 입술
  fill('#872733')
  arc(262,180,15,7,-PI,0)
  arc(262,181,15,7,0,PI)
  // 셔츠
  fill('#81b4cd')
  triangle(261,278,311,400,183,400)
  triangle(306,278,356,400,228,400)
  fill('#a8cbdc')
  triangle(306,278,278,322,315,326)
  triangle(261,278,279,322,249,324)
  ellipse(278,349,5,5)
  ellipse(278,369,5,5)
  ellipse(278,389,5,5)
  // 반다나
  fill('#e2eef3')
  arc(270,124,76,120,PI,0)
  fill('#a2c8da')
  arc(309,124,60,60,PI,-HALF_PI-0.2)
  ellipse(272,120,5,5)
  ellipse(276,109,5,5)
  ellipse(283,99,5,5)
  ellipse(293,92,5,5)
  ellipse(235,113,5,5)
  ellipse(240,119,5,5)
  fill('#4185a5')
  ellipse(263,120,5,5)
  ellipse(266,109,5,5)
  ellipse(272,99,5,5)
  ellipse(280,90,5,5)
  ellipse(290,84,5,5)
  // 귀걸이2
  stroke('#dad9dc')
  strokeWeight(2)
  noFill()
  ellipse(314,198,60,60)
  noStroke()
}

function keyPressed() {
  if (key === 's') {
    saveGif('mySketch', 5);
  }
}