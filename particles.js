particlesJS("particles-js", {

particles: {

number: {
value: 80,
density: {
enable: true,
value_area: 900
}
},

color: {
value: ["#6366f1","#8b5cf6","#22c55e","#38bdf8"]
},

shape: {
type: "circle"
},

opacity: {
value: 0.6,
random: true,
anim: {
enable: true,
speed: 0.5,
opacity_min: 0.2,
sync: false
}
},

size: {
value: 4,
random: true
},

line_linked: {
enable: false
},

move: {
enable: true,
speed: 1.2,
direction: "none",
random: true,
straight: false,
out_mode: "out",
bounce: false
}

},

interactivity: {

detect_on: "canvas",

events: {

onhover: {
enable: true,
mode: "repulse"
},

onclick: {
enable: true,
mode: "push"
},

resize: true

},

modes: {

repulse: {
distance: 120,
duration: 0.4
},

push: {
particles_nb: 4
}

}

},

retina_detect: true

});