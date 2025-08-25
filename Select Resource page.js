// Function to open the modal and display relevant information
function openModal(resource) {
    var modal = document.getElementById("myModal");
    var title = document.getElementById("modal-title");
    var text = document.getElementById("modal-text");
    var continueBtn = document.getElementById("continue-btn");

    // Set the title and text depending on the resource type
    if (resource === 'videos') {
        title.textContent = "Explore Videos";
        text.textContent = "Watch tutorials on various programming languages, covering basic to advanced concepts.";
        continueBtn.onclick = function() {
            window.location.href = "file:///D:/Mini%20Project%20files/Videos%20page.html"; // Redirect to videos page
        };
    } else if (resource === 'text') {
        title.textContent = "Text Information";
        text.textContent = "Read step-by-step written tutorials and guides, offering a more detailed explanation of concepts.";
        continueBtn.onclick = function() {
            window.location.href = "file:///D:/Mini%20Project%20files/Text%20info%20page.html"; // Redirect to text info page
        };
    }

    // Show the modal
    modal.style.display = "block";
}

// Function to close the modal
function closeModal() {
    document.getElementById("myModal").style.display = "none";
}

// Close the modal if the user clicks outside of it
window.onclick = function(event) {
    if (event.target == document.getElementById("myModal")) {
        closeModal();
    }
}