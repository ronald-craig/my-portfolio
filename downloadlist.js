/*
// Check if the user is authenticated (session flag exists)
const isAuthenticated = sessionStorage.getItem('isAuthenticated');

// If not authenticated, redirect to the password page
if (!isAuthenticated) {
    window.location.href = 'passwordpage.html'; // Replace with your actual password page
}

// Handle logout button
document.getElementById('logoutButton').addEventListener('click', function() {
    sessionStorage.removeItem('isAuthenticated'); // Clear the session
    window.location.href = 'passwordpage.html'; // Redirect to password page
});

*/

document.addEventListener('DOMContentLoaded', function() {
    const logoutButton = document.getElementById('logoutButton'); // Assuming you have a logout button
    if (logoutButton) {
        logoutButton.addEventListener('click', function() {
            // Clear the session and redirect to the login page
            sessionStorage.clear();
            window.location.href = 'passwordpage.html'; // Redirect to the password page
        });
    }
});
