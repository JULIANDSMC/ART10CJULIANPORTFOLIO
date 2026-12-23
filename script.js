// Wait for the HTML document to fully load
document.addEventListener("DOMContentLoaded", function() {
    // 1. Create the modal (pop-up) elements dynamically
    const modal = document.createElement("div");
    modal.id = "imageModal";
    modal.innerHTML = `
        <span class="close-btn">&times;</span>
        <img class="modal-content" id="modalImage">
    `;
    document.body.appendChild(modal);

    // 2. Get the modal and its elements
    const modalDiv = document.getElementById("imageModal");
    const modalImg = document.getElementById("modalImage");
    const closeBtn = document.querySelector(".close-btn");

    // 3. Add click event to all images with the class "gallery-image"
    const images = document.querySelectorAll(".gallery-image");
    images.forEach(img => {
        img.addEventListener("click", function() {
            modalDiv.style.display = "flex";
            modalImg.src = this.src; // Set modal image to the clicked image
            modalImg.alt = this.alt;
        });
    });

    // 4. Close the modal when clicking the 'X' button
    closeBtn.addEventListener("click", function() {
        modalDiv.style.display = "none";
    });

    // 5. Close the modal when clicking anywhere outside the image
    modalDiv.addEventListener("click", function(event) {
        if (event.target === modalDiv) {
            modalDiv.style.display = "none";
        }
    });
});
