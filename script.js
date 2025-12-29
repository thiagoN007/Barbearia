function mostrar_opcoes() {
    let btn = document.getElementById("btn-hamburguer");
    let menu = document.getElementById("menu");

    btn.addEventListener("click", ()=>{
        menu.classList.toggle("links");
    });
}