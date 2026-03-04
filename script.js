/* =========================
   SECTION SWITCHING
========================= */

function showSection(id){

// hide all sections
document.querySelectorAll('.section').forEach(section=>{
section.classList.add('hidden');
});

// show selected section
const target = document.getElementById(id);
target.classList.remove('hidden');

// scroll to top smoothly
target.scrollIntoView({behavior:"smooth"});
}


/* =========================
   MODAL FUNCTION
========================= */

function openModal(title,img,text){

document.getElementById("modalTitle").innerText = title;
document.getElementById("modalImage").src = img;
document.getElementById("modalText").innerText = text;

document.getElementById("modal").style.display = "flex";
}

function closeModal(){
document.getElementById("modal").style.display = "none";
}


/* Close modal if clicked outside */
window.addEventListener("click", function(e){
const modal = document.getElementById("modal");
if(e.target === modal){
modal.style.display = "none";
}
});


/* =========================
   SEARCH + FILTER
========================= */

const searchInput = document.getElementById("searchInput");
const filterSelect = document.getElementById("filterSelect");
const noResult = document.getElementById("noResult");

if(searchInput && filterSelect){

searchInput.addEventListener("input", filterContent);
filterSelect.addEventListener("change", filterContent);

function filterContent(){

let search = searchInput.value.toLowerCase();
let filter = filterSelect.value;
let cards = document.querySelectorAll(".card");
let found = false;

cards.forEach(card=>{

let text = card.innerText.toLowerCase();
let match = text.includes(search);
let typeMatch = (filter === "all" || card.classList.contains(filter));

if(match && typeMatch){
card.style.display = "block";
found = true;
}else{
card.style.display = "none";
}

});

if(noResult){
noResult.classList.toggle("hidden", found);
}

}
}


/* =========================
   AUDIO CONTROL
   (ONLY ONE SONG PLAYS)
========================= */

const players = document.querySelectorAll("audio");

players.forEach(player => {

player.addEventListener("play", () => {

players.forEach(other => {
if(other !== player){
other.pause();
}
});

});

});