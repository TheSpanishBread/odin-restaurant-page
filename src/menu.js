//menu page
import menu1 from "./imgs/1.jpg";
import menu2 from "./imgs/2.jpg";

function menu(){
    let container = document.createElement("div");
    container.classList.add("container", "flexColumn");
    container.id = "container";
    let title = document.createElement("h1");
    title.textContent = "Menu";
    container.appendChild(title);

    let menuImage1 = document.createElement("img");
    menuImage1.src = menu1;
    container.appendChild(menuImage1);

    let menuImage2 = document.createElement("img");
    menuImage2.src = menu2;
    container.appendChild(menuImage2);

    return container;

}

export {menu};