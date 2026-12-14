let ballX = 300;
let ballY = 300;
let ballSize = 55;
let score = 0;
let gameState = "L1";
let keyimg1;
let keyimg2;
let keyimg3;
let keyimg4;
let keyimg5;
let door;

let keys;
let randKeys;

async function setup() {
  createCanvas(600, 600);
  cursor(HAND);
  keyimg1 = await loadImage("key1.png");
  keyimg2 = await loadImage("key2.png");
  keyimg3 = await loadImage("key3.png");
  keyimg4 = await loadImage("key4.png");
  keyimg5 = await loadImage("key5.png");
  door = await loadImage("door.png");
  keys = [keyimg1, keyimg2, keyimg3, keyimg4, keyimg5];
  randKeys = random(keys)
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
  if (gameState == "WIN" ) {
    winScreen();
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
  if(score>=5){
// call level 2
// fill(random(255));
    gameState= "L2";
  }
  
  imageMode(CENTER);
  image(keyimg1, ballX, ballY, ballSize, ballSize);

  line(ballX, ballY, mouseX, mouseY);
  
} // end level one

function levelTwo(){
  background(134, 0, 0);
  text("Level 2", width/2, height-20);
  fill(255);
  stroke(255);
  let distToBall = dist(ballX, ballY, mouseX, mouseY);
  //imageMode(CENTER);
  //image(keyimg, ballX, ballY, ballSize, ballSize);
  if (distToBall < ballSize/2) {
    ballX = random(width);
    ballY = random(height);
    score = score +1;
    randKeys = random(keys)
  }

  imageMode(CENTER);
  image(randKeys, ballX, ballY, ballSize, ballSize);
  
   if (score >= 15) {
    gameState = "WIN";
  }
}

function winScreen (){
  background(75, 75, 75);
  text("You win!", width/2, height/7)
  fill(255);
  stroke(255);
  imageMode(CENTER);
  image(door, 300, 340)

}