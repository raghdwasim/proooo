function toast(msg) {
  const box = document.getElementById("toast-container");

  const el = document.createElement("div");
  el.className = "toast";
  el.innerText = msg;

  box.appendChild(el);

  setTimeout(() => el.remove(), 3000);
}


const toggle = document.getElementById("darkToggle");

function setTheme(mode) {
  document.body.classList.toggle("light", mode === "light");
  localStorage.setItem("theme", mode);
}

toggle.addEventListener("click", () => {
  const current = document.body.classList.contains("light") ? "light" : "dark";
  setTheme(current === "light" ? "dark" : "light");
  toast("Theme updated");
});

setTheme(localStorage.getItem("theme") || "dark");


document.getElementById("copyBtn").addEventListener("click", async () => {
  await navigator.clipboard.writeText(window.location.href);
  toast("Profile link copied");
});

document.querySelectorAll(".ripple").forEach(el => {
  el.addEventListener("click", function (e) {
    const circle = document.createElement("span");
    const rect = this.getBoundingClientRect();

    circle.classList.add("ripple-effect");
    circle.style.left = `${e.clientX - rect.left}px`;
    circle.style.top = `${e.clientY - rect.top}px`;

    this.appendChild(circle);

    setTimeout(() => circle.remove(), 600);
  });
});