// ===== Footer year =====
document.getElementById("year").textContent = new Date().getFullYear();

// ===== Highlight the current page in the menu =====
const current = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav a").forEach((a) => {
  if (a.getAttribute("href") === current) a.classList.add("active");
});

// ===== Dark / light mode (remembered between visits) =====
const themeBtn = document.getElementById("themeToggle");
function applyTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  themeBtn.textContent = theme === "dark" ? "☀ Light" : "☾ Dark";
  themeBtn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
}
applyTheme(localStorage.getItem("theme") || "light");
themeBtn.addEventListener("click", () => {
  const next = document.body.classList.contains("dark") ? "light" : "dark";
  localStorage.setItem("theme", next);
  applyTheme(next);
});

// ===== Skills: add a permanent skill as a new line in this list =====
const baseSkills = [
  { name: "Web Development (HTML, CSS, JavaScript)", level: 70 },
  { name: "Databases (SQL / MySQL)", level: 72 },
  { name: "Python Programming", level: 68 },
  { name: "CCTV Camera Installation", level: 90 },
  { name: "Gate Motor Installation", level: 88 },
  { name: "Computer Networking & Troubleshooting", level: 75 },
];

const skillList = document.getElementById("skillList");
if (skillList) {
  baseSkills.forEach((s) => {
    const div = document.createElement("div");
    div.innerHTML = `
      <div class="skill-top">
        <span></span>
        <span>${s.level}%</span>
      </div>
      <div class="bar"><div style="width:${s.level}%"></div></div>`;
    div.querySelector(".skill-top span").textContent = s.name;
    skillList.appendChild(div);
  });
}
