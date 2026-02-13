const flower = document.getElementById("flower")
const Ybtn = document.getElementById("Ybtn")
const Nbtn = document.getElementById("Nbtn");
const popup = document.getElementById("noPopup");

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
  }, 400); //bloom speed
});

let scale = 1;

Ybtn.addEventListener("click", () => {
  title.textContent = "I love you <3";
  const song = document.getElementById("song");
  song.play();
  scale = 1;
  Ybtn.style.transform = "scale(1)";
});

function growYes() {
  scale += 0.5;
  Ybtn.style.transform = `scale(${scale})`;
}

Nbtn.addEventListener("click", () => {

  popup.style.opacity = 1;

  setTimeout(() => {
    popup.style.opacity = 0;
  }, 1000);
});

Nbtn.addEventListener("mouseover", growYes);
Nbtn.addEventListener("touchstart", growYes);
