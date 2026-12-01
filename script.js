
/* =========================================
   BE STRONG — WEBSITE FUNCTIONALITY
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  // ---------------------------------------
  // 1. DARK / LIGHT THEME
  // ---------------------------------------

  const html = document.documentElement;
  const themeButtons = document.querySelectorAll("[data-theme-toggle]");
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  function getSavedTheme() {
    try {
      return localStorage.getItem("beStrongTheme");
    } catch {
      return null;
    }
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem("beStrongTheme", theme);
    } catch {
      // Theme still works for the current page.
    }
  }

  function applyTheme(theme) {
    const selectedTheme = theme === "dark" ? "dark" : "light";

    html.setAttribute("data-theme", selectedTheme);

    if (themeMeta) {
      themeMeta.setAttribute(
        "content",
        selectedTheme === "dark" ? "#171319" : "#fff5f8"
      );
    }

    themeButtons.forEach(button => {
      const icon = button.querySelector(".theme-icon");
      const label = button.querySelector(".theme-label");

      if (icon) {
        icon.textContent = selectedTheme === "dark" ? "☀" : "☾";
      }

      if (label) {
        label.textContent = selectedTheme === "dark"
          ? "Light Mode"
          : "Dark Mode";
      }

      button.setAttribute(
        "aria-label",
        selectedTheme === "dark"
          ? "Switch to light mode"
          : "Switch to dark mode"
      );
    });

    saveTheme(selectedTheme);
  }

  const initialTheme = getSavedTheme();

  applyTheme(
    initialTheme === "dark" || initialTheme === "light"
      ? initialTheme
      : "light"
  );

  themeButtons.forEach(button => {
    button.addEventListener("click", () => {
      const currentTheme = html.getAttribute("data-theme");
      applyTheme(currentTheme === "dark" ? "light" : "dark");
    });
  });


  // ---------------------------------------
  // 2. MOBILE NAVIGATION
  // ---------------------------------------

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  function closeMenu() {
    navLinks.classList.remove("show");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("show");

    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  // Close menu when clicking outside it.
  document.addEventListener("click", event => {
    if (
      navLinks.classList.contains("show") &&
      !navLinks.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      closeMenu();
    }
  });

  // Close menu using Escape key.
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });


  // ---------------------------------------
  // 3. WEEKLY FITNESS SCHEDULE
  // ---------------------------------------

  const scheduleData = {
    mon: [
      ["07:00 AM", "Morning Yoga", "Emily", "Beginner"],
      ["09:00 AM", "Strength Training", "Sarah", "Intermediate"],
      ["05:00 PM", "Cardio HIIT", "Olivia", "Advanced"],
      ["07:00 PM", "Pilates", "Emily", "All Levels"]
    ],

    tue: [
      ["07:00 AM", "Pilates", "Emily", "Beginner"],
      ["10:00 AM", "Strength Training", "Sarah", "Intermediate"],
      ["04:00 PM", "Dance Fitness", "Olivia", "All Levels"],
      ["06:00 PM", "Cardio HIIT", "Olivia", "Advanced"]
    ],

    wed: [
      ["07:00 AM", "Morning Yoga", "Emily", "Beginner"],
      ["09:00 AM", "Personal Training", "Sarah", "All Levels"],
      ["05:00 PM", "Strength Training", "Sarah", "Intermediate"],
      ["07:00 PM", "Pilates", "Emily", "All Levels"]
    ],

    thu: [
      ["08:00 AM", "Cardio HIIT", "Olivia", "Advanced"],
      ["10:00 AM", "Yoga Flow", "Emily", "Beginner"],
      ["04:00 PM", "Dance Fitness", "Olivia", "All Levels"],
      ["06:00 PM", "Strength Training", "Sarah", "Intermediate"]
    ],

    fri: [
      ["07:00 AM", "Morning Yoga", "Emily", "Beginner"],
      ["09:00 AM", "Strength Training", "Sarah", "Intermediate"],
      ["05:00 PM", "Cardio HIIT", "Olivia", "Advanced"],
      ["07:00 PM", "Pilates", "Emily", "All Levels"]
    ],

    sat: [
      ["08:00 AM", "Weekend Pilates", "Emily", "All Levels"],
      ["10:00 AM", "Full Body Workout", "Sarah", "Intermediate"],
      ["04:00 PM", "Dance Fitness", "Olivia", "All Levels"],
      ["06:00 PM", "Yoga & Relaxation", "Emily", "Beginner"]
    ]
  };

  const scheduleRows = document.getElementById("scheduleRows");
  const dayTabs = document.querySelectorAll(".day-tab");

  function showSchedule(day) {
    scheduleRows.replaceChildren();

    const classes = scheduleData[day] || [];

    classes.forEach(item => {
      const row = document.createElement("div");
      row.className = "schedule-row";

      const time = document.createElement("span");
      time.textContent = item[0];

      const className = document.createElement("strong");
      className.textContent = item[1];

      const trainer = document.createElement("span");
      trainer.textContent = item[2];

      const level = document.createElement("span");
      level.className = "level";
      level.textContent = item[3];

      row.append(time, className, trainer, level);
      scheduleRows.appendChild(row);
    });
  }

  dayTabs.forEach(button => {
    button.addEventListener("click", () => {
      dayTabs.forEach(tab => {
        tab.classList.remove("active");
        tab.setAttribute("aria-pressed", "false");
      });

      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");

      showSchedule(button.dataset.day);
    });
  });

  showSchedule("mon");


  // ---------------------------------------
  // 4. TESTIMONIAL SLIDER
  // ---------------------------------------

  const testimonials = [
    {
      text: "Be Strong has completely changed my relationship with fitness. I feel stronger, happier and more confident every day.",
      name: "Jessica Miller"
    },
    {
      text: "The trainers are amazing, the atmosphere is beautiful, and I finally look forward to working out!",
      name: "Sophia Anderson"
    },
    {
      text: "I joined to improve my fitness, but I found an incredible community that motivates me every single day.",
      name: "Isabella Taylor"
    }
  ];

  let currentTestimonial = 0;

  const testimonialText = document.getElementById("testimonialText");
  const testimonialName = document.getElementById("testimonialName");
  const testimonialCount = document.getElementById("testimonialCount");

  function showTestimonial(index) {
    currentTestimonial =
      (index + testimonials.length) % testimonials.length;

    const item = testimonials[currentTestimonial];

    testimonialText.textContent = item.text;
    testimonialName.textContent = item.name;

    testimonialCount.textContent =
      `0${currentTestimonial + 1} / 0${testimonials.length}`;
  }

  document.getElementById("nextTestimonial").addEventListener(
    "click",
    () => showTestimonial(currentTestimonial + 1)
  );

  document.getElementById("prevTestimonial").addEventListener(
    "click",
    () => showTestimonial(currentTestimonial - 1)
  );


  // ---------------------------------------
  // 5. FAQ ACCORDION
  // ---------------------------------------

  const faqQuestions = document.querySelectorAll(".faq-question");

  faqQuestions.forEach(question => {
    question.addEventListener("click", () => {

      const currentItem = question.closest(".faq-item");
      const wasOpen = currentItem.classList.contains("open");

      document.querySelectorAll(".faq-item").forEach(item => {
        item.classList.remove("open");

        const button = item.querySelector(".faq-question");
        button.setAttribute("aria-expanded", "false");
        button.querySelector("span").textContent = "+";
      });

      if (!wasOpen) {
        currentItem.classList.add("open");
        question.setAttribute("aria-expanded", "true");
        question.querySelector("span").textContent = "−";
      }

    });
  });


  // ---------------------------------------
  // 6. MEMBERSHIP SELECTION
  // ---------------------------------------

  const planSelect = document.getElementById("plan");
  const contactSection = document.getElementById("contact");

  document.querySelectorAll("[data-plan]").forEach(button => {
    button.addEventListener("click", () => {

      planSelect.value = button.dataset.plan;

      contactSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

      // Give the user a visual confirmation.
      planSelect.focus({ preventScroll: true });

    });
  });


  // ---------------------------------------
  // 7. PROGRAM SELECTION
  // ---------------------------------------

  document.querySelectorAll("[data-program]").forEach(link => {
    link.addEventListener("click", () => {

      const goalSelect = document.getElementById("goal");
      const program = link.dataset.program;

      const matchingOption = Array.from(goalSelect.options)
        .find(option => option.value === program);

      if (matchingOption) {
        goalSelect.value = program;
      }

    });
  });


  // ---------------------------------------
  // 8. CONTACT FORM
  // ---------------------------------------

  const contactForm = document.getElementById("contactForm");
  const formMessage = document.getElementById("formMessage");

  contactForm.addEventListener("submit", event => {

    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const goal = document.getElementById("goal").value;
    const plan = document.getElementById("plan").value;

    const subject = encodeURIComponent(
      "New Be Strong Membership Inquiry"
    );

    const body = encodeURIComponent(
      `Hello Be Strong Team,

I am interested in joining your fitness club.

Name: ${name}
Email: ${email}
Fitness Goal: ${goal}
Membership Plan: ${plan}

Please contact me with more information.

Thank you!`
    );

    formMessage.textContent =
      "Your email application will open with your inquiry prepared.";

    const mailto =
      `mailto:hello@bestrong.com?subject=${subject}&body=${body}`;

    window.location.href = mailto;

  });


  // ---------------------------------------
  // 9. DYNAMIC COPYRIGHT YEAR
  // ---------------------------------------

  document.getElementById("year").textContent =
    new Date().getFullYear();


  // ---------------------------------------
  // 10. SMOOTH SCROLLING
  // ---------------------------------------

  document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

      const selector = link.getAttribute("href");
      const target = document.querySelector(selector);

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

    });

  });

});
