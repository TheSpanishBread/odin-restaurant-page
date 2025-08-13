//about us page
function about(){
    let container = document.createElement("div");
    container.classList.add("container", "flexColumn");
    container.id = "container";

    let title = document.createElement("h1");
    title.textContent = "Get to Know Us!";
    container.appendChild(title);

    let desc = document.createElement("p");
    desc.textContent = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti recusandae quaerat non asperiores qui nulla eveniet eligendi sunt quibusdam aliquam saepe illum, pariatur numquam vel labore laboriosam architecto a tempore.";
    container.appendChild(desc);
    
    let contactTitle = document.createElement("h1");
    contactTitle.textContent = "Contact Us"
    container.appendChild(contactTitle);

    let contact = document.createElement("ul");
    container.appendChild(contact);
    
    let contact1 = document.createElement("li");
    contact1.textContent = "0999-999-9999";
    contact.appendChild(contact1);
    
   let contact2 = document.createElement("li");
    contact2.textContent = "dummymumu2019@gmail.com";
    contact.appendChild(contact2);

    return container;
}

export {about};