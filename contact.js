
document.getElementById("contactForm").addEventListener("submit", function(event) {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let service = document.getElementById("service").value;
    let inquiry = document.getElementById("inquiry").value;
    let details = document.getElementById("details").value;

    if (name.length < 2) {
        alert("Please enter a valid name.");
        event.preventDefault();
        return;

    }
    
    // Check email
let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailRegex.test(email)) {
    alert("Please enter a valid email address.");
    event.preventDefault();
    return;
    
    }

    if (service == "") {
        alert("Please select a service.");
        event.preventDefault();
        return;
    }

    if (inquiry == "") {
        alert("Please select an inquiry type.");
        event.preventDefault();
        return;
    }

    if (details.trim() == "") {
        alert("Please enter any additional details.");
        event.preventDefault();
        return;
    }

    alert("Thank you! Your form has been submitted. I will be in contact with you ASAP");

    event.preventDefault();

});
