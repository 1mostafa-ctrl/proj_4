let registerForm = document.getElementById("registerForm");
let firstName = document.getElementById("firstName");
let lastName = document.getElementById("lastName");
let registerEmail = document.getElementById("registerEmail");
let registerPassword = document.getElementById("registerPassword");
let confirmPassword = document.getElementById("confirmPassword");
let termsAgreement = document.getElementById("termsAgreement");
let registerSuccess = document.getElementById("registerSuccess");

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePassword(password) {
    return /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/.test(password);
}

function clearErrors() {
    let errorElements = document.querySelectorAll(".error-message");
    errorElements.forEach(el => el.innerHTML = "");
}

function showError(elementId, message) {
    document.getElementById(elementId).innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;
}

registerForm.addEventListener("submit", function(e) {
    e.preventDefault();
    clearErrors();
    
    let isValid = true;
    
    // Validate first name
    if (!firstName.value) {
        showError("firstNameError", "First name is required");
        isValid = false;
    } else if (firstName.value.length < 2) {
        showError("firstNameError", "First name must be at least 2 characters");
        isValid = false;
    }
    
    // Validate last name
    if (!lastName.value) {
        showError("lastNameError", "Last name is required");
        isValid = false;
    } else if (lastName.value.length < 2) {
        showError("lastNameError", "Last name must be at least 2 characters");
        isValid = false;
    }
    
    // Validate email
    if (!registerEmail.value) {
        showError("registerEmailError", "Email is required");
        isValid = false;
    } else if (!validateEmail(registerEmail.value)) {
        showError("registerEmailError", "Please enter a valid email");
        isValid = false;
    }
    
    // Validate password
    if (!registerPassword.value) {
        showError("registerPasswordError", "Password is required");
        isValid = false;
    } else if (!validatePassword(registerPassword.value)) {
        showError("registerPasswordError", "Password must be at least 8 characters with uppercase, lowercase and a number");
        isValid = false;
    }
    
    // Validate confirm password
    if (!confirmPassword.value) {
        showError("confirmPasswordError", "Please confirm your password");
        isValid = false;
    } else if (registerPassword.value !== confirmPassword.value) {
        showError("confirmPasswordError", "Passwords do not match");
        isValid = false;
    }
    
    // Validate terms
    if (!termsAgreement.checked) {
        showError("termsError", "You must agree to the terms");
        isValid = false;
    }
    
    if (isValid) {
        // Store user data
        localStorage.setItem("username", firstName.value + " " + lastName.value);
        localStorage.setItem("email", registerEmail.value);
        localStorage.setItem("password", registerPassword.value);
        
        // Show success
        registerForm.classList.add("hidden");
        registerSuccess.style.display = "block";
        
        setTimeout(() => {
            window.location = "login.html";
        }, 2000);
    }
});