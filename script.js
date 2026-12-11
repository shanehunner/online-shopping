let cartCount = 0;

let buttons = document.querySelectorAll(".add-cart");

buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        cartCount++;

        document.getElementById("cartCount").textContent = cartCount;

        let productName = button.getAttribute("data-product");

        alert(productName + " added to cart!");

    });

});


// Contact form validation

document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    let nameError = document.getElementById("nameError");
    let emailError = document.getElementById("emailError");
    let messageError = document.getElementById("messageError");
    let success = document.getElementById("success");

    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    success.textContent = "";

    let valid = true;

    if (name === "") {
        nameError.textContent = "Please enter your name.";
        valid = false;
    }

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        emailError.textContent = "Please enter your email.";
        valid = false;
    } else if (!emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email.";
        valid = false;
    }

    if (message === "") {
        messageError.textContent = "Please enter your message.";
        valid = false;
    }

    if (valid) {
        success.textContent = "Message submitted successfully!";
        document.getElementById("contactForm").reset();
    }

});