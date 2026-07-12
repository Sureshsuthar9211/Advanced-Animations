// Force everything to be visible
gsap.set(".hero-content", {
    opacity: 1,
    y: 0,
    x: 0,
    scale: 1
});

gsap.set(".feature-card", {
    opacity: 1,
    y: 0,
    x: 0,
    scale: 1
});

gsap.set(".about", {
    opacity: 1,
    y: 0,
    x: 0,
    scale: 1
});



gsap.timeline()

.from("header",{
    y:-100,
    opacity:0,
    duration:0.8
})

.from(".logo",{
    x:-50,
    opacity:0,
    duration:0.5
},"-=0.4")

.from(".nav-links li",{
    y:-30,
    opacity:0,
    stagger:0.2,
    duration:0.5
},"-=0.3")

.from(".hero h1",{
    y:60,
    opacity:0,
    duration:1
})

.from(".hero p",{
    y:40,
    opacity:0,
    duration:0.8
},"-=0.5")

.from(".btn",{
    scale:0,
    opacity:0,
    duration:0.5
},"-=0.3")

.from(".feature-card",{
    opacity:0,
    y:80,
    stagger:0.3,
    duration:0.8
})

.from(".about h2",{
    x:-80,
    opacity:0,
    duration:0.8
})

.from(".about p",{
    x:80,
    opacity:0,
    duration:0.8
},"-=0.5")

.from("footer",{
    opacity:0,
    y:50,
    duration:0.8
});

document.querySelector(".logo").addEventListener("mouseenter",()=>{
    gsap.to(".logo",{scale:1.1,duration:0.3});
});

document.querySelector(".logo").addEventListener("mouseleave",()=>{
    gsap.to(".logo",{scale:1,duration:0.3});
});

document.querySelector(".btn").addEventListener("mouseenter",()=>{
    gsap.to(".btn",{scale:1.08,duration:0.2});
});

document.querySelector(".btn").addEventListener("mouseleave",()=>{
    gsap.to(".btn",{scale:1,duration:0.2});
});
const cards = document.querySelectorAll(".feature-card");

window.addEventListener("scroll", () => {

    cards.forEach(card => {

        const top = card.getBoundingClientRect().top;

        if(top < window.innerHeight - 100){

            gsap.to(card,{
                opacity:1,
                y:0,
                duration:0.8
            });

        }

    });

});