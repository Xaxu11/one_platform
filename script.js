// ====== Year in footer ======
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ====== Mobile nav toggle ======
const navToggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("site-nav");

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close menu when clicking a link (mobile)
  nav.addEventListener("click", (e) => {
    const target = e.target;
    if (target && target.classList && target.classList.contains("nav__link")) {
      nav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

// ====== Contact form validation (front-end demo) ======
const form = document.getElementById("contactForm");
if (form) {
  const toast = document.getElementById("toast");

  const setError = (id, msg) => {
    const el = document.getElementById(id);
    if (el) el.textContent = msg || "";
  };

  const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Read values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const type = document.getElementById("type").value;
    const budget = document.getElementById("budget").value.trim();
    const deadline = document.getElementById("deadline").value;
    const message = document.getElementById("message").value.trim();

    // Reset errors
    setError("err-name", "");
    setError("err-email", "");
    setError("err-type", "");
    setError("err-budget", "");
    setError("err-deadline", "");
    setError("err-message", "");

    let ok = true;

    if (name.length < 3) { setError("err-name", "Please enter your full name (min 3 characters)."); ok = false; }
    if (!isEmail(email)) { setError("err-email", "Please enter a valid email address."); ok = false; }
    if (!type) { setError("err-type", "Please choose a message type."); ok = false; }

    // Optional but if provided must be valid
    if (budget && Number(budget) < 0) { setError("err-budget", "Budget cannot be negative."); ok = false; }

    // Deadline: if selected, should not be in the past
    if (deadline) {
      const d = new Date(deadline + "T00:00:00");
      const today = new Date();
      today.setHours(0,0,0,0);
      if (d < today) { setError("err-deadline", "Deadline cannot be in the past."); ok = false; }
    }

    if (message.length < 10) { setError("err-message", "Please add more detail (min 10 characters)."); ok = false; }

    if (!ok) return;

    // Demo success: show toast and reset
    if (toast) {
      toast.style.display = "block";
      toast.textContent = "✅ Submitted! (Demo) Your request has been validated successfully.";
      setTimeout(() => { toast.style.display = "none"; }, 3500);
    }

    form.reset();
  });
}