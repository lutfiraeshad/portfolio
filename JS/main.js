/*======================================= Toggle Icon Navbar =======================================*/

document.addEventListener("DOMContentLoaded", () => {
    const menuIcon = document.querySelector('#menu-icon');
    const navbar = document.querySelector('.navbar'); 
    const sections = document.querySelectorAll("section"); 
    const navLinks = document.querySelectorAll(".navbar a"); 

    // Always go to Home section when page is refreshed
    window.onload = () => {
        window.scrollTo(0, 0); // Scroll to top
        navLinks.forEach(link => link.classList.remove("active"));
        document.querySelector('.navbar a[href="#home"]').classList.add("active");
    };

    // Toggle menu for mobile view
    menuIcon.onclick = () => {
        menuIcon.classList.toggle('fa-xmark');
        navbar.classList.toggle('active');
    };

    // Intersection Observer Setup
    const observerOptions = {
        root: null, 
        rootMargin: "0px",
        threshold: 0.6 
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => link.classList.remove("active"));
                const id = entry.target.getAttribute("id");
                document.querySelector(`.navbar a[href="#${id}"]`).classList.add("active");
            }
        });
    }, observerOptions);

    // Observe each section
    sections.forEach(section => observer.observe(section));

    // Add active class to the clicked navigation link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.forEach(item => item.classList.remove("active"));
            link.classList.add("active");
            menuIcon.classList.remove('fa-xmark');
            navbar.classList.remove('active');
        });
    });
});

/*======================================= Scroll Section Active Link =======================================*/

let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height) {
            navLinks.forEach.apply(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
        };
    });

    /*======================================= Sticky Navbar =======================================*/

    let header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 100);

    /*======================================= Remove Toggle Icon and Navbar =======================================*/

    menuIcon.classList.remove('fa-xmark');
    navbar.classList.remove('active');
};

/*======================================= ScrollReveal =======================================*/

ScrollReveal({
    distance: '80px',
    duration: 2000,
    delay: 200,
});

ScrollReveal().reveal('.home-content, heading', { origin: 'top' });
ScrollReveal().reveal('.home-img, .summary-container, .projects-box, .contact form', { origin: 'bottom' });
ScrollReveal().reveal('.home-contact h1, .about-img', { origin: 'left' });
ScrollReveal().reveal('.home-contact p, .about-content', { origin: 'right' });

/*======================================= Typed JS =======================================*/

const typed = new Typed('.multiple-text', {
    strings: ['Computer Science Student', 'Web Designer', 'Software Engineering Student', 'Tech Enthusiast', 'Graphic Designer', 'Creative and Design Activist'],
    typeSpeed: 40,
    backSpeed: 40,
    backDelay: 1000,
    loop: true,
});