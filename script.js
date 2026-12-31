const whatsapp = "5548935010205";
document.querySelectorAll(".wa").forEach((link) => {
  const plan = link.dataset.plan;
  const message = plan
    ? "Olá, professor! Quero me matricular " +
      plan +
      ". Quais são os horários disponíveis?"
    : "Olá, professor! Gostaria de conhecer os cursos da Extends e os horários disponíveis.";
  link.href =
    "https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(message);
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

const menu = document.querySelector(".menu");
function showMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  menu.textContent = open ? "Fechar ×" : "Menu ☰";
}
menu.addEventListener("click", () =>
  showMenu(menu.getAttribute("aria-expanded") !== "true"),
);
document.addEventListener("click", (event) => {
  if (!menu.contains(event.target)) showMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    showMenu(false);
    menu.focus();
  }
});
