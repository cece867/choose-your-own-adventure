const prompt = require('prompt-sync')();
const username = prompt('What is your name? ');
console.log(`Your name is ${username}`);
 

const player = { lives: 2 }; // you start with 2 lives
const inventory = ['bale of hay', 'horse', 'bicycle', 'kayack', 'produce'];
player.lives -= 1; // you lose a life when you make a wrong choice
console.log(`You have ${player.lives} lives left.`); //game keeps track of your lives 



// the adventure begins at a Farmhouse. you have to cross the mountain. 
let choice1 = prompt('Do you hike the wooden path', 'ride your horse', 'take your bike?')

if (choice1 === "horse") {
  player.transport = "horse";

} else if (choice1 === "bike") {
  player.transport = "bike";
  
} else if(choice1 === "hike") {
  player.transport = "hike";
  
}
console.log(`You chose to ${player.transport}`);

// you can choose to follow a wooden path to hike up the mountain and across 
// the top to get to the stream, or you can choose to ride your horse or 
// your bicycle.
let choice2 = prompt('At the stream, do you walk along it, swim down it, or kayak down it?')

if (choice2 === "kayak") {
  // player loses as the kayak is not stable travel on a rocky rapid stream and if they do make it down the stream 
  // they lose their horse or bike if they had one and cannot get back up the stream in the kayak to transport the hay back.
  
    player.lives = -1; // you lose a life when you make a wrong choice
  
} else if (choice2 === 'walk horse')
    
    player.transport = 'walk horse' 
   // if you walk the horse or bike down the hill you will have a way to transport the goods back to the farm but if you walk 
   // alone you will need to figure out how to transport the hay back on your own.

else if (choice2 === 'ride horse'); //you can chose to ride or walk the horse down the hill
      player.transport = 'ride horse'; //the hill is steep and riding may be risky

else if (choice2 === 'bike down hill'); //you can chose to ride or walk the bike down the hill
      player.transport = 'bike down hill';//the hill is steep and riding may be risky
// once at the stream you can chose to walk along side it,  or ride your horse along side it or try 
// to kayack down it. the stream goes down hill for about 2 miles and is very rocky and rapid 
// then levels off at the top of a paved steep hill.

// you need to get to the bottom of the hill and cross a busy road to get to 
// the market. 

// you can chose to walk down the steep hill, ride your horse or bicycle only 
// if you still have the horse or bicycle with you and you didnt kayack down the 
// stream.

// the paved road on the hill ends at a busy road which you will need to cross.

// you can choose to take your chances and run, bike or horseback ride across the road, 
// or you can follow the road, in the opposite direction of the Market 
// until you come to a bridge, making your crossing safe.
let choice3 = prompt("At the steep hill, do you walk, ride your horse, or ride your bike?")

if (choice3 === 'ride horse across busy road') 
    player.lives = 0; // you lose a life when you make a wrong choice 
 {
 
} else if (choice3 === "bike");
    player.transport === "bike"; // you can only bike if you still have your bike with you{
  
} else if (choice3 === "walk") {
  
} else if (choice3 === "follow road to bridge") {
  player.transport === "follow road to bridge";
}

// once you arrive at the market, you need to gather items for dinner 
// and a bale of hay. you will need to transport these back to the farm, 
// using either the horse, bike, or on foot. you will need to chose 
// how to get the bale of hay back. either drag it behind you on the bike, 
// tie it to the saddle on the horse, which means you will need to walk 
// along side the horse or carry it on your back or on a make shift sled. 
// \you will have to make the same choses to get back to the farm. 
// if you drop or loose the bale of hay, you lose, if you get hit by traffic,
//  you lose. if you kayack down the stream and the kayack tips over, you lose. 
//  if you drop any of your produce on the way back, you lose.





