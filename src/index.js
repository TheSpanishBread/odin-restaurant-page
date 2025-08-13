import "./styles.css";
import {home} from "./home.js";
import {menu} from "./menu.js";
import {about} from "./about.js";

console.log("Hello");
//tabs swtiching logic here
//contents inside the js

//VARIABLES
const DOMVariables = {
     home : document.querySelector("#home"),
     menu : document.querySelector("#menu"),
     about : document.querySelector("#about"),
     content : document.querySelector("#content")
}


//FUNCTIONS EVENTS
const buttons = {
    events(){
        //to defalt
        DOMVariables.content.appendChild(home());
        //tools
        function resetCheck(container){
            if (container){                
                DOMVariables.content.removeChild(container);
            }
        }

        //actions
        DOMVariables.home.addEventListener("click", ()=>{
            resetCheck(document.querySelector("#container"));
            DOMVariables.content.appendChild(home());     
        });

        DOMVariables.menu.addEventListener("click", ()=>{
            resetCheck(document.querySelector("#container"));
            DOMVariables.content.appendChild(menu()); 
        });

        DOMVariables.about.addEventListener("click", ()=>{
            resetCheck(document.querySelector("#container"));
            DOMVariables.content.appendChild(about());  
        });

        
    }
    

}
buttons.events();