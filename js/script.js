/*===========================
        LOADER
===========================*/

window.addEventListener("load", () => {

    const loader = document.querySelector(".loader");

    if(loader){
        loader.classList.add("hide");

        setTimeout(() => {
            loader.remove();
        },500);
    }

    revealOnScroll();
});

/*===========================
    SCROLL TO TOP
===========================*/

const scrollTop=document.getElementById("scrollTop");

window.addEventListener("scroll",()=>{

    if(scrollTop){

        if(window.scrollY>400){

            scrollTop.classList.add("show");

        }else{

            scrollTop.classList.remove("show");

        }

    }

});

if(scrollTop){

scrollTop.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

}

/*===========================
      HEADER
===========================*/

const header=document.querySelector(".header");

window.addEventListener("scroll",()=>{

if(!header) return;

if(window.scrollY>60){

header.style.background="#204E4A";

header.classList.add("scrolled");

}else{

header.style.background="rgba(0,0,0,.25)";

header.classList.remove("scrolled");

}

});

/*===========================
      SCROLL REVEAL
===========================*/

const revealElements=document.querySelectorAll(
`
section,
.service-card,
.price-card,
.why-card,
.testimonial-card,
.gallery-item,
.feature-box,
.contact-wrapper
`
);

revealElements.forEach(el=>{

el.classList.add("reveal");

});

function revealOnScroll(){

const trigger=window.innerHeight*0.85;

document.querySelectorAll(".reveal").forEach(el=>{

const top=el.getBoundingClientRect().top;

if(top<trigger){

el.classList.add("active");

}

});

}

window.addEventListener("scroll",revealOnScroll);

/*===========================
      COUNTER
===========================*/

const counters=document.querySelectorAll(".counter h2");

let counterStarted=false;

function animateCounters(){

if(counterStarted) return;

const section=document.querySelector(".counter");

if(!section) return;

if(section.getBoundingClientRect().top<window.innerHeight-100){

counterStarted=true;

counters.forEach(counter=>{

const original=counter.innerText;

const target=parseInt(original.replace(/\D/g,""));

let count=0;

const increment=Math.max(1,Math.ceil(target/120));

function update(){

count+=increment;

if(count>=target){

counter.innerText=original;

}else{

counter.innerText=count+original.replace(/[0-9]/g,"");

requestAnimationFrame(update);

}

}

update();

});

}

}

window.addEventListener("scroll",animateCounters);

/*===========================
      RIPPLE
===========================*/

// document.querySelectorAll(".primary-btn,.secondary-btn,.book-btn,.price-btn").forEach(btn=>{

// btn.addEventListener("click",function(e){

// const ripple=document.createElement("span");

// const rect=this.getBoundingClientRect();

// const size=Math.max(rect.width,rect.height);

// ripple.className="ripple";

// ripple.style.width=size+"px";

// ripple.style.height=size+"px";

// ripple.style.left=e.clientX-rect.left-size/2+"px";

// ripple.style.top=e.clientY-rect.top-size/2+"px";

// this.appendChild(ripple);

// setTimeout(()=>{

// ripple.remove();

// },700);

// });

// });

/*===========================
      CARD TILT
===========================*/

document.querySelectorAll(".service-card,.price-card,.why-card,.testimonial-card").forEach(card=>{

card.addEventListener("mousemove",e=>{

const rect=card.getBoundingClientRect();

const x=e.clientX-rect.left;

const y=e.clientY-rect.top;

const rotateY=(x-rect.width/2)/15;

const rotateX=(rect.height/2-y)/15;

card.style.transform=`
perspective(1000px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
translateY(-10px)
`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform="";

});

});

/*===========================
      HERO PARALLAX
===========================*/

const hero=document.querySelector(".hero");

window.addEventListener("mousemove",e=>{

if(!hero) return;

const x=(e.clientX/window.innerWidth-.5)*20;

const y=(e.clientY/window.innerHeight-.5)*20;

hero.style.backgroundPosition=`${50+x/4}% ${50+y/4}%`;

});

/*===========================
      ACTIVE NAV
===========================*/

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

if(window.scrollY>=section.offsetTop-150){

current=section.id;

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});