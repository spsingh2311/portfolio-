// Loading screen
window.onload = function() {
  document.getElementById("loader").style.display = "none";
};

// Dark Light Mode
document.getElementById("themeToggle").onclick = function() {
  document.body.classList.toggle("light");
};

// Scroll Reveal
function reveal() {
  let reveals = document.querySelectorAll(".reveal");
  reveals.forEach(el => {
    let windowHeight = window.innerHeight;
    let elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - 100) {
      el.classList.add("active");
    }
  });
}
window.addEventListener("scroll", reveal);

// Filter
function filterProjects(category) {
  let projects = document.querySelectorAll(".project-card");
  projects.forEach(p => {
    if (category === "all" || p.classList.contains(category)) {
      p.style.display = "block";
    } else {
      p.style.display = "none";
    }
  });
}

// Modal
function openModal(title, desc) {
  document.getElementById("modalTitle").innerText = title;
  document.getElementById("modalDesc").innerText = desc;
  document.getElementById("projectModal").style.display = "block";
}

function closeModal() {
  document.getElementById("projectModal").style.display = "none";
}
