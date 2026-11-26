// ==========================================================
// Neon Nexus 2027 — site scripts
// ==========================================================

const FEST_START = new Date("2027-03-12T09:00:00");

document.addEventListener("DOMContentLoaded", () => {
    setupNav();
    setupCountdown();
    setupScheduleTabs();
    setupGallery();
    setupForms();
    setupReveal();
    setFooterYear();
});

/* ---------- Mobile navigation ---------- */
function setupNav() {
    const toggle = document.querySelector(".nav-toggle");
    const links = document.querySelector(".nav-links");
    if (!toggle || !links) return;

    toggle.addEventListener("click", () => {
        const open = links.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(open));
    });
}

/* ---------- Countdown timer (home page) ---------- */
function setupCountdown() {
    const box = document.getElementById("countdown");
    if (!box) return;

    const parts = {
        days: box.querySelector("[data-days]"),
        hours: box.querySelector("[data-hours]"),
        minutes: box.querySelector("[data-minutes]"),
        seconds: box.querySelector("[data-seconds]"),
    };

    function tick() {
        const diff = FEST_START - new Date();

        if (diff <= 0) {
            box.innerHTML = "<p class='tagline'>The fest is live — see you there!</p>";
            clearInterval(timer);
            return;
        }

        parts.days.textContent = Math.floor(diff / 86400000);
        parts.hours.textContent = String(Math.floor(diff / 3600000) % 24).padStart(2, "0");
        parts.minutes.textContent = String(Math.floor(diff / 60000) % 60).padStart(2, "0");
        parts.seconds.textContent = String(Math.floor(diff / 1000) % 60).padStart(2, "0");
    }

    const timer = setInterval(tick, 1000);
    tick();
}

/* ---------- Schedule day tabs ---------- */
function setupScheduleTabs() {
    const tabs = document.querySelectorAll(".day-tab");
    if (!tabs.length) return;

    tabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            tabs.forEach((t) => {
                t.classList.remove("active");
                t.setAttribute("aria-selected", "false");
            });
            tab.classList.add("active");
            tab.setAttribute("aria-selected", "true");

            document.querySelectorAll(".schedule-day").forEach((day) => {
                day.hidden = day.id !== tab.dataset.day;
            });
        });
    });
}

/* ---------- Gallery filter + lightbox ---------- */
function setupGallery() {
    const items = document.querySelectorAll(".gallery-item");
    if (!items.length) return;

    // Filters
    const filterBtns = document.querySelectorAll(".filters .day-tab");
    filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterBtns.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            const cat = btn.dataset.filter;
            items.forEach((item) => {
                item.classList.toggle("hide", cat !== "all" && item.dataset.category !== cat);
            });
        });
    });

    // Lightbox
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = lightbox.querySelector("img");
    const closeBtn = lightbox.querySelector(".lightbox-close");

    items.forEach((item) => {
        item.addEventListener("click", () => {
            const img = item.querySelector("img");
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
            lightbox.classList.add("open");
            closeBtn.focus();
        });
    });

    const close = () => lightbox.classList.remove("open");
    closeBtn.addEventListener("click", close);
    lightbox.addEventListener("click", (e) => { if (e.target === lightbox) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
}

/* ---------- Form validation ---------- */
function setupForms() {
    document.querySelectorAll("form[data-validate]").forEach((form) => {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            let valid = true;

            form.querySelectorAll("[required]").forEach((input) => {
                const field = input.closest(".field");
                const msg = field ? field.querySelector(".error-msg") : null;
                let error = "";

                if (input.type === "checkbox" && !input.checked) {
                    error = "Please accept to continue.";
                } else if (!input.value.trim()) {
                    error = "This field is required.";
                } else if (input.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
                    error = "Please enter a valid email address.";
                } else if (input.type === "tel" && !/^[0-9+\-\s]{7,15}$/.test(input.value)) {
                    error = "Please enter a valid phone number.";
                }

                if (field) field.classList.toggle("invalid", Boolean(error));
                if (msg) msg.textContent = error;
                if (error) valid = false;
            });

            if (!valid) return;

            const success = form.parentElement.querySelector(".form-success");
            const name = form.querySelector("[name='name']");
            if (success) {
                const nameSlot = success.querySelector("[data-name]");
                if (nameSlot && name) nameSlot.textContent = name.value.trim().split(" ")[0];
                form.hidden = true;
                success.classList.add("show");
            }
        });
    });
}

/* ---------- Scroll reveal ---------- */
function setupReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
        els.forEach((el) => el.classList.add("visible"));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    els.forEach((el) => observer.observe(el));
}

function setFooterYear() {
    const el = document.getElementById("year");
    if (el) el.textContent = new Date().getFullYear();
}
