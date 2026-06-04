// dark mod içi
function darkMode(){

    document.body.classList.toggle("dark"); // dark sınıfı aç kapat

    const icon = document.getElementById("icon");

    if(document.body.classList.contains("dark")){ // dark mod açıkmı kontrul etmek için bu satır

        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");

    }else{

        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");

    }

}
// ana sayfa dönmek için
window.addEventListener("scroll", ()=>{

    const btn = document.getElementById("topBtn");

    if(window.scrollY > 300){
        btn.style.display = "block";
    } else {
        btn.style.display = "none";
    }

});
function goTop(){
    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
}

// hareket etmek için
const hiddenElements = document.querySelectorAll(".about-text, .img, .hiddin");

    window.addEventListener("scroll", ()=>{

        hiddenElements.forEach((el)=>{

        const elementTop = el.getBoundingClientRect().top;

        if(elementTop < window.innerHeight - 100){
            el.classList.add("show");
        }

    });

});

// foto için
const slider = document.getElementById("slider");
const images = document.querySelectorAll(".slider img");

let currentIndex = 0;

function getVisibleCount(){
    return window.innerWidth <= 768 ? 1 : 3; // kaç resim görünelecek
}

function nextSlide(){ // sağ ok

    const visible = getVisibleCount();

    if(currentIndex < images.length - visible){

        currentIndex++;

        let imgWidth = images[0].clientWidth;

        slider.style.transform =
        `translateX(-${currentIndex * imgWidth}px)`; // kaydırmak için 
    }
}

function prevSlide(){ // sol ok

    if(currentIndex > 0){

        currentIndex--;

        let imgWidth = images[0].clientWidth;

        slider.style.transform =
        `translateX(-${currentIndex * imgWidth}px)`;
    }
}

// giriş yap için
function openModal() {
    document.getElementById("loginModal").style.display = "block";
}

function closeModal() {
    document.getElementById("loginModal").style.display = "none";
}

window.onclick = function(event) {
    let modal = document.getElementById("loginModal");
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

// 3 çizgi için
function menuToggle(){
   document.getElementById("menu").classList.toggle("active");
}

const menu = document.getElementById("menu");
const button = document.querySelector(".menu-btn");

// Linke tıklayınca kapat
document.querySelectorAll("#menu a").forEach(link => {
   link.addEventListener("click", () => {
      menu.classList.remove("active");
   });
});

// Menü dışına tıklayınca kapat
document.addEventListener("click", (e) => {
   if (!menu.contains(e.target) && !button.contains(e.target)) {
      menu.classList.remove("active");
   }
});
   
