document.getElementById("contactFo rm").addEventListener("submit", function(e){
e.preventDefault();
alert("Thank you! Your message has been sent successfully.");
this.reset();
});
(if needed)

const hamburger=document.getElementById("hamburger");
const menu=document.getElementById("menu")；hamburger.addEventListener("click"，()=>{
menu.classList.toggle("show")；
});