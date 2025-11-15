document.addEventListener('DOMContentLoaded', () => {
    // Handle "Add to Cart" buttons
    const addToCartButtons = document.querySelectorAll('button');
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            alert('Item added to cart!');
        });
    });

    // Handle reservation form submission
    const reservationForm = document.getElementById('reservationForm');
    reservationForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Prevent form from submitting normally
        alert('Reservation confirmed!');
    });
});
