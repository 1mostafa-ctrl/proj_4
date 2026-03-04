let loginForm = document.getElementById("loginForm");
let loginEmail = document.getElementById("loginEmail");
let loginPassword = document.getElementById("loginPassword");
let loginSuccess = document.getElementById("loginSuccess");

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function clearErrors() {
    document.getElementById("loginEmailError").innerHTML = "";
    document.getElementById("loginPasswordError").innerHTML = "";
}

function showError(elementId, message) {
    document.getElementById(elementId).innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;
}

loginForm.addEventListener("submit", function(e) {
    e.preventDefault();
    clearErrors();
    
    let isValid = true;
    let email = loginEmail.value;
    let password = loginPassword.value;
    
    let storedEmail = localStorage.getItem("email");
    let storedPassword = localStorage.getItem("password");
    
    // Validate email
    if (!email) {
        showError("loginEmailError", "Email is required");
        isValid = false;
    } else if (!validateEmail(email)) {
        showError("loginEmailError", "Please enter a valid email");
        isValid = false;
    }
    
    // Validate password
    if (!password) {
        showError("loginPasswordError", "Password is required");
        isValid = false;
    }
    
    if (isValid) {
        if (storedEmail === email && storedPassword === password) {
            // Show success
            loginForm.classList.add("hidden");
            loginSuccess.style.display = "block";
            
            // Store login session
            localStorage.setItem("username", localStorage.getItem("username") || email.split("@")[0]);
            
            setTimeout(() => {
                window.location = "index.html";
            }, 2000);
        } else {
            showError("loginPasswordError", "Invalid email or password");
        }
    }
});