// Project Title
// Your Name(s)
// Date
//
// Extra for Experts:

// - describe what you did to take this project "above and beyond"
let Soul;
let soulX = 300
let soulY = 200
let Mold;
let xPos = 50;
let yPos = 50;
let ySpeed = 3;
let HP = 20;
function preload() {
  soundFormats('mp3')
  Soul = loadImage('soul.png')
  Mold = loadImage('Moldsmal.gif')
  mySound = loadSound('strongerMonsters.mp3')
}


function setup() {
  //This function get run once at the start of the program
  createCanvas(600, 400);
  background('black');
  // ellipseMode(CORNER);
  ellipseMode(CENTER);
  rectMode(CENTER);
  mySound.play()
  //Set the number of frames per second
  frameRate(30);
}


function draw() {
  text(HP, 300, 400)
  background('black')
  text(mouseX + "," + mouseY, 50, 50);
  image(Soul, soulX, soulY, 20, 20)
  image(Mold, 250, -30, 0)
  yPos += ySpeed;
  if (keyIsDown(LEFT_ARROW)) {
    soulX -= 5;
  }
  if (keyIsDown(RIGHT_ARROW)) {
    soulX += 5;
  }
  if (keyIsDown(UP_ARROW)) {
    soulY -= 5;
  }
  if (keyIsDown(DOWN_ARROW)) {
    soulY += 5;
  }

  rect(300, 200, 300, 150)
  fill('white')
  stroke('white')
  noFill()
  if (soulX < 150) {
    soulX = 150
  }
  if (soulX > 430) {
    soulX = 430
  }
  if (soulY < 125) {
    soulY = 125
  }
  if (soulY > 255) {
    soulY = 255
  }
  ellipse(xPos, yPos, 20, 20)

  if (yPos > 255) {
    yPos = 50
    xPos = random(150, 430)
  }

}
