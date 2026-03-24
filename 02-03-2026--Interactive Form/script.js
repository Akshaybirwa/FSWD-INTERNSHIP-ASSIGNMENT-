// Basic Form Validation Script

// Target the HTML elements
const form = document.getElementById("signup-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const messageContainer = document.getElementById("message-container");

// Add a submit event listener to the form
form.addEventListener("submit", function(event) {
    // Prevent the default browser reload upon submission
    event.preventDefault();

    // Get input values and trim whitespace
    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const passwordVal = passwordInput.value.trim();

    // Basic Validation Strategy
    if (nameVal === "" || emailVal === "" || passwordVal === "") {
        // If any field is empty, show error message
        messageContainer.textContent = "Error: Please fill in all fields.";
        messageContainer.className = "error"; // applies the red text styling
    } else if (passwordVal.length < 6) {
        // Check if password length is at least 6 characters
        messageContainer.textContent = "Error: Password must be at least 6 characters.";
        messageContainer.className = "error";
    } else {
        // Validation passes
        messageContainer.textContent = "Success! Account created successfully.";
        messageContainer.className = "success"; // applies the green text styling
        
        // Optionally clear the form
        form.reset();
    }
});
