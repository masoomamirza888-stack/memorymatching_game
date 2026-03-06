$(document).ready(function(){

let symbols = ["🍎","🍌","🍇","🍒","🥝","🍉","🍍","🍑"];

let cards = symbols.concat(symbols);

cards.sort(function(){
return 0.5 - Math.random();
});

let firstCard = null;
let secondCard = null;

let lock = false;

let moves = 0;

let matched = 0;

let timer = 0;

let timerRunning = false;

let timerInterval;


// create cards
for(let i=0;i<cards.length;i++){

let card = $("<div class='card'></div>");

card.attr("data-symbol",cards[i]);

$("#gameBoard").append(card);

}


// card click
$(".card").click(function(){

if(lock) return;

if($(this).hasClass("flipped")) return;

if(!timerRunning){

startTimer();

timerRunning = true;

}

$(this).addClass("flipped");

$(this).text($(this).attr("data-symbol"));

if(firstCard == null){

firstCard = $(this);

return;

}

secondCard = $(this);

moves++;

$("#moves").text(moves);

checkMatch();

});


function checkMatch(){

let s1 = firstCard.attr("data-symbol");

let s2 = secondCard.attr("data-symbol");

if(s1 === s2){

$("#matchSound")[0].play();

matched++;

firstCard = null;

secondCard = null;

if(matched === symbols.length){

$("#winMessage").show();

clearInterval(timerInterval);

}

}

else{

lock = true;

$("#wrongSound")[0].play();

setTimeout(function(){

firstCard.removeClass("flipped").text("");

secondCard.removeClass("flipped").text("");

firstCard = null;

secondCard = null;

lock = false;

},1000);

}

}


function startTimer(){

timerInterval = setInterval(function(){

timer++;

$("#timer").text(timer);

},1000);

}

});

