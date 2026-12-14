let ballX = 300;
let ballY = 300;
let ballSize = 55;
let score = 0;
let gameState = "L1";
let keyimg;


async function setup() {
  createCanvas(600, 600);
  cursor(HAND);
  keyimg = await loadImage("key.png");
  textAlign(CENTER);
  textSize(20);
} // end setup


function draw() {
  background(240);
  if (gameState=="L1"){
  levelOne();
  } 
  if (gameState=="L2"){
   levelTwo(); 
  }
  if (gameState=="L3"){
   levelThree(); 
  }
  
  text(("Score: " + score), width/2, 40);
  

} // end draw


function levelOne(){
  text("Level 1", width/2, height-20);
  let distToBall = dist(ballX, ballY, mouseX, mouseY);
  if (distToBall < ballSize/2) {
    ballX = random(width);
    ballY = random(height);
    score = score + 1;
  }
  if(score>10){
// call level 2
// fill(random(255));
    gameState= "L2";
  }
  
  imageMode(CENTER);
  image(keyimg, ballX, ballY, ballSize, ballSize);

  line(ballX, ballY, mouseX, mouseY);
  
} // end level one

function levelTwo(){
  background(200, 100, 0);
  text("Level 2", width/2, height-20);
  let distToBall = dist(ballX, ballY, mouseX, mouseY);
  imageMode(CENTER);
  image(keyimg, ballX, ballY, ballSize, ballSize);
  if (distToBall < ballSize/2) {
    ballX = random(width);
    ballY = random(height);
    score = score +1;
  }

  imageMode(CENTER);
  image(keyimg, ballX, ballY, ballSize, ballSize);
  
  if(score > 20){
// lvel 3
   gameState = "L3";

  }
  
//  line(ballx, bally, mouseX, mouseY);

} // end level two

function levelThree(){
    background(200, 100, 2000);
  text("Level 3", width/2, height-20);
  var distToBall = dist(ballX, ballY, mouseX, mouseY);
  if (distToBall < ballSize/2){
    ballX = random(width);
    ballY = random(height);
    ballSize = ballSize -1;
    score = score +1;

    imageMode(CENTER);
    image(keyimg, ballX, ballY, ballSize, ballSize);
  }
  if(score > 30){
// level 4
//   gameState = "L4";
   
  }
  
    imageMode(CENTER);
    image(keyimg, ballX, ballY, ballSize, ballSize);
} // end level three
