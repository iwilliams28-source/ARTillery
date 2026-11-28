

const images = [
  "neighborhood1.png",
  "zombiehand.png",
  "donut2.JPG",
  "donut1.JPG",
  "unnamed.png",
  "humanface1.JPG",
  "humanface2.JPG",
  "humanface3.JPG",
  "humanface4.JPG",
  "neighborhood2.png"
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
if (mainImage && thumbnails && counter) {
images.forEach((src, i) => {
  const thumb = document.createElement("img");
  thumb.src = src;
  thumb.alt = `Artwork ${i + 1}`;
  thumb.onclick = () => showSlide(i);
  thumbnails.appendChild(thumb);
});

showSlide(0);


let autoplay = setInterval(() => moveSlide(1), 5000);


document.querySelector(".carousel").addEventListener("mouseenter", () => {
  clearInterval(autoplay);
});

document.querySelector(".carousel").addEventListener("mouseleave", () => {
  autoplay = setInterval(() => moveSlide(1), 5000);
});
}
const sign = document.getElementById("artistSign");

if (sign) {
  sign.style.opacity ="1";
}
const artwork = document.getElementById("artwork"); 


artwork.addEventListener("click", function() {
  this.classList.toggle("zoomed");
});