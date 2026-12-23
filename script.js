(function () {
  const triggers = document.querySelectorAll(".artwork-trigger");
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxVideo = document.getElementById("lightbox-video");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxDescription = document.getElementById("lightbox-description");
  const closeButton = document.getElementById("lightbox-close");

  let lastFocusedElement = null;

  function openLightbox(trigger) {
    lastFocusedElement = trigger;

    const fullSrc = trigger.getAttribute("data-full-src");
    const mediaType = trigger.getAttribute("data-media-type") || "image";
    const title = trigger.getAttribute("data-title") || "";
    const description = trigger.getAttribute("data-description") || "";
    const cardImg = trigger.querySelector("img");
    const altText = cardImg ? cardImg.getAttribute("alt") || title : title;

    lightboxImage.hidden = mediaType !== "image";
    lightboxVideo.hidden = mediaType !== "video";

    if (mediaType === "video") {
      lightboxVideo.src = fullSrc;
      lightboxVideo.play().catch(() => {});
    } else {
      lightboxImage.src = fullSrc;
      lightboxImage.alt = altText;
    }

    lightboxTitle.textContent = title;
    lightboxDescription.textContent = description;

    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    closeButton.focus();
  }

  function closeLightbox() {
    if (lightbox.hidden) {
      return;
    }

    lightbox.hidden = true;
    lightboxVideo.pause();
    lightboxVideo.removeAttribute("src");
    lightboxVideo.load();
    lightboxImage.src = "";
    lightboxImage.alt = "";
    document.body.style.overflow = "";

    if (lastFocusedElement) {
      lastFocusedElement.focus();
      lastFocusedElement = null;
    }
  }

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => openLightbox(trigger));
  });

  closeButton.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", (event) => {
    if (event.target && event.target.getAttribute("data-close") === "true") {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !lightbox.hidden) {
      closeLightbox();
    }
  });
})();
