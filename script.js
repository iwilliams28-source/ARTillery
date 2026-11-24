const button = document.querySelector('button');
const message = document.querySelector('#message');

function changemessage() {
    message. textcontent = "YOU DID IT!"; 
    message.style.color = "gray";
}

button.addEventListener("click", changemessage)

 //<link rel="stylesheet" href="style.css"> 

button.addEventListener("click", function () {
    message.textContent = "welcome to the gallery!";
    message.style.color = "green";
}); 

const images = [
  "Screenshot 2026-11-06 125300.png",
  "Screenshot 2026-11-06 125206.png",
  "Screenshot 2026-11-06 125240.png",
  "Screenshot 2026-11-06 125127.png",
  "unnamed.png",
  "IMG_1135.JPG",
  "IMG_1137.JPG",
  "IMG_1138.JPG",
  "IMG_1139.JPG",
  "IMG_1136.JPG"
];

let current = 0;

const mainImage = document.getElementById("mainImage");
const thumbnails = document.getElementById("thumbnails");
const counter = document.getElementById("counter");

function showSlide(index) {
  current = (index + images.length) % images.length;
  mainImage.src = images[current];
  mainImage.alt = `Artwork ${current + 1}`;
  counter.textContent = `${current + 1} / ${images.length}`;

  document.querySelectorAll(".thumbnails img").forEach((img, i) => {
    img.classList.toggle("active", i === current);
  });
}

function moveSlide(direction) {
  showSlide(current + direction);
}

images.forEach((src, i) => {
  const thumb = document.createElement("img");
  thumb.src = src;
  thumb.alt = `Artwork ${i + 1}`;
  thumb.onclick = () => showSlide(i);
  thumbnails.appendChild(thumb);
});

showSlide(0);

// Automatic slideshow
let autoplay = setInterval(() => moveSlide(1), 5000);

// Pause when hovering
document.querySelector(".carousel").addEventListener("mouseenter", () => {
  clearInterval(autoplay);
});

document.querySelector(".carousel").addEventListener("mouseleave", () => {
  autoplay = setInterval(() => moveSlide(1), 5000);
});
// I'm an artist/ 
const sign = document.getElementById("artistSign");

setInterval(() => {
  sign.style.opacity = Math.random() > 0.3 ? "1" : "0.15";
}, 150);
// zoom viewer
const artwork = document.getElementById("artwork");

artwork.addEventListener("click", function() {
  this.classList.toggle("zoomed");
});