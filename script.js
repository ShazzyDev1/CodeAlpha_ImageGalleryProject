const galleryItems = document.querySelectorAll(".gallery-item");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const captionText = document.getElementById("caption");
const closeBtn = document.querySelector(".close");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

let currentIndex = 0;

// Open Lightbox
galleryItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    lightbox.style.display = "block";
    lightboxImg.src = item.querySelector("img").src;
    captionText.innerHTML = item.querySelector("img").alt;
    currentIndex = index;
  });
});

// Close Lightbox
closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

// Navigation
function showImage(index) {
  const items = Array.from(galleryItems).filter(i => i.style.display !== "none");
  if (index >= items.length) index = 0;
  if (index < 0) index = items.length - 1;
  lightboxImg.src = items[index].querySelector("img").src;
  captionText.innerHTML = items[index].querySelector("img").alt;
  currentIndex = index;
}

nextBtn.addEventListener("click", () => showImage(currentIndex + 1));
prevBtn.addEventListener("click", () => showImage(currentIndex - 1));

// Search filter
searchInput.addEventListener("keyup", () => {
  const search = searchInput.value.toLowerCase();
  galleryItems.forEach(item => {
    const name = item.dataset.name.toLowerCase();
    item.style.display = name.includes(search) ? "block" : "none";
  });
});

// Category filter
categoryFilter.addEventListener("change", () => {
  const category = categoryFilter.value;
  galleryItems.forEach(item => {
    item.style.display = (category === "all" || item.dataset.category === category) ? "block" : "none";
  });
});
