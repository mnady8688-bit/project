// Check Email
export function validateEmail(email) {

    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return pattern.test(email);
}

// Display Message
export function displayMessage(element, message, isSuccess) {

    element.textContent = message;

    element.style.color = isSuccess ? "green" : "red";

}