const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const card = document.getElementById("card");
const song = document.getElementById("song");

//NO BUTTONS RUNS AWAY


function moveNoButton() {
  const cardRect = card.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();
  
  //Max movement inside card
  const maxX = cardRect.width - btnRect.width - 20;
  const maxY = cardRect.height - btnRect.height - 20;

  let x = Math.random() * maxX;
  let y = Math.random() * maxY;

  //Prevent negative values
  x = Math.max(10, x);
  y = Math.max(10, y);

  noBtn.style.position = "absolute";
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
}
//Desktop (hover)
noBtn.addEventListener("mouseenter", moveNoButton );
//Mobile touch
noBtn.addEventListener("touchstart", (e) => {
  e.preventDefault(); //Stop click 
  moveNoButton()
 });
//Extra safety (Click)
noBtn.addEventListener("click", (e) => {
  e.preventDefault();
  moveNoButton();
});

//FLOATING HEARTS
function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";

  const hearts = ["❤️", "❤️", "💘", "💕"];
  heart.innerText = hearts[Math.floor(Math.random() * hearts.length)];

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = (Math.random() * 3 + 4) + "s";

  document.body.appendChild(heart);

 //REMOVE AFTER ANIMATION
  setTimeout( () => {
    heart.remove();
  }, 7000);
}

//WHEN YES IS CLICKED
let heartInterval; 

yesBtn.addEventListener("click", () => {
  //play music
  song.play();

//change card message
  card.innerHTML = `
  <h1>Yayy!!! ❤️🎉</h1>

  <p>
  You just made my heart so happy 😍 Thank you for saying yes 💕
  </p>

  <p>I can't wait to make memories with you, Happy valentine day❤️
  </p>
  `;
 //start hearys (only once)
 if(!heartInterval) {
  heartInterval = setInterval(createHeart, 400);
 }

   //stop song after 40 seconds
   setTimeout(() => {
    song.pause();
    song.currentTime = 0;
   }, 40000); //40,000ms = 40s

});
