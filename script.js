```javascript
const galleryItems = document.querySelectorAll(".gallery-item");
const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("searchInput");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxCategory = document.getElementById("lightboxCategory");
const imageCounter = document.getElementById("imageCounter");
const closeBtn = document.getElementById("closeBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const noResults = document.getElementById("noResults");

let activeCategory = "all";
let visibleImages = [];
let currentIndex = 0;

function updateGallery() {
    const searchText = searchInput.value.toLowerCase().trim();

    galleryItems.forEach(item => {
        const category = item.dataset.category;
        const title = item.dataset.title.toLowerCase();

        const matchesCategory =
            activeCategory === "all" ||
            category === activeCategory;

        const matchesSearch = title.includes(searchText);

        if (matchesCategory && matchesSearch) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }
    });

    visibleImages = Array.from(galleryItems).filter(
        item => item.style.display !== "none"
    );

    noResults.hidden = visibleImages.length !== 0;
}

filterButtons.forEach(button => {
    button.addEventListener("click", function() {
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");
        activeCategory = this.dataset.category;

        updateGallery();
    });
});

searchInput.addEventListener("input", function() {
    updateGallery();
});

function openLightbox(index) {
    if (visibleImages.length === 0) return;

    currentIndex = index;
    showImage();

    lightbox.classList.add("show");
    document.body.style.overflow = "hidden";
}

function showImage() {
    const selectedItem = visibleImages[currentIndex];
    const image = selectedItem.querySelector("img");

    const title = selectedItem.dataset.title;
    const category = selectedItem.dataset.category;

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;

    lightboxTitle.textContent = title;

    lightboxCategory.textContent =
        category.charAt(0).toUpperCase() + category.slice(1);

    imageCounter.textContent =
        `${currentIndex + 1} / ${visibleImages.length}`;
}

galleryItems.forEach(item => {
    item.addEventListener("click", function() {
        const index = visibleImages.indexOf(this);

        if (index !== -1) {
            openLightbox(index);
        }
    });
});

function nextImage() {
    if (visibleImages.length === 0) return;

    currentIndex++;

    if (currentIndex >= visibleImages.length) {
        currentIndex = 0;
    }

    showImage();
}

function previousImage() {
    if (visibleImages.length === 0) return;

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = visibleImages.length - 1;
    }

    showImage();
}

nextBtn.addEventListener("click", nextImage);
prevBtn.addEventListener("click", previousImage);

function closeLightbox() {
    lightbox.classList.remove("show");
    document.body.style.overflow = "auto";
    lightboxImage.src = "";
}

closeBtn.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", function(event) {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener("keydown", function(event) {
    if (!lightbox.classList.contains("show")) return;

    if (event.key === "ArrowRight") {
        nextImage();
    }

    if (event.key === "ArrowLeft") {
        previousImage();
    }

    if (event.key === "Escape") {
        closeLightbox();
    }
});

updateGallery();
```