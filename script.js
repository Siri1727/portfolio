const text =
[
"Software Developer Learner",
"Java Programmer",
"Problem Solver"
];


let i=0;
let j=0;


let typing =
document.getElementById("typing");


function type(){


if(j < text[i].length){

typing.innerHTML += text[i][j];
j++;

setTimeout(type,100);

}

else{

setTimeout(remove,1000);

}

}



function remove(){

if(j>0){

typing.innerHTML =
text[i].substring(0,j-1);

j--;

setTimeout(remove,50);

}

else{

i=(i+1)%text.length;

setTimeout(type,500);

}

}


type();





const cards =
document.querySelectorAll(".glass,.box,.project-card");


window.addEventListener("scroll",()=>{


cards.forEach(card=>{


let pos =
card.getBoundingClientRect().top;


if(pos < window.innerHeight-100){

card.style.opacity=1;
card.style.transform="translateY(0)";

}


});


});