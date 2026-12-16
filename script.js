// ================= TYPED JS =================
if (window.Typed) {
  new Typed("#element", {
    strings: [
      "Student.",
      "Web Developer.",
      "Video Editor.",
      "Content Creator.",
      "Photography.",
    ],
    typeSpeed: 90,
  });
}

// ================= AUTO AGE CALCULATE =================
function calculateAge() {
  const birthDate = new Date("2007-04-24"); // 24 April 2007
  const today = new Date();

  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();

  // Agar birthday abhi is saal nahi aaya
  if (
    monthDiff < 0 ||
    (monthDiff === 0 && today.getDate() < birthDate.getDate())
  ) {
    age--;
  }

  const ageEl = document.getElementById("age");
  if (ageEl) {
    ageEl.textContent = age;
  }
}

calculateAge();

// ================= INIT =================
document.addEventListener("DOMContentLoaded", function () {
  // ---------- MOBILE MENU ----------
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.getElementById("nav-links");

  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      menu.classList.toggle("active");
    });

    // Menu link click ke baad mobile menu close
    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menu.classList.remove("active");
      });
    });
  }

  // ---------- CONTACT CLICK ----------
  const phoneEl = document.getElementById("phone");
  const emailEl = document.getElementById("email");
  const locationEl = document.getElementById("location");

  if (phoneEl) {
    phoneEl.addEventListener("click", function () {
      window.location.href = "tel:+919602955385";
    });
  }

  if (emailEl) {
    emailEl.addEventListener("click", function () {
      window.location.href = "mailto:kumawathimanshu117@email.com";
    });
  }

  if (locationEl) {
    locationEl.addEventListener("click", function () {
      window.open("https://www.google.com/maps?q=Gujarat,India", "_blank");
    });
  }

  // ---------- ACTIVE NAV LINK ON SCROLL ----------
  const sections = document.querySelectorAll(
    "#home, #skills, #projects, #about, #contact"
  );
  const navLinks = document.querySelectorAll(".right ul li a");

  window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle(
        "active",
        link.getAttribute("href") === "#" + current
      );
    });
  });

  // ---------- SKILL BAR CLICK (mobile friendly) ----------
  document.querySelectorAll(".bar").forEach((bar) => {
    bar.addEventListener("click", () => {
      bar.classList.toggle("active");
    });
  });
});

// ================= PROJECT FILTER =================
function filterProjects(category) {
  const cards = document.querySelectorAll(".project-card");

  cards.forEach((card) => {
    if (category === "all" || card.classList.contains(category)) {
      card.style.display = "";
    } else {
      card.style.display = "none";
    }
  });
}

// ================= DOWNLOAD CV =================
function downloadPDF() {
  const link = document.createElement("a");
  link.href = "Himanshu_Kumawat_CV.pdf";
  link.download = "Himanshu_Kumawat_CV.pdf";
  link.click();
}