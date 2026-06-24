const botaoMenu = document.getElementById("menu-botao");
const menu = document.getElementById("menu");

botaoMenu.addEventListener("click", () => {
    menu.classList.toggle("ativo");
});