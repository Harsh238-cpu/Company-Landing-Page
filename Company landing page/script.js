// script.js - Adds interactivity to the contact form

// Wait for the page to load
document.addEventListener('DOMContentLoaded', function() {
    // Get the form element
    const form = document.querySelector('.contact-form');
    
    // Add an event listener for form submission
    form.addEventListener('submit', function(event) {
        event.preventDefault(); // Prevent the default form submission (no backend)
        
        // Get form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        
        // Basic validation
        if (name === '' || email === '' || message === '') {
            alert('Please fill in all fields.');
            return;
        }
        
        // Simple email validation (checks for @ and .)
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            alert('Please enter a valid email address.');
            return;
        }
        
        // If valid, show success message and reset form
        alert('Thank you for your message, ' + name + '! We will get back to you soon.');
        form.reset(); // Clear the form
    });
});