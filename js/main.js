/*
  ===============================
  Has: Frontend Validations
  -------------------------------
  This file contains safe DOM checks
  to prevent JavaScript runtime errors
  in case  missing any element
  ===============================
*/

/* ===============================
   Navbar Active Link on Scroll
   =============================== */
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".custom-nav-link");

if (sections.length && navLinks.length) {
  window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  });
}

/* ===============================
   Hero Button Smooth Scroll
   =============================== */
const heroBtn = document.querySelector(".hero-btn");
const contactSection = document.querySelector("#contact");

if (heroBtn && contactSection) {
  heroBtn.addEventListener("click", () => {
    contactSection.scrollIntoView({
      behavior: "smooth",
    });
  });
}

/* ===============================
   Contact Form Validation
   =============================== */
const submitBtn = document.getElementById("submitBtn");

if (submitBtn) {
  submitBtn.addEventListener("click", (e) => {
    e.preventDefault();

    const emailInput = document.getElementById("email");
    const mobileInput = document.getElementById("mobile");
    const messageInput = document.getElementById("message");

    if (!emailInput || !mobileInput || !messageInput) {
      console.warn("Form inputs not found");
      return;
    }

    const email = emailInput.value.trim();
    const mobile = mobileInput.value.trim();
    const message = messageInput.value.trim();

    if (!email || !mobile || !message) {
      alert("Please fill all fields");
      return;
    }
    if (!email.includes("@") || email.startsWith("@")) {
      alert("Please enter a valid email address");
      return;
    }

    if (mobile.length < 10 || isNaN(mobile)) {
      alert("Mobile number must be a valid number");
      return;
    }

    alert("Message sent successfully :)");
  });
}

/* ===============================
   Reveal Elements on Scroll
   =============================== */
const reveals = document.querySelectorAll(".reveal");

if (reveals.length) {
  window.addEventListener("scroll", () => {
    reveals.forEach((el) => {
      const top = el.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;

      if (top < windowHeight - 100) {
        el.classList.add("active");
      }
    });
  });
}
