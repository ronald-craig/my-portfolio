import emailjs from 'emailjs-com';

emailjs.init("6rzLGw-JMSPCW2MVZ");

document.getElementById("submit").addEventListener("click", function(event){
    event.preventDefault(); // Prevent form from refreshing the page

    emailjs.sendForm('service_cjd7ara', 'template_5yf3bjz', '#contact-form')
    .then(function(response) {
       alert('SUCCESS!', response.status, response.text);
    }, function(error) {
       alert('FAILED...', error);
    });
});
