document.getElementById('registrationForm').addEventListener('submit', function(event) {
    event.preventDefault(); 
    console.log("Submit button clicked!");

    // 1. Get values (Must match HTML IDs exactly)
    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const age = document.getElementById('age').value;

    // 2. Check Name
    if (!fullName.includes(' ')) {
        alert("Full name must have at least two words.");
        return;
    }

    // 3. Check Email
    if (!email.includes('@') || !email.includes('.')) {
        alert("Please enter a valid email address.");
        return;
    }

    // 4. Check Password Length
    if (password.length < 8) {
        alert("Password must be at least 8 characters long.");
        return;
    }

    // 5. Check for Number and Uppercase
    let hasNumber = false;
    let hasUpper = false;
    for (let char of password) {
        if (char >= '0' && char <= '9') hasNumber = true;
        if (char >= 'A' && char <= 'Z') hasUpper = true;
    }

    if (!hasNumber || !hasUpper) {
        alert("Password needs at least one number and one uppercase letter.");
        return;
    }

    // 6. Check if Passwords match
    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return;
    }

    // 7. Check Age
    if (age < 18) {
        alert("You must be 18 or older.");
        return;
    }

    // SUCCESS!
    alert("Form submitted successfully!");
});