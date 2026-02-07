// Get the form element
const contactForm = document.getElementById("contactForm");

// Create a message area below the form
const messageArea = document.createElement("div");
contactForm.parentNode.insertBefore(messageArea, contactForm.nextSibling);

// Handle form submission
contactForm.addEventListener("submit", (event) => {
    event.preventDefault(); // Prevent the default form submission behavior

    // Create a message element
    const message = document.createElement("p");
    message.innerText = "Thank you for your message!";
    messageArea.appendChild(message);
});

// Collect input values and display them
const firstNameInput = document.getElementById("firstName");
const lastNameInput = document.getElementById("lastName");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

// Reset any error messages
firstNameInput.addEventListener("input", () => {
    firstNameInput.setCustomValidity("");
});

// Validate email format
emailInput.addEventListener("input", () => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput.value)) {
        emailInput.setCustomValidity("Please enter a valid email address.");
    } else {
        emailInput.setCustomValidity("");
    }
});

//submit the form
form.onsubmit();

// Validate required fields
if (!firstName.value.trim()) {
    firstName.classList.add('error');
    showMessage('⚠️ Please enter your first name.', 'error');
    firstName.focus();
    return;
}

if (!lastName.value.trim()) {
    lastName.classList.add('error');
    showMessage('⚠️ Please enter your last name.', 'error');
    lastName.focus();
    return;
}

if (!isValidEmail(email.value.trim())) {
    email.classList.add('error');
    showMessage('⚠️ Please enter a valid email address.', 'error');
    email.focus();
    return;
}

if (!message.value.trim()) {
    message.classList.add('error');
    showMessage('⚠️ Please enter your message.', 'error');
    message.focus();
    return;
}

// If all fields are valid, show success message
showMessage(`✅ Thank you, ${firstName.value.trim()}! Your message has been sent successfully.`, 'success');

console.log('Form submitted:', {
    firstName: firstName.value.trim(),
    lastName: lastName.value.trim(),
    email: email.value.trim(),
    message: message.value.trim()
});

// Reset form fields
contactForm.reset();

messageArea.innerHTML = '';