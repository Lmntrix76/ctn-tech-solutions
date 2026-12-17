// Typed.js
document.addEventListener("DOMContentLoaded", () => {
    new Typed('.typed-text', {
        strings: ['Your gateway to innovative tech solutions', 'We build modern websites, apps, and more.'],
        typeSpeed: 50,
        backSpeed: 50,
        backDelay: 2000,
        loop: true
    });

    // AOS init
    AOS.init();

    // Modal functionality
    const modal = document.getElementById('modal');
    const closeBtn = document.querySelector('.close-btn');
    const form = document.getElementById('contactForm');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (validateForm()) {
            modal.style.display = "block";
            form.reset(); // Reset form after showing modal
        }
    });

    closeBtn.onclick = () => modal.style.display = "none";

    window.onclick = (e) => {
        if (e.target === modal) {
            modal.style.display = "none";
        }
    };
});

// Validation
function validateForm() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        alert("Please fill in all fields.");
        return false;
    }

    // Add more validation here if needed
    return true;
}

// Dark Mode Toggle
document.getElementById("darkModeToggle").addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});


// Scroll To Top Button
const scrollToTopBtn = document.getElementById("scrollToTopBtn");

window.onscroll = () => {
    scrollToTopBtn.style.display = window.scrollY > 300 ? "block" : "none";
};

scrollToTopBtn.onclick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
};

window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = (scrollTop / docHeight) * 100;
    document.getElementById('progressBar').style.width = `${scrolled}%`;
});
  
// Add click event to each portfolio item
document.querySelectorAll('.portfolio-item').forEach(item => {
    item.addEventListener('click', () => {
        alert("More project details here!");
        // Replace with modal content
    });
});

document.getElementById('year').textContent = new Date().getFullYear();

<a href="https://wa.me/yourphonenumber" class="whatsapp-float" target="_blank">
    <i class="fab fa-whatsapp"></i>
</a>

