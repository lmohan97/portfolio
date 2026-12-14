var img;
var img2;
var initials = 'LM'; // your initials
var choice = '1'; // starting choice, so it is not empty
var screenbg = 250; // off white background
var lastscreenshot = 61; // last screenshot never taken

function preload() {
// preload() runs once, it may make you wait
//  img = loadImage('cat.jpg');  // cat.jpg needs to be next to this .js file
// you can link to an image on your github account
  img = loadImage('https://dma-git.github.io/images/74.png');
  img2 = loadImage('mbaku_screenshot.png');
}

function setup() {
createCanvas(700, 700);  // canvas size
background(screenbg);   // use our background screen color

}

function draw() {
  if (keyIsPressed) {
    choice = key; // set choice to the key that was pressed
    clear_print(); // check to see if it is clear screen or save image
  }
  if (mouseIsPressed){
    newkeyChoice(choice);  // if the mouse is pressed call newkeyChoice
  }
}

function newkeyChoice(toolChoice) { //toolchoice is the key that was pressed
  // the key mapping if statements that you can change to do anything you want.
  // just make sure each key option has the a stroke or fill and then what type of 
  // graphic function

 if (toolChoice == '1' ) {  // first tool
    strokeWeight(1);
    line(mouseX, mouseY, pmouseX, pmouseY);
  } else if (toolChoice == '2') { // second tool
    strokeWeight(10);
    line(mouseX, mouseY, pmouseX, pmouseY);
    strokeWeight(1);
  } else if (toolChoice == '3') { // third tool
    stroke(300, 100, 0);
    strokeWeight(5);
    line(mouseX, mouseY, pmouseX, pmouseY);
  } else if (toolChoice == '4') {
    stroke(0, 0, 255);
    strokeWeight(5);
    line(mouseX, mouseY, pmouseX, pmouseY);
  } else if (key == '5') { // this tool calls a function
    stroke(0, 0, 0);
    strokeWeight(1);
    fill(47, 98, 198);
    rect(mouseX, mouseY, 20, 100)
  } else if (toolChoice == '6') {
    stroke(200);
    strokeWeight(5);
    line(mouseX, mouseY, pmouseX, pmouseY);
  } else if (toolChoice == '7') {
    stroke(0, 0, 0);
    strokeWeight(1);
    fill(127, 53, 190);
    ellipse(mouseX, mouseY, 40, 20);
  } else if (toolChoice == '8') {
    stroke(0, 0, 0);
    strokeWeight(1);
    fill(300, 100, 0, 80);
    rect(mouseX, mouseY, 20, 20);
  } else if (toolChoice == '9') {
    fill(255, 234, 91);
    noStroke();
    circle(mouseX, mouseY, 40, 40);
    circle(mouseX + 18, mouseY + 13, 40, 40);
    circle(mouseX + 18, mouseY + 32, 40, 40);
    circle(mouseX, mouseY + 42, 40, 40);
    circle(mouseX - 18, mouseY + 32, 40, 40);
    circle(mouseX - 18, mouseY + 13, 40, 40);
    fill(92, 54, 6);
    circle(mouseX, mouseY + 21, 18, 18);
  } else if (toolChoice == '0') {
    stroke(0, 0);
    fill(random(255), random(255), random(255), random(255));
    rect(mouseX, mouseY, 50, 50);
  //} else if (toolChoice == 'g' || toolChoice == 'G') { // g places the image we pre-loaded
  //  image(img, mouseX, mouseY, 50, 50);
  } else if (toolChoice == 'm' || toolChoice == 'M') { // m places the image we pre-loaded
    image(img2, mouseX, mouseY, 60, 60);
  } else if (toolChoice == 'e' || toolChoice == 'E') {
    noStroke();
    fill(screenbg);
    circle(mouseX, mouseY, 30, 30);
  }
}
 
 
function testbox(r, g, b) {
// this is a test function that will show you how you can put your own functions into the sketch
  x = mouseX;
  y = mouseY;
  fill(r, g, b);
  rect(x-50, y-50, 100, 100);

}

function clear_print() {
// this will do one of two things, x clears the screen by resetting the background
// p calls the routine saveme, which saves a copy of the screen
  if (key == 'x' || key == 'X') {
    background(screenbg); // set the screen back to the background color
  } else if (key == 'p' || key == 'P') {
     saveme();  // call saveme which saves an image of the screen
  }
}

function saveme(){
    //this will save the name as the intials, date, time and a millis counting number.
    // it will always be larger in value then the last one.
  filename=initials+day() + hour() + minute() +second();
  if (second()!=lastscreenshot) { // don't take a screenshot if you just took one
    saveCanvas(filename, 'jpg');
    key="";
  }
  lastscreenshot=second(); // set this to the current second so no more than one per second
  
}