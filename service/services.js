document.addEventListener("DOMContentLoaded",()=>{


/*=========================================
        SERVICE FILTER
=========================================*/


const buttons=document.querySelectorAll(
".category-buttons button"
);


const categories=document.querySelectorAll(
".service-category"
);



buttons.forEach(button=>{


button.addEventListener("click",()=>{


buttons.forEach(btn=>{

btn.classList.remove("active");

});


button.classList.add("active");



let filter=button.dataset.filter;



categories.forEach(category=>{


category.classList.remove("show");



if(filter==="all" || category.classList.contains(filter)){


category.classList.remove("hide");


setTimeout(()=>{

category.classList.add("show");

},50);



}

else{


category.classList.add("hide");


}



});


});

});







/*=========================================
        BOOKING SERVICE PASS
=========================================*/


const bookButtons=document.querySelectorAll(
".service-card a"
);



bookButtons.forEach(button=>{


button.addEventListener("click",(e)=>{


let card=e.target.closest(".service-card");


let serviceName=card.querySelector("h3").innerText
.replace(/\n/g," ");



localStorage.setItem(
"selectedService",
serviceName
);



});

});







/*=========================================
        BOOKING PAGE AUTO SELECT
=========================================*/


const selectedService=
localStorage.getItem("selectedService");



if(selectedService){

console.log(
"Selected Service:",
selectedService
);

}





/*=========================================
        SCROLL REVEAL
=========================================*/


const revealElements=document.querySelectorAll(
".service-card,.counter-box,.service-heading,.cta-box"
);



const revealObserver=new IntersectionObserver(
(entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){


entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";


}


});


},
{

threshold:.15

}

);



revealElements.forEach(element=>{


element.style.opacity="0";

element.style.transform="translateY(40px)";

element.style.transition=
"all .7s ease";


revealObserver.observe(element);


});



});