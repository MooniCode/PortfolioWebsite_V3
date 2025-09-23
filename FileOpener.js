
function openPDF(type) {
    const modal = document.getElementById('pdfModal');
    const viewer = document.getElementById('pdfViewer');
    const title = document.getElementById('pdfTitle');

    // Set the PDF source based on type
    if (type === 'cv') {
        viewer.src = 'Documents/CV.pdf'; // Update with your actual CV file path
        title.textContent = 'CV - Immanuel Claerhout';
    } else if (type === 'motivation') {
        viewer.src = 'Documents/MotivationLetter.pdf'; // Update with your actual motivation letter file path
        title.textContent = 'Motivation Letter - Immanuel Claerhout';
    }

    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closePDF() {
    const modal = document.getElementById('pdfModal');
    const viewer = document.getElementById('pdfViewer');

    modal.style.display = 'none';
    viewer.src = ''; // Clear the iframe source
    document.body.style.overflow = 'auto'; // Restore background scrolling
}

// Close modal when clicking outside of it
window.onclick = function (event) {
    const modal = document.getElementById('pdfModal');
    if (event.target === modal) {
        closePDF();
    }
}

// Close modal with Escape key
document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
        closePDF();
    }
});
