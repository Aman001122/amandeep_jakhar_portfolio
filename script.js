gsap.registerPlugin(ScrollTrigger)

gsap.from(".hero-title",{y:120,opacity:0,duration:1.4})
gsap.from(".hero-sub",{y:60,opacity:0,duration:1,delay:0.3})

gsap.utils.toArray(".project-card").forEach(card=>{
gsap.from(card,{
opacity:0,
y:100,
duration:1,
scrollTrigger:{
trigger:card,
start:"top 85%"
}
})
})

const btn = document.getElementById("scrollTopBtn")

btn.addEventListener("click",()=>{
window.scrollTo({
top:0,
behavior:"smooth"
})
})


/* RANDOM FACTS ABOUT ME*/

const facts=[

"I love Volkswagen Polo",

"I am the biggest fan of F.R.I.E.N.D.S. and could watch it all day.",

"I have a knack for German cars and can spend hours discussing their engineering marvels.",

"My dream country is Germany for obvious reasons",

"Burger and Fries are my ultimate comfort food, and I can never say no to them.",

"I have a huge soft spot for street dogs and can't resist them.",

"I become childish whenever a Spiderman movie is on",

"I like trains more than flights😔😔",


]

const widget=document.getElementById("factWidget")
const box=document.getElementById("factBox")
const text=document.getElementById("factText")
const emoji=document.getElementById("factEmoji")
const label=document.getElementById("factLabel")

let active=false

function typeText(message){

text.textContent=""

let i=0

const typing=setInterval(()=>{

text.textContent += message[i]

i++

if(i >= message.length){
clearInterval(typing)
}

},30)

}

widget.addEventListener("click",()=>{

if(active) return

active=true

emoji.classList.add("magic")
emoji.classList.add("sparkle")

setTimeout(()=>{
emoji.classList.remove("magic")
emoji.classList.remove("sparkle")
},600)

const random=Math.floor(Math.random()*facts.length)

box.classList.add("show")

typeText(facts[random])

emoji.style.opacity="0"
label.style.opacity="0"

setTimeout(()=>{
box.classList.remove("show")
},6000)

setTimeout(()=>{
emoji.style.opacity="1"
active=false
},6600)

})





const puzzleQuestion = document.getElementById("puzzleQuestion")
const puzzleInput = document.getElementById("puzzleInput")
const puzzleButton = document.getElementById("puzzleBtn")

let puzzleAnswer

function generatePuzzle(){

let a = Math.floor(Math.random()*10)+1
let b = Math.floor(Math.random()*10)+1

const operations = ["+","-","*"]
const op = operations[Math.floor(Math.random()*operations.length)]

if(op === "+"){
puzzleAnswer = a + b
}

if(op === "-"){

if(a < b){
[a,b] = [b,a]
}

puzzleAnswer = a - b

}

if(op === "*"){
puzzleAnswer = a * b
}

puzzleQuestion.innerText = `What is ${a} ${op} ${b} ?`

}

generatePuzzle()

puzzleButton.addEventListener("click",()=>{

const userAnswer = Number(puzzleInput.value)

if(userAnswer === puzzleAnswer){

const rick = document.getElementById("rickroll")
const rickFrame = document.getElementById("rickFrame")

rick.style.display = "block"

rickFrame.src =
"https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&mute=1&controls=0"

}else{

alert("Wrong answer 😏")

}

})










