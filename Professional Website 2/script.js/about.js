/* 
// about.js
document.addEventListener("DOMContentLoaded", () => {
  const photos = document.querySelectorAll(".photos img");
  const paragraphs = document.querySelectorAll("p");
  const body = document.body;

  // 1️⃣ Smooth fade-in effect for paragraphs when scrolling
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.2 });

  paragraphs.forEach(p => {
    p.classList.add("hidden");
    observer.observe(p);
  });

  // 2️⃣ Click on photos to enlarge (lightbox effect)
  photos.forEach(photo => {
    photo.style.cursor = "pointer";
    photo.addEventListener("click", () => {
      openLightbox(photo.src, photo.alt);
    });
  });

  // 3️⃣ Function to create a simple lightbox overlay
  function openLightbox(src, alt) {
    const overlay = document.createElement("div");
    overlay.className = "lightbox-overlay";

    const img = document.createElement("img");
    img.src = src;
    img.alt = alt;
    img.className = "lightbox-img";

    const caption = document.createElement("p");
    caption.textContent = alt;
    caption.className = "lightbox-caption";

    overlay.appendChild(img);
    overlay.appendChild(caption);
    body.appendChild(overlay);

    // Close overlay on click
    overlay.addEventListener("click", () => overlay.remove());
  }

  // 4️⃣ Add a “Back to Top” button dynamically
  const backToTop = document.createElement("button");
  backToTop.innerText = "⬆ Back to Top";
  backToTop.id = "backToTopBtn";
  body.appendChild(backToTop);

  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      backToTop.style.display = "block";
    } else {
      backToTop.style.display = "none";
    }
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
*/ 