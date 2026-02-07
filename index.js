const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const card = document.getElementById("card");
const song = document.getElementById("song");

//NO BUTTONS RUNS AWAY


function moveNoButton() {
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 200 - 100;

  noBtn.style.transform = `traslate(${x}px, ${y}px)`;
}

noBtn.addEventListener("mouseover", moveNoButton );

noBtn.addEventListener("touchstart", moveNoButton);

//FLOATING HEARTS
function createHeart() {
  const heart = document.createElement("dive");
  heart.classNmae = "heart";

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