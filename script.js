const btn = document.getElementById("btn");

btn.addEventListener("click", () => {

    alert("Добро пожаловать в Clash Royale!");

});

const cards = document.querySelectorAll(".card");

window.addEventListener("scroll", () => {

    cards.forEach(card => {

        const position = card.getBoundingClientRect().top;

        if(position < window.innerHeight - 100){

            card.classList.add("show");

        }

    });

});

const cursor = document.querySelector(".cursor-light");

document.addEventListener("mousemove", (e) => {

    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";

});