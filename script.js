const startDate = new Date("2023-06-15T00:00:00");

function updateCounter(){

const now = new Date();

let years =
now.getFullYear() -
startDate.getFullYear();

let months =
now.getMonth() -
startDate.getMonth();

let days =
now.getDate() -
startDate.getDate();

if(days < 0){
months--;
days += 30;
}

if(months < 0){
years--;
months += 12;
}

const diff = now - startDate;

const hours =
Math.floor(
diff / (1000 * 60 * 60)
);

document.getElementById("years").innerText = years;
document.getElementById("months").innerText = months;
document.getElementById("days").innerText = days;
document.getElementById("hours").innerText = hours;

const totalDays =
Math.floor(
diff / (1000 * 60 * 60 * 24)
);

document.getElementById("totalDays").innerText =
totalDays.toLocaleString("pt-BR");
}

updateCounter();

setInterval(
updateCounter,
1000
);

const letter = `

Oi meu momor,

Existem pessoas que passam pela nossa vida
e deixam lembranças.

Mas você não deixou apenas lembranças.

Você se tornou parte de tudo o que eu sou.

Desde 15 de junho de 2023,
meus dias ganharam mais cor,
mais significado
e mais felicidade.

Você esteve presente
nos meus melhores momentos,
nas minhas maiores risadas
e até nos dias em que eu só precisava
de alguém para segurar minha mão.

Mesmo depois de todo esse tempo,
eu continuo olhando para você
com o mesmo brilho nos olhos.

Se eu pudesse voltar no tempo,
escolheria você novamente.

Se pudesse reescrever minha história,
escolheria você novamente.

E se existirem outras vidas,
eu passaria cada uma delas
procurando por você.

Porque amar você
foi a coisa mais bonita
que já me aconteceu.

Você é meu lugar favorito.

Meu abraço preferido.

Meu lar.

Eu te amo MUITO, com amor Kau.

 💚

Com amor,

Kauany ❤️
`;

let i = 0;

function typeWriter(){

if(i < letter.length){

document.getElementById(
"typed-text"
).innerHTML += letter.charAt(i);

i++;

setTimeout(
typeWriter,
40
);

}

}

setTimeout(
typeWriter,
1500
);

function createParticle(){

const particle =
document.createElement("div");

particle.classList.add(
"particle"
);

const symbols = [
"💚",
"✨",
"🍀",
"❤️"
];

particle.innerHTML =
symbols[
Math.floor(
Math.random() *
symbols.length
)
];

particle.style.left =
Math.random() * 100 + "vw";

particle.style.fontSize =
(Math.random() * 20 + 15) + "px";

particle.style.animationDuration =
(Math.random() * 6 + 6) + "s";

document
.getElementById("particles")
.appendChild(particle);

setTimeout(() => {

particle.remove();

}, 12000);

}

setInterval(
createParticle,
500
);

const observer =
new IntersectionObserver(
(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.animate(

[
{
opacity:0,
transform:"translateY(50px)"
},
{
opacity:1,
transform:"translateY(0)"
}
],

{
duration:1000,
fill:"forwards"
}

);

}

});

},
{
threshold:0.2
}
);

document
.querySelectorAll(".screen")
.forEach(section=>{

observer.observe(section);

});
const slider =
document.querySelector(".slider");

const slides =
document.querySelector(".slides");

let current = 0;

const total =
slides.children.length;

let startX = 0;

slider.addEventListener(
"touchstart",
(e)=>{

startX =
e.touches[0].clientX;

}
);

slider.addEventListener(
"touchend",
(e)=>{

const endX =
e.changedTouches[0].clientX;

const diff =
startX - endX;

if(diff > 50){

current++;

if(current >= total){

current = total - 1;

}

}

if(diff < -50){

current--;

if(current < 0){

current = 0;

}

}

slides.style.transform =
`translateX(-${current * 100}%)`;

}
);