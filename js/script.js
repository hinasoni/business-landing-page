// Anchor & Ash — site behaviour
(function () {
  "use strict";

  /* Mobile nav toggle */
  var header = document.querySelector(".site-header");
  var navToggle = document.querySelector(".nav-toggle");
  if (navToggle && header) {
    navToggle.addEventListener("click", function () {
      var isOpen = header.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
    document.querySelectorAll(".nav-links a").forEach(function (link) {
      link.addEventListener("click", function () {
        header.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* Footer year */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Contact form validation (client-side only; no backend wired up) */
  var form = document.getElementById("contact-form");
  if (form) {
    var status = document.getElementById("form-status");

    var validators = {
      name: function (v) { return v.trim().length > 1 ? "" : "Please enter your name."; },
      email: function (v) {
        var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(v.trim()) ? "" : "Please enter a valid email address.";
      },
      project: function (v) { return v ? "" : "Please choose a project type."; },
      message: function (v) { return v.trim().length > 9 ? "" : "Tell us a little more (10+ characters)."; }
    };

    function showError(field, message) {
      var errorEl = form.querySelector('[data-error-for="' + field + '"]');
      if (errorEl) errorEl.textContent = message;
    }

    Object.keys(validators).forEach(function (field) {
      var input = form.elements[field];
      if (!input) return;
      input.addEventListener("blur", function () {
        showError(field, validators[field](input.value));
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var valid = true;

      Object.keys(validators).forEach(function (field) {
        var input = form.elements[field];
        if (!input) return;
        var message = validators[field](input.value);
        showError(field, message);
        if (message) valid = false;
      });

      if (!valid) {
        status.textContent = "Please fix the highlighted fields.";
        status.setAttribute("data-state", "error");
        return;
      }

      // No backend is wired up yet — this simply confirms the form works.
      status.textContent = "Thanks — your message is ready to send once a backend is connected.";
      status.setAttribute("data-state", "success");
      form.reset();
    });
  }
})();
