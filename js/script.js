document.addEventListener("DOMContentLoaded", function () {
  // Mobile navigation: toggle the menu and keep its accessibility state in sync
  var menuToggle = document.getElementById("menuToggle");
  var nav = document.getElementById("nav");
  var navLinks = nav ? Array.from(nav.querySelectorAll("a")) : [];

  if (menuToggle && nav) {
    function setMenuOpen(isOpen) {
      nav.classList.toggle("open", isOpen);
      menuToggle.classList.toggle("open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    }

    menuToggle.addEventListener("click", function () {
      setMenuOpen(!nav.classList.contains("open"));
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });
  }

  // Scroll navigation: highlight the section currently in view
  var sections = document.querySelectorAll("main section[id]");

  if ("IntersectionObserver" in window) {
    document
      .querySelectorAll(
        ".section-heading, .about-layout, .focus-grid, .skills-layout, .profiles-heading, .profile-list, .projects-title, .project-card, .education-title, .education-list, .contact-card",
      )
      .forEach(function (item) {
        item.classList.add("reveal");
      });

    var sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;

          navLinks.forEach(function (link) {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === "#" + entry.target.id,
            );
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );

    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });

    // Reveal effect: bring sections and cards into view only once
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;

          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 },
    );

    document.querySelectorAll(".reveal").forEach(function (item) {
      revealObserver.observe(item);
    });
  } else {
    document.querySelectorAll(".reveal").forEach(function (item) {
      item.classList.add("visible");
    });
  }

  // Contact form: validate inputs and prepare a mailto draft
  var contactForm = document.getElementById("contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!contactForm.reportValidity()) return;

      var nameInput = contactForm.elements["name"];
      var emailInput = contactForm.elements["email"];
      var messageInput = contactForm.elements["message"];
      var name = nameInput ? nameInput.value.trim() : "";
      var email = emailInput ? emailInput.value.trim() : "";
      var message = messageInput ? messageInput.value.trim() : "";
      var subject = encodeURIComponent("Portfolio message from " + name);
      var body = encodeURIComponent(
        "Hi Shafi,\n\n" +
          message +
          "\n\nFrom: " +
          name +
          "\nEmail: " +
          email,
      );
      var formNote = document.getElementById("formNote");

      if (formNote) {
        formNote.textContent =
          "Your email app is opening with the message prepared.";
      }

      window.location.href =
        "mailto:muhammed.mihsshafi05@gmail.com?subject=" +
        subject +
        "&body=" +
        body;
    });
  }

  // Footer: keep the copyright year current
  var year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }
});
