// Dark unless the visitor chose light. The choice is kept in this browser only.
const root = document.documentElement;
try { if (localStorage.theme === "light") root.dataset.theme = "light"; } catch {}
addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("theme");
  const label = () => (button.textContent = root.dataset.theme === "light" ? "Dark mode" : "Light mode");
  label();
  button.hidden = false;
  button.onclick = () => {
    if (root.dataset.theme === "light") delete root.dataset.theme; else root.dataset.theme = "light";
    try { localStorage.theme = root.dataset.theme ?? "dark"; } catch {}
    label();
  };
});
