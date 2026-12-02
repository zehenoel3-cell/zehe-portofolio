const langButton=document.getElementById("langToggle");
let currentLang="fr";
langButton.addEventListener("click",()=>{
  currentLang=currentLang==="fr"?"en":"fr";
  document.documentElement.lang=currentLang;
  document.querySelectorAll("[data-fr][data-en]").forEach(el=>{
    el.innerHTML=el.dataset[currentLang];
  });
  langButton.textContent=currentLang==="fr"?"EN":"FR";
});
document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("menuToggle").addEventListener("click",()=>{
  document.getElementById("nav").classList.toggle("open");
});
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>{
  document.getElementById("nav").classList.remove("open");
}));
