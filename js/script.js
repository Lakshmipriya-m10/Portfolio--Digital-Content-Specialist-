emailjs.init({
    publicKey: "A1F-vkfCiDzx_Bgor"
});

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        formStatus.textContent = "Sending message...";

        emailjs.sendForm(
            "service_xmxu3av",
            "template_8s3muhd",
            contactForm
        ).then(() => {
            formStatus.textContent = "Message sent successfully!";
            contactForm.reset();
        }).catch((error) => {
            formStatus.textContent = "Failed to send message. Please try again.";
            console.error(error);
        });
    });
}