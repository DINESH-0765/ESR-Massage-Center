const form=document.querySelector("form");

form.addEventListener("submit",(e)=>{
e.preventDefault();

const name=document.querySelector('input[type="text"]').value;
const phone=document.querySelector('input[type="tel"]').value;
const service=document.querySelector("select").value;
const date=document.querySelector('input[type="date"]').value;
const time=document.querySelector('input[type="time"]').value;
const message=document.querySelector("textarea").value;

const whatsappNumber="91XXXXXXXXXX";

const text=
`ESR Massage Center Appointment%0A%0AName:${name}%0APhone:${phone}%0AService:${service}%0ADate:${date}%0ATime:${time}%0AMessage:${message}`;

window.open(`https://wa.me/${whatsappNumber}?text=${text}`,"_blank");
});