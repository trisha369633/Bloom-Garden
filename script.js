document.addEventListener("DOMContentLoaded", () => {

    // Buy Now Button
    const buyButtons = document.querySelectorAll(".card button");

    buyButtons.forEach(button => {
        button.addEventListener("click", () => {
            alert("🌸 Thank you for choosing Bloom Garden!\n\nYour flower has been added to your order.");
        });
    });

    // Newsletter Subscribe
    const subscribeBtn = document.querySelector(".newsletter button");
    const emailInput = document.querySelector(".newsletter input");

    subscribeBtn.addEventListener("click", () => {

        const email = emailInput.value.trim();

        if(email === ""){
            alert("Please enter your email address.");
            return;
        }

        alert("✅ Thank you for subscribing!\n\nLatest flower offers will be sent to:\n" + email);

        emailInput.value = "";

    });

    // Fade In Animation
    const sections = document.querySelectorAll("section");

    const reveal = () => {

        sections.forEach(section => {

            const top = section.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;

            if(top < windowHeight - 100){
                section.classList.add("show");
            }

        });

    }

    window.addEventListener("scroll", reveal);

    reveal();

});


// Scroll To Top Button

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.id = "topBtn";

document.body.appendChild(topBtn);

topBtn.style.position = "fixed";
topBtn.style.bottom = "30px";
topBtn.style.right = "30px";
topBtn.style.width = "50px";
topBtn.style.height = "50px";
topBtn.style.border = "none";
topBtn.style.borderRadius = "50%";
topBtn.style.background = "#e91e63";
topBtn.style.color = "#fff";
topBtn.style.fontSize = "22px";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.boxShadow = "0 8px 20px rgba(0,0,0,.3)";
topBtn.style.zIndex = "999";

window.addEventListener("scroll", () => {

    if(window.scrollY > 300){
        topBtn.style.display = "block";
    }else{
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

});