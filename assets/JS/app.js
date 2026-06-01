
if (typeof AOS !== "undefined") {
    AOS.init({
        duration: 1000,
        once: true
    });
}


window.addEventListener('scroll',()=>{

const nav=document.querySelector('nav');

if(window.scrollY>50){

nav.classList.add(
'glass',
'shadow-2xl'
);

}else{

nav.classList.remove(
'glass',
'shadow-2xl'
);

}

});




const btn=document.getElementById('topBtn');

window.addEventListener('scroll',()=>{

if(window.scrollY>500){

btn.classList.remove('hidden');

}else{

btn.classList.add('hidden');

}

});

btn.onclick=()=>{

window.scrollTo({
top:0,
behavior:'smooth'
});

};



document.addEventListener("DOMContentLoaded", () => {

    const counters = document.querySelectorAll(".counter");

    counters.forEach(counter => {

        const target = parseInt(counter.dataset.target);

        let count = 0;

        const timer = setInterval(() => {

            count += Math.ceil(target / 50);

            if (count >= target) {

                count = target;

                clearInterval(timer);

            }

            counter.textContent = count.toLocaleString();

        }, 20);

    });

});



document.addEventListener("DOMContentLoaded", function () {

    const menuBtn = document.getElementById("menuBtn");
    const mobileMenu = document.getElementById("mobileMenu");

    if(menuBtn && mobileMenu){

        menuBtn.addEventListener("click", function(){

            mobileMenu.classList.toggle("hidden");

        });

    }

});

