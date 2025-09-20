document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    const mailtoLink = `ronaldm.ramoshaba@gmail.com?subject=Contact Form Submission from ${name}&body=${message} (Email: ${email})`;
    window.location.href = mailtoLink;
});
