function startSurprise() {
  document.getElementById("opening").style.display = "none";
  document.getElementById("main").classList.remove("hidden");
}

const music = document.getElementById("bgm");

function toggleMusic() {
  if (music.paused) {
    music.play();
  } else {
    music.pause();
  }
}

// Add your photos here later
const photos = [
  "photos/1.jpg",
  "photos/2.jpg"
];

const gallery = document.getElementById("gallery");

photos.forEach(src => {
  const img = document.createElement("img");
  img.src = src;
  gallery.appendChild(img);
});