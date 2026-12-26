const images = [
  {
    src: "../assets/img/foto1.jpeg",
    caption: "Pertemuan kita yang indah",
  },
  {
    src: "../assets/img/foto2.jpeg",
    caption: "Momen yang tidak terlupakan",
  },
  {
    src: "../assets/img/foto3.jpeg",
    caption: "Selalu bahagia bersamamu",
  },
  {
    src: "../assets/img/foto4.jpeg",
    caption: "Kenangan terindah kita",
  },
];

const params = new URLSearchParams(window.location.search);
const initialParam = parseInt(params.get("foto"), 10);
let currentIndex =
  !isNaN(initialParam) && initialParam >= 0 && initialParam < images.length
    ? initialParam
    : 0;
let autoTimer = null;

const image = document.getElementById("galleryImage");
const caption = document.getElementById("caption");
const counter = document.getElementById("photoCounter");
const dotsWrap = document.getElementById("slideDots");
const thumbStrip = document.getElementById("thumbStrip");

// Render pagination dots & thumbnail strip
images.forEach((item, idx) => {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.className = "slide-dot" + (idx === currentIndex ? " active" : "");
  dot.setAttribute("aria-label", `Foto ${idx + 1}`);
  dot.addEventListener("click", () => {
    currentIndex = idx;
    showImage();
    resetAutoSlide();
  });
  dotsWrap.appendChild(dot);

  if (thumbStrip) {
    const thumb = document.createElement("button");
    thumb.type = "button";
    thumb.className = "thumb-btn" + (idx === currentIndex ? " active" : "");
    thumb.setAttribute("aria-label", `Pilih foto ${idx + 1}`);
    thumb.innerHTML = `<img src="${item.src}" alt="Thumbnail ${idx + 1}" />`;
    thumb.addEventListener("click", () => {
      currentIndex = idx;
      showImage();
      resetAutoSlide();
    });
    thumbStrip.appendChild(thumb);
  }
});

function updateActiveControls() {
  const dots = dotsWrap.querySelectorAll(".slide-dot");
  dots.forEach((d, i) => d.classList.toggle("active", i === currentIndex));
  if (thumbStrip) {
    const thumbs = thumbStrip.querySelectorAll(".thumb-btn");
    thumbs.forEach((t, i) => t.classList.toggle("active", i === currentIndex));
  }
}

function showImage() {
  image.classList.add("fade-out");
  caption.style.opacity = "0";

  setTimeout(() => {
    image.src = images[currentIndex].src;
    caption.textContent = images[currentIndex].caption;
    if (counter) {
      counter.textContent = `${currentIndex + 1} / ${images.length}`;
    }
    updateActiveControls();
    image.classList.remove("fade-out");
    caption.style.opacity = "1";
  }, 220);
}

function nextImage() {
  currentIndex = (currentIndex + 1) % images.length;
  showImage();
  resetAutoSlide();
}

function prevImage() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  showImage();
  resetAutoSlide();
}

function resetAutoSlide() {
  if (autoTimer) clearInterval(autoTimer);
  autoTimer = setInterval(() => {
    currentIndex = (currentIndex + 1) % images.length;
    showImage();
  }, 4500);
}

// Initialize cleanly
image.src = images[currentIndex].src;
caption.textContent = images[currentIndex].caption;
if (counter) counter.textContent = `${currentIndex + 1} / ${images.length}`;
updateActiveControls();
resetAutoSlide();
