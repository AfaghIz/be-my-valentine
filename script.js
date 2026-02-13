const flower = document.getElementById("flower")
const Ybtn = document.getElementById("Ybtn")
const Nbtn = document.getElementById("Nbtn");

const frames = [
  "images/1.png",
  "images/2.png",
  "images/3.png",
  "images/4.png",
  "images/5.png",
  "images/6.png",
  "images/7.png",
  "images/8.png"
]

Ybtn.addEventListener("click", () => {
  let i = 0;

  const bloom = setInterval(() => {
    i++;
    if (i < frames.length) {
      flower.src = frames[i];
    } else {
      clearInterval(bloom);
    }
  }, 200); //bloom speed
});


function moveButton() {
  const rect = Nbtn.getBoundingClientRect();

  const maxX = window.innerWidth - rect.width;
  const maxY = window.innerHeight - rect.height;

  const newX = Math.random() * maxX;
  const newY = Math.random() * maxY;

  Nbtn.style.left = newX + "px";
  Nbtn.style.top = newY + "px";
}

Nbtn.addEventListener("mouseover", moveButton);
Nbtn.addEventListener("touchstart", moveButton);