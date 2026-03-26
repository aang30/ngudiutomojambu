// 1. Efek Navbar Berubah Warna Saat Scroll
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// 2. Fungsi Menu Mobile (Hamburger Menu)
const menuToggle = document.getElementById("mobile-menu");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  // Menampilkan/Sembunyikan Menu
  navLinks.classList.toggle("active");

  // Mengubah Icon Hamburger (garis tiga) menjadi X saat menu terbuka
  const icon = menuToggle.querySelector("i");
  if (navLinks.classList.contains("active")) {
    icon.classList.remove("fa-bars");
    icon.classList.add("fa-times");
  } else {
    icon.classList.remove("fa-times");
    icon.classList.add("fa-bars");
  }
});

// 3. Menutup Menu Otomatis Saat Link Diklik (Untuk Mobile)
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    const icon = menuToggle.querySelector("i");
    icon.classList.remove("fa-times");
    icon.classList.add("fa-bars");
  });
});
