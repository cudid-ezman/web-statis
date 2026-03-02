console.log("Web portofolio dimuat");

// utility untuk memuat komponen HTML eksternal
function loadFragment(id, url) {
  fetch(url)
    .then((r) => r.text())
    .then((html) => {
      document.getElementById(id).innerHTML = html;
      highlightNav();
    })
    .catch(console.error);
}

function highlightNav() {
  const page = document.title.toLowerCase();
  document.querySelectorAll(".nav-link").forEach((a) => {
    const name = (a.dataset.page || a.textContent).toLowerCase();
    if (name === page) {
      a.classList.add("active");
      a.setAttribute("aria-current", "page");
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  loadFragment("site-header", "header.html");
  loadFragment("site-footer", "footer.html");
});
