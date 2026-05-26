// Navbar shadow while scrolling

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if(window.scrollY > 50){

        header.style.background = "rgba(226,55,68,0.9)";
        header.style.boxShadow =
        "0 8px 25px rgba(255,0,0,0.3)";

    }

    else{

        header.style.background =
        "rgba(255,255,255,0.08)";

        header.style.boxShadow = "none";
    }
});


// Mouse parallax effect

document.addEventListener("mousemove",(e)=>{

    const logo = document.querySelector("main img");

    let x = (window.innerWidth/2 - e.pageX)/40;

    let y = (window.innerHeight/2 - e.pageY)/40;

    logo.style.transform =
    `translate(${x}px,${y}px)`;
});


// Typing animation for slogan

const text =
"India’s #1 Food Delivery App 🍕";

const target = document.querySelector("main p");

target.textContent = "";

let i = 0;

function typeEffect(){

    if(i < text.length){

        target.textContent += text.charAt(i);

        i++;

        setTimeout(typeEffect,90);
    }
}

setTimeout(typeEffect,700);


// Fade page on load

window.onload = ()=>{

    document.body.style.opacity = "0";

    setTimeout(()=>{

        document.body.style.transition = "1s";

        document.body.style.opacity = "1";

    },100);

};