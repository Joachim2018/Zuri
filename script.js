const year=document.getElementById("year");
if(year) year.textContent=new Date().getFullYear();
const menuBtn=document.getElementById("menuBtn");
const navlinks=document.getElementById("navlinks");
if(menuBtn && navlinks){
  menuBtn.addEventListener("click",()=>{
    const isOpen=navlinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded",String(isOpen));
  });
  navlinks.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
    navlinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded","false");
  }));
}

const orderForm=document.getElementById("orderForm");
if(orderForm){
  orderForm.addEventListener("submit",event=>{
    event.preventDefault();
    const form=event.currentTarget;
    if(!form.reportValidity()) return;
    const values=new FormData(form);
    const message=[
      "Hello Zuri Wrist Wonders! I'd like to enquire about a bracelet.",
      "Name: "+values.get("name"),
      "Email: "+values.get("email"),
      "Words for my bracelet: "+values.get("braceletWords"),
      "Style / other details: "+(values.get("notes")||"Not specified")
    ].join("\n");
    const destination=event.submitter ? event.submitter.dataset.send : "email";
    if(destination==="whatsapp"){
      window.open("https://wa.me/256709560335?text="+encodeURIComponent(message),"_blank","noopener");
    }else if(destination==="email"){
      window.location.href="mailto:zuriwristwonders@gmail.com?subject="+encodeURIComponent("Personalised bracelet enquiry")+"&body="+encodeURIComponent(message);
    }
  });
}
