const images = document.querySelectorAll(".image");
const preview = document.getElementById("preview");
const lightbox = document.querySelector(".lightbox");
const closeBtn = document.getElementById("close");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
const downloadBtn = document.getElementById("download");
const search = document.getElementById("search");
const filterBtns = document.querySelectorAll(".filter-btn");
const themeBtn = document.getElementById("theme-btn");

let currentIndex = 0;

// Open Lightbox
images.forEach((img, index) => {
    img.addEventListener("click", () => {
        currentIndex = index;
        preview.src = img.querySelector("img").src;
        lightbox.style.display = "flex";
    });
});

// Close Lightbox
closeBtn.onclick = () => {
    lightbox.style.display = "none";
};

// Next Image
nextBtn.onclick = () => {
    currentIndex = (currentIndex + 1) % images.length;
    preview.src = images[currentIndex].querySelector("img").src;
};

// Previous Image
prevBtn.onclick = () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    preview.src = images[currentIndex].querySelector("img").src;
};

// Download Image
downloadBtn.onclick = () => {
    const a = document.createElement("a");
    a.href = preview.src;
    a.download = "image";
    a.click();
};

// Search Images
search.addEventListener("keyup", () => {
    let value = search.value.toLowerCase();

    images.forEach((image) => {
        let category = image.className.toLowerCase();

        if (category.includes(value) || value === "") {
            image.style.display = "block";
        } else {
            image.style.display = "none";
        }
    });
});

// Filter Buttons
filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {

        document.querySelector(".active").classList.remove("active");
        btn.classList.add("active");

        let filter = btn.dataset.filter;

        images.forEach((image) => {

            if (filter === "all") {
                image.style.display = "block";
            }
            else if (image.classList.contains(filter)) {
                image.style.display = "block";
            }
            else {
                image.style.display = "none";
            }

        });

    });
});

// Dark / Light Mode
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    } else {
        themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }
});

// Keyboard Controls
document.addEventListener("keydown", (e) => {

    if (lightbox.style.display === "flex") {

        if (e.key === "ArrowRight") {
            nextBtn.click();
        }

        if (e.key === "ArrowLeft") {
            prevBtn.click();
        }

        if (e.key === "Escape") {
            lightbox.style.display = "none";
        }
    }

});