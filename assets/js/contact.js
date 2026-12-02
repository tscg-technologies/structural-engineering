/* ==========================================================================
   Structural Engineering — Consultation Form Validation & Demo Submission
   ========================================================================== */

(() => {
  "use strict";

  const initConsultationForm = () => {
    const form = document.getElementById("consultation-form");
    if (!form) return;

    const confirmationBox = document.getElementById("form-confirmation");
    const summaryContainer = document.getElementById("submission-summary");

    const fields = {
      fullName: {
        el: document.getElementById("fullName"),
        err: document.getElementById("err-fullName"),
        validate: (v) => (v.trim().length >= 2 ? "" : "Please enter your full name (at least 2 characters).")
      },
      email: {
        el: document.getElementById("email"),
        err: document.getElementById("err-email"),
        validate: (v) =>
          /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
            ? ""
            : "Please enter a valid email address."
      },
      phone: {
        el: document.getElementById("phone"),
        err: document.getElementById("err-phone"),
        validate: (v) => {
          const digits = v.replace(/\D/g, "");
          return digits.length >= 10 && digits.length <= 15
            ? ""
            : "Please enter a valid 10 to 15 digit phone number.";
        }
      },
      projectCategory: {
        el: document.getElementById("projectCategory"),
        err: document.getElementById("err-projectCategory"),
        validate: (v) => (v ? "" : "Please select a project category.")
      },
      buildingType: {
        el: document.getElementById("buildingType"),
        err: document.getElementById("err-buildingType"),
        validate: (v) => (v ? "" : "Please select a building type.")
      },
      builtupArea: {
        el: document.getElementById("builtupArea"),
        err: document.getElementById("err-builtupArea"),
        validate: (v) =>
          v.trim().length >= 2 ? "" : "Please enter the approximate built-up area (e.g., 12,000 sq. ft.)."
      },
      projectLocation: {
        el: document.getElementById("projectLocation"),
        err: document.getElementById("err-projectLocation"),
        validate: (v) =>
          v.trim().length >= 2 ? "" : "Please specify the city or project location."
      },
      message: {
        el: document.getElementById("message"),
        err: document.getElementById("err-message"),
        validate: (v) =>
          v.trim().length >= 10
            ? ""
            : "Please share a brief project summary (at least 10 characters)."
      }
    };

    const validateField = (key) => {
      const cfg = fields[key];
      if (!cfg || !cfg.el) return true;
      const errorMsg = cfg.validate(cfg.el.value);
      cfg.el.classList.toggle("is-invalid", Boolean(errorMsg));
      if (cfg.err) cfg.err.textContent = errorMsg;
      return !errorMsg;
    };

    Object.keys(fields).forEach((key) => {
      const cfg = fields[key];
      if (!cfg.el) return;
      cfg.el.addEventListener("blur", () => validateField(key));
      cfg.el.addEventListener("input", () => {
        if (cfg.el.classList.contains("is-invalid")) {
          validateField(key);
        }
      });
    });

    const escapeHtml = (str) =>
      String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      let firstInvalid = null;
      let allValid = true;

      Object.keys(fields).forEach((key) => {
        const valid = validateField(key);
        if (!valid) {
          allValid = false;
          if (!firstInvalid && fields[key].el) {
            firstInvalid = fields[key].el;
          }
        }
      });

      if (!allValid) {
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      if (summaryContainer) {
        summaryContainer.innerHTML = `
          <div><strong>Full Name:</strong> ${escapeHtml(fields.fullName.el.value)}</div>
          <div><strong>Email:</strong> ${escapeHtml(fields.email.el.value)}</div>
          <div><strong>Phone:</strong> ${escapeHtml(fields.phone.el.value)}</div>
          <div><strong>Project Category:</strong> ${escapeHtml(fields.projectCategory.el.value)}</div>
          <div><strong>Building Type:</strong> ${escapeHtml(fields.buildingType.el.value)}</div>
          <div><strong>Built-up Area:</strong> ${escapeHtml(fields.builtupArea.el.value)}</div>
          <div><strong>Project Location:</strong> ${escapeHtml(fields.projectLocation.el.value)}</div>
          <div><strong>Project Brief:</strong> ${escapeHtml(fields.message.el.value)}</div>
        `;
      }

      if (confirmationBox) {
        confirmationBox.classList.add("is-visible");
        confirmationBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }

      form.reset();
    });
  };

  document.addEventListener("DOMContentLoaded", initConsultationForm);
})();
