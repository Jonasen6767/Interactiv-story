console.log("JS Loaded");

const story = [

{
id: "intro",
image: "mirror.jpg",
text: "You find a strange mirror in the town square. It seems to show different futures.",
next: "futureChoice"
},

{
id: "futureChoice",
image: "two_futures.jpg",
text: "Your town is deciding its future.",
buttons: [
{text: "Support clean energy", next: "greenFuture"},
{text: "Keep fossil fuels", next: "darkFuture"}
]
},

{
id: "greenFuture",
image: "green_city.jpg",
text: "Your town chooses renewable energy. Wind turbines spin and the air becomes cleaner.",
ending: "good"
},

{
id: "darkFuture",
image: "polluted_city.jpg",
text: "Factories expand and smoke fills the sky. The town grows but the planet suffers.",
ending: "bad"
}

];

let currentScene = null;


const imageBox = document.getElementById("imageBox");
const textBox = document.getElementById("text");
const choicesBox = document.getElementById("choices");
const startBtn = document.getElementById("startBtn");


startBtn.onclick = function(){

document.getElementById("landing").classList.add("hidden");
document.getElementById("game").classList.remove("hidden");

showScene("intro");

};


function getScene(id){
return story.find(scene => scene.id === id);
}



function showScene(id){

const scene = getScene(id);
currentScene = scene;


imageBox.style.backgroundImage = "url(" + scene.image + ")";

textBox.innerText = scene.text;

choicesBox.innerHTML = "";



if(scene.buttons){

scene.buttons.forEach(choice => {

let btn = document.createElement("button");

btn.innerText = choice.text;

btn.onclick = function(){
showScene(choice.next);
};

choicesBox.appendChild(btn);

});

}


if(scene.next){

let nextBtn = document.createElement("button");

nextBtn.innerText = "NEXT";

nextBtn.onclick = function(){
showScene(scene.next);
};

choicesBox.appendChild(nextBtn);

}


if(scene.ending){

let endBtn = document.createElement("button");

endBtn.innerText = "Finish Story";

endBtn.onclick = function(){
showEnding(scene.ending);
};

choicesBox.appendChild(endBtn);

}

}


function showEnding(type){

const sceneBox = document.getElementById("scene");

if(type === "good"){

sceneBox.innerHTML = `
<h2>Your town chose a sustainable future.</h2>
<p>The planet begins to heal.</p>
<button onclick="location.reload()">Play Again</button>
`;

}

if(type === "bad"){

sceneBox.innerHTML = `
<h2>Your town chose pollution.</h2>
<p>The future becomes darker and the planet struggles.</p>
<button onclick="location.reload()">Try Again</button>
`;

}

}