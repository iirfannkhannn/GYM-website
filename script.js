let menu = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menu.onclick = () => {
    menu.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}

window.onscroll = () => {
    menu.classList.remove('bx-x');
    navbar.classList.remove('active');
}

// typing text code
const typed = new Typed('.multiple-text', {
    strings: ['Physical Fitness', 'Weight Gain', 'Strength Training', 'Fat Loss', 'Weight Lifting', 'Running'],
    typeSpeed: 70,
    backSpeed: 70,
    backDelay: 1000,
    loop: true,
  });

// Open Service Detail Page
function openServiceDetail(service) {
    window.location.href = `service-detail.html?type=${service}`;
}

// Sign In Modal
function openSignIn() {
    document.getElementById("signInModal").style.display = "block";
}

function closeSignIn() {
    document.getElementById("signInModal").style.display = "none";
}

function submitSignIn() {
    const email = document.getElementById("email").value;
    if (email) {
        alert("Details sent to: " + email);
        // TODO: Implement backend or email API for real email sending
    } else {
        alert("Please enter an email.");
    }
    closeSignIn();
}

// Payment Form Modal
function openPaymentForm() {
    document.getElementById("paymentForm").style.display = "block";
}

function closePaymentForm() {
    document.getElementById("paymentForm").style.display = "none";
}

function submitPaymentForm(event) {
    event.preventDefault();
    alert("Payment details submitted successfully.");
    closePaymentForm();
}