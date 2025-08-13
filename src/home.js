//create home page deafault 
function home(){
    let container = document.createElement("div");
    container.classList.add("container", "flexColumn");
    container.id = "container";
    let title = document.createElement("h1");
    title.textContent = "Welcome to Ikaw Bahala Food Garage!";
    container.appendChild(title);

    let desc = document.createElement("p");
    desc.textContent = "Welcome to Ikaw Bahala – where the flavors are as unforgettable as Hundred Islands itself.";
    container.appendChild(desc);

    let schedTitle = document.createElement("h1");
    schedTitle.textContent = "Restaurant Hours";
    container.appendChild(schedTitle);

    let sched = document.createElement("ul");
    container.appendChild(sched);
    
    let sched1 = document.createElement("li");
    sched1.textContent = "Monday to Friday : 8:00 AM - 7:00 PM";
    sched.appendChild(sched1);

    let sched2 = document.createElement("li");
    sched2.textContent = "Saturday to Sunday : 8:00 AM - 6:00 PM";
    sched.appendChild(sched2);

    let locationTitle = document.createElement("h1");
    locationTitle.textContent = "Find Us";
    container.appendChild(locationTitle);

    let location = document.createElement("p");
    location.textContent = "San Jose Drive, Barangay Poblacion, Alaminos City, Pangasinan "
    container.appendChild(location);
    return container;
}

export {home};