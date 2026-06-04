function setup() {
  createCanvas(600, 400);
}

function draw() {
  background('#fffccb');
  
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
  fill('#fffccb')
  ellipse(136,199,300,300)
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