document.addEventListener('DOMContentLoaded', function() {
    const passwordForm = document.getElementById('passwordForm');
    const correctPassword = 'myportfolio'; // Replace with your actual password



    // Check if the session is already set
    if (sessionStorage.getItem('authenticated') === 'true') {
        // If already authenticated, redirect to the download page
        window.location.href = 'downloadlist.html';
    }

    passwordForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Prevent the default form submission

        const enteredPassword = document.getElementById('password').value;

        if (enteredPassword === correctPassword) {
            // Save authentication in session storage
            sessionStorage.setItem('authenticated', 'true');
            
            // Redirect to the download list page
            window.location.href = 'downloadlist.html';
        } else {
            alert('Incorrect password. Please try again.');
        }
    });
});
