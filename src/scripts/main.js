const whatsappIcon = document.getElementById('whatsapp-icon');
const contactDetails = document.getElementById('contact-details');

// Function to handle WhatsApp icon click
whatsappIcon.addEventListener('click', function() {
    window.open('https://wa.me/1234567890', '_blank'); // Replace with actual phone number
});

// Function to load contact details dynamically
function loadContactDetails() {
    const contactInfo = `
        <p>Phone: <a href="tel:+1234567890">+1 234 567 890</a></p>
        <p>Email: <a href="mailto:info@georgiabuildingmaterials.com">info@georgiabuildingmaterials.com</a></p>
    `;
    contactDetails.innerHTML = contactInfo;
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    loadContactDetails();
});

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    // Get all product cards
    const productCards = document.querySelectorAll('.product-card');

    // Add click event to each card
    productCards.forEach(card => {
        card.addEventListener('click', () => {
            const title = card.querySelector('.card-title')?.textContent || 'Product';
            const description = card.querySelector('.card-text')?.textContent || 'No description available.';
            openModal(title, description);
        });
    });

    // Add event listener for modal close button
    const closeBtn = document.querySelector('.modal-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    // Close modal when clicking outside
    window.addEventListener('click', (event) => {
        const modal = document.getElementById('product-modal');
        if (event.target === modal) {
            closeModal();
        }
    });
});

// Function to open the modal
function openModal(title, description) {
    const modal = document.getElementById('product-modal');
    const modalHeader = modal.querySelector('.modal-header');
    const modalBody = modal.querySelector('.modal-body');

    modalHeader.textContent = title;
    modalBody.textContent = description;
    modal.classList.add('active');
}

// Function to close the modal
function closeModal() {
    const modal = document.getElementById('product-modal');
    modal.classList.remove('active');
}