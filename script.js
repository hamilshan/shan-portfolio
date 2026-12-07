
window.addEventListener("load",()=>{

setTimeout(()=>{

document.getElementById("loader").style.opacity="0";

setTimeout(()=>{
document.getElementById("loader").style.display="none";
},800);

},1200);

});

const glow=document.querySelector(".cursor-glow");

document.addEventListener("mousemove",e=>{
glow.style.left=e.clientX+"px";
glow.style.top=e.clientY+"px";
});

const words=[
"MERN Developer",
"Frontend Enthusiast",
"Backend Explorer",
"UI Lover"
];

let word=0;
let char=0;
let deleting=false;

const typing=document.getElementById("typing");

function type(){

let text=words[word];

if(!deleting){
typing.textContent=text.slice(0,++char);

if(char===text.length){
deleting=true;
setTimeout(type,1200);
return;
}
}else{
typing.textContent=text.slice(0,--char);

if(char===0){
deleting=false;
word=(word+1)%words.length;
}
}

setTimeout(type,deleting?50:100);

}

type();

const reveals=document.querySelectorAll(".reveal");

function reveal(){

reveals.forEach(section=>{

const top=section.getBoundingClientRect().top;

if(top<window.innerHeight-100){

section.classList.add("active");

}

});

}

window.addEventListener("scroll",reveal);

reveal();

const code=`const shan = {
role: "Software Engineer",
passion: "Building Digital Experiences",
status: "Always Learning"
};`;

let i=0;

function codeType(){

if(i<code.length){

document.getElementById("codeTyping").textContent+=code.charAt(i);

i++;

setTimeout(codeType,25);

}

}

codeType();