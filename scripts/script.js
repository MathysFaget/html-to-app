console.log("Hello there !");


//chanjo titro
let h1 = document.querySelector('h1');
h1.innerText += " General Kenobi";

//otro colo del titro
h1.style.color = "darkviolet";


//secundo titro
let h2 = document.createElement('h2');
h2.innerText = "Welcome...to Jurrasic park";
h2.className = 'subtitle';

//placa el secundo titro
h1.after(h2);


//hora de la manana
let h3 = document.createElement('h3');
h3.innerText = new Date().toLocaleTimeString();

//placa la hora
h2.after(h3);

//hora que pasa
setInterval(() => {
    h3.innerText = new Date().toLocaleTimeString();
}, 1000);


//lista
const list = document.querySelector("ul");
const firstElement = list.firstElementChild;
console.log('suppression le premier élément de valeur <${firstElement.innerText}> de la liste');
firstElement.remove();

const newLi = document.createElement("Li");
newLi.innerText = "Item 3";
console.log("ajout d'un nouvel événement de valeur <${newLi.innerText}> à la liste");

