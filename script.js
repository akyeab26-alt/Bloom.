const $ = (s, p = document) => p.querySelector(s);
const $$ = (s, p = document) => [...p.querySelectorAll(s)];

/* 1. Theme toggle (saved in localStorage) */
const root = document.documentElement;
const themeBtn = $("#themeBtn");
function paintTheme() {
  const dark = root.dataset.theme === "dark";
  themeBtn.textContent = dark ? "\u2600" : "\u263E";
  themeBtn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
}
themeBtn.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("theme", root.dataset.theme);
  paintTheme();
});
paintTheme();

/* 2. Mobile menu toggle */
const menuBtn = $("#menuBtn"), nav = $("#nav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
nav.addEventListener("click", e => {
  if (e.target.closest("a")) { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", false); }
});

/* 3. Class filter (home page) */
const chips = $$(".chip");
chips.forEach(chip => chip.addEventListener("click", () => {
  chips.forEach(c => c.classList.toggle("active", c === chip));
  $$("[data-cat]").forEach(item => {
    item.hidden = chip.dataset.filter !== "all" && item.dataset.cat !== chip.dataset.filter;
  });
}));

/* 4. Form validation (join page) */
const form = $("#joinForm");
if (form) {
  const rules = {
    name:  v => v.trim().length >= 2 || "Please enter your full name.",
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || "Please enter a valid email address.",
    phone: v => /^\+?[\d\s-]{9,15}$/.test(v) || "Please enter a valid phone number.",
    plan:  v => v !== "" || "Please choose a plan.",
    terms: (v, el) => el.checked || "You must agree to continue."
  };
  const check = el => {
    const res = rules[el.name](el.value, el);
    $("#" + el.name + "Err").textContent = res === true ? "" : res;
    el.setAttribute("aria-invalid", res !== true);
    return res === true;
  };
  $$("input, select", form).forEach(el => el.addEventListener("change", () => check(el)));
  form.addEventListener("submit", e => {
    e.preventDefault();
    const fields = $$("input, select", form);
    const ok = fields.map(check).every(Boolean);
    const msg = $("#success");
    if (ok) {
      msg.textContent = "Welcome to Bloom, " + $("#name").value.trim().split(" ")[0] + "! We'll be in touch soon.";
      msg.hidden = false;
      form.reset();
    } else {
      msg.hidden = true;
      fields.find(f => f.getAttribute("aria-invalid") === "true").focus();
    }
  });
}